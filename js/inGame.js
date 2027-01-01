// 戦闘の開始・再開、ターン進行とフェイズ管理

/*******************************************************/
/* 追加ドローを含むドロー処理の深さ
/*******************************************************/
let drawDepth = 0;
/*************************************************************************************/
/* 戦闘中システム関数
/*************************************************************************************/
/*******************************************************/
/* trashCardProcess：捨て札にする際の処理
/*******************************************************/
function trashCardProcess(trashCard){
	console.log('trashCardProcess');
	console.log(playerStatus);
	// 捨てたカードの効果名と効果量はどちらもamountに保存されている。
	if('trashFunc' in trashCard.amount && trashCard.amount.trashFunc !== ''){
		pushStackCards({
			func: trashCard.amount.trashFunc,
			amount: trashCard.amount,
		});
	}
	if('tmpCost' in trashCard.amount){
		delete trashCard.amount.tmpCost;
	}

	// 捨て誘発効果発動
	triggerArtifactEffects('trashFunc');
	playerStatus.Count.trashCountPerTurn++;
	pushTrash(trashCard);
}

/*******************************************************/
/* discardCardProcess：廃棄する際の処理
/*******************************************************/
function discardCardProcess(discardCard){
	// 「無痛」の効果
	const painless = playerStatus.statuses
		.find((status) => status.id === buffStatus.painless.id);
	if(painless){
		actionBlock(painless.amount, otherPaly);
		updatePlayerStatusDom(playerStatus);
	}
	// 「慧眼」の効果
	const eye = playerStatus.statuses
		.find((status) => status.id === buffStatus.eye.id);
	if(eye){
		const drawCards = drawCardFromDeck(eye.amount);
		drawCards.forEach((card) => {
			animateDrawDeck(card);
		});
	}

	if('discardFunc' in discardCard.amount && discardCard.amount.discardFunc !== ''){
		pushStackCards({
			func: discardCard.discardFunc,
			amount: discardCard.amount,
		});
	}

	// 廃棄誘発効果発動
	triggerArtifactEffects('discardFunc');
	if('tmpCost' in discardCard.amount){
		delete discardCard.amount.tmpCost;
	}
	pushDiscard(discardCard);
}

/*******************************************************/
/* battleRecoveryHP：戦闘中の回復
/*******************************************************/
function battleRecoveryHP(recovery){
	let totalRecovery = recovery;
	const powerfulRecovery = ownedArtifact('powerfulRecovery');
	if(powerfulRecovery){
		totalRecovery = Math.ceil(totalRecovery * 1.5);
	}

	recoveryHP(totalRecovery);
}

/*******************************************************/
/* battleDamageHP：戦闘中のダメージ
/*******************************************************/
function battleDamageHP(damage, playerInfo = playerStatus, animationFlag = false, deferDefeat = false){
	if(isDefeated && !animationFlag){
		return 0;
	}
	const totalDamage = damage;
	if(!animationFlag){
		playerInfo.Count.HPDownCount++;
		console.log(`HPDownCount: ${playerInfo.Count.HPDownCount}`);
		triggerArtifactEffects('lossHPFunc');
	}
	// 次のHPの喪失を{X}回防ぐ。
	const illusion = playerInfo.statuses
		.find((status) => status.id === buffStatus.illusion.id);
	if(illusion){
		illusion.amount--;
	} else if(totalDamage > 0){
		return damageHP(totalDamage, playerInfo, deferDefeat);
	}
	return 0;
}

/*************************************************************************************/
/* 初期設定
/*************************************************************************************/
/*******************************************************/
/* startBattle：戦闘を開始する
/*******************************************************/
function startBattle(){
	setLocalStorage(keyContinueFlag, continueFlag.inGame);
	// 各キューの初期化
	initialize();
	resetCardTypeCounts(playerStatus);
	// デッキの準備
	readyDeck();
	// 初手と天賦も対象にする。再開時は保存済みの手札と混乱をそのまま使う。
	if(ownedArtifact('drawAndConfusion')){
		actionStatusBufForAnimate(playerStatus, buffStatus.confusion, 1, false);
	}
	// デッキとした後にそこからカードを5枚引き、手札とする。
	setupHandCard();
	// 自分・敵のUIをセットアップする
	updatePlayerAreaDom(playerStatus);
	setupEnemy();
	applyRoomEquipment(true);

	setupBtn();
	// 開始時効果を発揮する
	startAbility();
	// 初めの敵予兆を決定する
	decideNextAction();
	displayBattleArea();
	setLocalStorage(keyContinueTrash, myTrash);
	setLocalStorage(keyContinueTurn, currentTurn);
	setLocalStorage(keyContinueEnemy, currentEnemies);
	setLocalStorage(keyContinuePlayerStatus, playerStatus);
	startTurn();// 非同期関数
}

/*******************************************************/
/* endBattle：戦闘の終了処理を開始する
/*******************************************************/
function endBattle(){
	if(isDefeated){
		return;
	}
	// アーティファクトの効果を発動
	if(ownedArtifact('roomCleric')){
		playerStatus.maxHP++;
		recoveryHP(1);
	}
	triggerArtifactEffects('endFunc');
	initialize();
	// 戦闘終了時の回復をマップの表示と再開データに反映する
	updateHPDom();
	setLocalStorage(keyContinuePlayerStatus, playerStatus);
	removeLocalStorage(keyContinueDeck);
	removeLocalStorage(keyContinueHand);
	removeLocalStorage(keyContinueTrash);
	removeLocalStorage(keyContinuePlayArea);
	removeLocalStorage(keyContinueDiscard);
	removeLocalStorage(keyContinueTemporary);
	removeLocalStorage(keyContinueStack);
	removeLocalStorage(keyContinueTurn);
	// currentEnemies削除
	removeLocalStorage(keyContinueEnemy);
	currentEnemies = [];
	// ボス報酬を受け取ってから、戦闘情報だけを初期化して次の塔へ進む。
	const encounter = getLocalStorage(keyContinueEvent);
	const clearedTower = currentLevel === stageLevel.boss;
	removeLocalStorage(keyContinueLevel);
	currentLevel = -1;
	// rewards削除
	removeLocalStorage(keyContinueReward);
	rewards = [];
	// holdCard削除
	removeLocalStorage(keyContinueHold);
	holdCard = [];
	// currentPhase初期化
	removeLocalStorage(keyContinuePhase);
	currentPhase = phase.action;

	hiddenBattleArea();

	if(encounter?.fight){
		finishRoomFight(encounter);
		return;
	}
	if(clearedTower){
		// ボス報酬を受け取ったときだけ階層を進め、マップの再表示では加算しない。
		const clearedTowers = (getLocalStorage(keyContinueClearedTowers) ?? 0) + 1;
		setLocalStorage(keyContinueClearedTowers, clearedTowers);
		// 第3階層で鍵が不足した場合も冒険を終了し、再開時には結果を表示する。
		const keys = getLocalStorage(keyContinueKeys) ?? {};
		if(clearedTowers >= towerEnemyPools.length || (clearedTowers === 3 && !(keys.ruby && keys.sapphire))){
			setLocalStorage(keyContinueFlag, continueFlag.clear);
			showGameClearDom();
			return;
		}
		climbTowerStart();
	} else {
		climbTowerContinue();
	}
}

/*******************************************************/
/* initialize：キューの初期化
/*******************************************************/
function initialize(){
	potionBattleReady = false;
	deleteAllDeck();
	deleteAllHand();
	deleteAllTrash();
	deleteAllPlayArea();
	deleteAllDiscard();
	deleteAllTemporaryArea();
	deleteAllStackCards();
	currentTurn = 1;
	allDefeatedFlag = false;
	playerStatus.remainEnergy = playerStatus.maxEnergy;
	playerStatus.block = 0;
	playerStatus.statuses = [];
}

/*******************************************************/
/* continueBattle：戦闘を再開する
/*******************************************************/
function continueBattle(){
	potionBattleReady = true;
	continueInfo();
	// デッキの準備
	readyDeck();
	setupHandCard();
	updatePlayerAreaDom(playerStatus);
	setupEnemy();
	setupBtn();

	updateDeckDom();
	updateTrashDom();
	updateDiscardDom();
	updateHandDom();
	updateEnergyDom();
	updateEnemyAreaDom(currentEnemies, true);
	displayBattleArea();

	// フェイズ開始
	if(currentPhase !== null){
		startPhase();
	} else {
		startPhase(phase.action);
	}
}

/*******************************************************/
/* continueInfo：continueInfo: 各種保存された情報を獲得する
/*******************************************************/
function continueInfo(){
	const lastTrash = getLocalStorage(keyContinueTrash);
	const lastPlayArea = getLocalStorage(keyContinuePlayArea);
	const lastDiscard = getLocalStorage(keyContinueDiscard);
	const lastTemporary = getLocalStorage(keyContinueTemporary);
	const lastStack = getLocalStorage(keyContinueStack);
	const lastHold = getLocalStorage(keyContinueHold);
	const lastTurn = getLocalStorage(keyContinueTurn);
	const lastPlayerStatus = getLocalStorage(keyContinuePlayerStatus);
	const lastLevel = getLocalStorage(keyContinueLevel);
	const lastPhase = getLocalStorage(keyContinuePhase);
	if(lastTrash){
		myTrash = lastTrash;
	}
	if(lastPlayArea){
		playArea = lastPlayArea;
	}
	if(lastDiscard){
		discard = lastDiscard;
	}
	if(lastTemporary){
		tmpArea = lastTemporary;
	}
	if(lastStack){
		stackCards = lastStack;
	}
	if(lastHold){
		holdCard = lastHold;
	}
	if(lastTurn){
		currentTurn = lastTurn;
	}
	if(lastPhase){
		currentPhase = lastPhase;
	}
	if(lastLevel !== undefined || lastLevel !== null){
		currentLevel = lastLevel;
	}
	if(lastPlayerStatus){
		playerStatus.remainHP = lastPlayerStatus.remainHP;
		playerStatus.maxHP = lastPlayerStatus.maxHP;
		playerStatus.money = lastPlayerStatus.money;
		playerStatus.remainEnergy = lastPlayerStatus.remainEnergy;
		playerStatus.maxEnergy = lastPlayerStatus.maxEnergy;
		playerStatus.block = lastPlayerStatus.block;
		playerStatus.statuses = lastPlayerStatus.statuses;
		playerStatus.Count.HPDownCount = lastPlayerStatus.Count.HPDownCount;
		playerStatus.Count.trashCountPerTurn = lastPlayerStatus.Count.trashCountPerTurn ?? 0;
		// 再開後も同じターンの5枚ごとの発動判定を引き継ぐ。
		playerStatus.Count.playCardPerTurn = lastPlayerStatus.Count.playCardPerTurn ?? 0;
		// 戦闘を再開しても碧葉の発動条件を同じターン内で判定する。
		playerStatus.Count.playAttackPerTurn = lastPlayerStatus.Count.playAttackPerTurn ?? 0;
		playerStatus.Count.playSkillPerTurn = lastPlayerStatus.Count.playSkillPerTurn ?? 0;
		playerStatus.Count.playPowerPerTurn = lastPlayerStatus.Count.playPowerPerTurn ?? 0;
	}

}

/*******************************************************/
/* readyDeck：初期デッキとなるカードを配る
/*******************************************************/
function readyDeck(){
	const continued = getLocalStorage(keyContinueFlag);
	const lastDeck = getLocalStorage(keyContinueDeck);
	if(lastDeck !== null && continued === continueFlag.inGame){
		// 続きからの場合
		myDeck = lastDeck;
	} else {
		myDeck = deepCopyCardList(myOriginalDeck);
		myDeck = shuffleArray(myDeck);
		setLocalStorage(keyContinueDeck, myDeck);
	}

}

/*******************************************************/
/* setupHandCard：初期手札となる5枚のカードを引く
/*******************************************************/
function setupHandCard(){
	const continued = getLocalStorage(keyContinueFlag);
	const lastHand = getLocalStorage(keyContinueHand);
	if(lastHand !== null && continued === continueFlag.inGame){
		// 続きからの場合
		myHand = lastHand;
	} else {
		drawCardQueue.splice(0, drawCardQueue.length);
		const giftCards = giftDrawFromDeck();
		giftCards.forEach((giftCard) => {
			drawCardQueue.push(giftCard);
		});
		drawCardFromDeck(initialHandNum - giftCards.length).forEach((drawCard) => {
			drawCardQueue.push(drawCard);
		});
		setLocalStorage(keyContinueHand, myHand);
	}
}

/*******************************************************/
/* setupBtn：各種ボタンの初期設定
/*******************************************************/
function setupBtn(){
	disabledEndBtn(false);
	$('.deck-area').click((e) => {
		if(myDeck.length <= 0){
			console.log('デッキがありません。');
			return;
		}
		createDeckListDom();
	});
	$('.trash-area').click((e) => {
		if(myTrash.length <= 0){
			console.log('捨て札がありません。');
			return;
		}
		createTrashListDom();
	});
	$('.discard-area').click((e) => {
		if(discard.length <= 0){
			console.log('廃棄札がありません。');
			return;
		}
		createDiscardListDom();
	});
	$('.hand-decide-btn').click((e) => {
		switch(currentPhase){
			case phase.trash:
				trashCard();
				break;
			case phase.twoTrash:
				if(tmpArea.length < 2){
					break;
				}
				trashCard();
				break;
			case phase.threeTrash:
				if(tmpArea.length < 3){
					break;
				}
				trashCard();
				break;
			case phase.selectTrashAndDraw:
				trashAndDrawCard();
				break;
			case phase.caitSea:
				const caitSea = playerStatus.statuses
					.find((status) => status.id === buffStatus.caitSea.id);
				if(tmpArea.length < caitSea.amount){
					break;
				}
				trashCard();
				break;
			case phase.discard:
			case phase.threeDiscard:
			case phase.fiveDiscard:
				discardCard();
				break;
			case phase.unshiftDeck:
				unshiftDeckCard(false);
				break;
			case phase.unshiftDeckAndZero:
				unshiftDeckCard(true);
				break;
			case phase.pushDeckAndZero:
			case phase.selectPushDeckAndZero:
				pushDeckCard(true);
				break;
			case phase.upGrade:
				upGradeCard();
				break;
			case phase.reproductionToHand:
				reproductionToHandCard(1);
				break;
			case phase.twoReproductionToHand:
				reproductionToHandCard(2);
				break;
			case phase.reproductionToNextTurn:
				reproductionToNextTurnCard(3);
				break;
			case phase.repair:
				repairCard();
				break;
			default:
				break;
		}
	});
	$('.return-decide-btn').click((e) => {
		switch(currentPhase){
			case phase.restore:
				restoreCard();
				break;
			case phase.reuseToHand:
				reuseCard();
				break;
			case phase.searchAttackToHand:
			case phase.searchSkillToHand:
				searchCard();
				break;
			default:
				break;
		}
	});
}

/*************************************************************************************/
/* プレイヤー処理関連
/*************************************************************************************/
/*******************************************************/
/* changePhase：changePhase: 各フェイズを変更する
/*******************************************************/
function changePhase(ph){
	currentPhase = ph;
	setLocalStorage(keyContinuePhase, currentPhase);
}

/*******************************************************/
/* startPhase：startPhase: 各フェイズを開始する
/*******************************************************/
function startPhase(ph = false){
	if(isDefeated){
		return;
	}
	if(ph){
		changePhase(ph);
	}
	console.log(currentPhase);
	switch(currentPhase){
		case phase.action:
			disabledEndBtn(false);
			disabledMyHand(false);
			endAction();
			checkEnemyDefeated(currentEnemies, playerStatus);
			if(allDefeatedFlag){
				allEnemiesDefeated();
			}
			break;
		case phase.enemy:
			disabledEndBtn(true);
			endTurn();
			break;
		case phase.trash:
		case phase.caitSea:
			if(myHand.length <= 0){
				console.log('手札がありません。');
				startPhase(phase.action);
				break;
			}
			disabledEndBtn(true);
			disabledMyHand(false);
			updateHandDom();
			updateHandDecideTitleDom('捨てるカードを選んでください:１枚');
			$.when(
				cardDrawPromise,
				playerAbnormalityPromise,
				enemyAbnormalityPromise,
			).done(() => {
				openHandDecideArea();
			});
			break;
		case phase.twoTrash:
			if(myHand.length <= 0){
				console.log('手札がありません。');
				startPhase(phase.action);
				break;
			}
			disabledEndBtn(true);
			disabledMyHand(false);
			updateHandDom();
			updateHandDecideTitleDom('捨てるカードを選んでください:２枚');
			$.when(
				cardDrawPromise,
				playerAbnormalityPromise,
				enemyAbnormalityPromise,
			).done(() => {
				openHandDecideArea();
			});
			break;
		case phase.threeTrash:
			if(myHand.length <= 0){
				console.log('手札がありません。');
				startPhase(phase.action);
				break;
			}
			disabledEndBtn(true);
			disabledMyHand(false);
			updateHandDom();
			updateHandDecideTitleDom('捨てるカードを選んでください:３枚');
			$.when(
				cardDrawPromise,
				playerAbnormalityPromise,
				enemyAbnormalityPromise,
			).done(() => {
				openHandDecideArea();
			});
			break;
		case phase.selectTrashAndDraw:
			if(myHand.length <= 0){
				console.log('手札がありません。');
				startPhase(phase.action);
				break;
			}
			disabledEndBtn(true);
			disabledMyHand(false);
			updateHandDom();
			updateHandDecideTitleDom('捨てるカードを選んでください:好きな枚数');
			$.when(
				cardDrawPromise,
				playerAbnormalityPromise,
				enemyAbnormalityPromise,
			).done(() => {
				openHandDecideArea();
			});
			break;
		case phase.discard:
			if(myHand.length <= 0){
				console.log('手札がありません。');
				startPhase(phase.action);
				break;
			}
			disabledEndBtn(true);
			disabledMyHand(false);
			updateHandDom();
			updateHandDecideTitleDom('廃棄するカードを選んでください:１枚');
			$.when(
				cardDrawPromise,
				playerAbnormalityPromise,
				enemyAbnormalityPromise,
			).done(() => {
				openHandDecideArea();
			});
			break;
		case phase.threeDiscard:
			if(myHand.length <= 0){
				console.log('手札がありません。');
				startPhase(phase.action);
				break;
			}
			disabledEndBtn(true);
			disabledMyHand(false);
			updateHandDom();
			updateHandDecideTitleDom('廃棄するカードを選んでください:３枚まで');
			$.when(
				cardDrawPromise,
				playerAbnormalityPromise,
				enemyAbnormalityPromise,
			).done(() => {
				openHandDecideArea();
			});
			break;
		case phase.fiveDiscard:
			if(myHand.length <= 0){
				console.log('手札がありません。');
				startPhase(phase.action);
				break;
			}
			disabledEndBtn(true);
			disabledMyHand(false);
			updateHandDom();
			updateHandDecideTitleDom('廃棄するカードを選んでください:５枚まで');
			$.when(
				cardDrawPromise,
				playerAbnormalityPromise,
				enemyAbnormalityPromise,
			).done(() => {
				openHandDecideArea();
			});
			break;
		case phase.unshiftDeck:
		case phase.unshiftDeckAndZero:
		case phase.pushDeckAndZero:
		case phase.selectPushDeckAndZero:
			if(myHand.length <= 0){
				console.log('手札がありません。');
				startPhase(phase.action);
				break;
			}
			disabledEndBtn(true);
			disabledMyHand(false);
			updateHandDom();
			updateHandDecideTitleDom('デッキに戻すカードを選んでください');
			$.when(
				cardDrawPromise,
				playerAbnormalityPromise,
				enemyAbnormalityPromise,
			).done(() => {
				openHandDecideArea();
			});
			break;
		case phase.upGrade:
			if(myHand.length <= 0){
				console.log('手札がありません。');
				startPhase(phase.action);
				break;
			}
			disabledEndBtn(true);
			disabledMyHand(false);
			updateHandDom();
			updateHandDecideTitleDom('アップグレードするカードを選んでください');
			$.when(
				cardDrawPromise,
				playerAbnormalityPromise,
				enemyAbnormalityPromise,
			).done(() => {
				openHandDecideArea();
				$('.hand-enhance-area').removeClass('hidden');
			});
			break;
		case phase.reproductionToHand:
		case phase.twoReproductionToHand:
		case phase.reproductionToNextTurn:
			if(myHand.length <= 0){
				console.log('手札がありません。');
				startPhase(phase.action);
				break;
			}
			disabledEndBtn(true);
			disabledMyHand(false);
			updateHandDom();
			updateHandDecideTitleDom('複製するカードを選んでください');
			$.when(
				cardDrawPromise,
				playerAbnormalityPromise,
				playerGetBlockPromise,
				enemyAbnormalityPromise,
			).done(() => {
				openHandDecideArea();
			});
			break;
		case phase.repair:
			if(myHand.length <= 0){
				console.log('手札がありません。');
				startPhase(phase.enemy);
				break;
			}
			disabledEndBtn(true);
			disabledMyHand(false);
			updateHandDom();
			updateHandDecideTitleDom('保留するカードを選んでください');
			openHandDecideArea();
			break;
		case phase.restore:
			if(myTrash.length <= 0){
				console.log('捨て札がありません。');
				startPhase(phase.action);
				break;
			}
			disabledEndBtn(true);
			disabledMyHand(true);
			updateHandDom();
			updateReturnDecideTitleDom('捨て札のカードを1枚山札の一番上に置いてください');
			$.when(
				cardDrawPromise,
				playerAbnormalityPromise,
				playerGetBlockPromise,
				enemyAbnormalityPromise,
			).done(() => {
				$('.black-back-area').addClass('active');
				$('.return-decide-area').addClass('active');
				createRestoreListDom();
			});
			break;
		case phase.reuseToHand:
			if(discard.length <= 0){
				console.log('廃棄札がありません。');
				startPhase(phase.action);
				break;
			}
			disabledEndBtn(true);
			disabledMyHand(true);
			updateHandDom();
			updateReturnDecideTitleDom('廃棄カードを1枚手札に戻してください');
			$.when(
				cardDrawPromise,
				playerAbnormalityPromise,
				playerGetBlockPromise,
				enemyAbnormalityPromise,
			).done(() => {
				$('.black-back-area').addClass('active');
				$('.return-decide-area').addClass('active');
				createReuseListDom();
			});
			break;
		case phase.searchAttackToHand:
		case phase.searchSkillToHand:
			if(myDeck.length <= 0){
				console.log('デッキがありません。');
				startPhase(phase.action);
				break;
			}
			disabledEndBtn(true);
			disabledMyHand(true);
			updateHandDom();
			const searchType = currentPhase === phase.searchAttackToHand ? 'アタック' : 'スキル';
			updateReturnDecideTitleDom(`1枚選んでください。：${searchType}カード`);
			$.when(
				cardDrawPromise,
				playerAbnormalityPromise,
				playerGetBlockPromise,
				enemyAbnormalityPromise,
			).done(() => {
				$('.black-back-area').addClass('active');
				$('.return-decide-area').addClass('active');
				createSearchListDom();
			});
			break;
		case phase.choiceExclusiveCards:
			disabledEndBtn(true);
			disabledMyHand(true);
			updateHandDom();
			updateChoiceDecideTitleDom('1枚選択してください');
			$.when(
				cardDrawPromise,
				playerAbnormalityPromise,
				playerGetBlockPromise,
				enemyAbnormalityPromise,
			).done(() => {
				$('.black-back-area').addClass('active');
				$('.choice-decide-area').addClass('active');
				createChoiceExclusiveCardDom();
			});
			break;
		case phase.choiceCommonCards:
			disabledEndBtn(true);
			disabledMyHand(true);
			updateHandDom();
			updateChoiceDecideTitleDom('1枚選択してください');
			$.when(
				cardDrawPromise,
				playerAbnormalityPromise,
				playerGetBlockPromise,
				enemyAbnormalityPromise,
			).done(() => {
				$('.black-back-area').addClass('active');
				$('.choice-decide-area').addClass('active');
				createChoiceCommonCardDom();
			});
			break;
		default:
			break;
	}
}

/*******************************************************/
/* startTurn：ターン開始処理を行う
/*******************************************************/
async function startTurn(){
	if(isDefeated){
		return;
	}
	console.log(`turn: ${currentTurn}`);
	updateTrashDom();
	updateDiscardDom();
	updateEnergyDom();
	updateArtifactDom();
	$.when(
		enemyGetBlockPromise,
		enemyAbnormalityPromise
	).done(() => {
		updateEnemyAreaDom(currentEnemies, true);
	});
	$.when(
		playerAbnormalityPromise,
		playerGetBlockPromise
	).done(() => {
		updatePlayerAreaDom(playerStatus);
	});
	for(const hand of drawCardQueue){
		await animateDrawDeck(hand);
	}
	$.when(
		cardDrawPromise,
		cardAddHandPromise
	).done(() => {
		updateHandDom();
		drawCardQueue.splice(0, drawCardQueue.length);
		disabledMyHand(false);
		updateDeckDom();
	});
	potionBattleReady = true;
	startPhase();
}

/*******************************************************/
/* startTurnStatuses：ターン開始時のステータス処理を行う
/*******************************************************/
function startTurnStatuses(playerInfo, enemiesInfo, animateFlag){

	console.log('endTurnStatuses');
	const animateQueue = [];
	// ブロック処理関連
	// 「英雄の盾」がある場合はブロックを初期化しない
	const hero = playerInfo.statuses
		.find((status) => status.id === buffStatus.hero.id);
	const lightWall = playerInfo.statuses
		.find((status) => status.id === buffStatus.lightWall.id);
	const retentionBlock = ownedArtifact('retentionBlock');
	if(!hero && !lightWall && !retentionBlock){
		// ブロックを解除する
		playerInfo.block = 0;
	} else if(retentionBlock){
		if(playerInfo.block < 15){
			playerInfo.block = 0;
		} else {
			playerInfo.block -= 15;
		}
	}
	// 「次ターンブロック」でブロックを得る
	const nextTurnBlock = playerInfo.statuses
		.find((status) => status.id === buffStatus.nextTurnBlock.id);
	if(nextTurnBlock){
		playerInfo.block += nextTurnBlock.amount;
	}

	// エネルギーを回復する
	const accumulationEnergy = ownedArtifact('AccumulationEnergy');
	if(accumulationEnergy){
		// 使用しなかったエナジーが蓄積されていく。
		playerInfo.remainEnergy += playerInfo.maxEnergy;
	} else {
		playerInfo.remainEnergy = playerInfo.maxEnergy;
	}
	// 「活性」で追加回復
	const activity = playerInfo.statuses
		.find((status) => status.id === buffStatus.activity.id);
	if(activity){
		playerInfo.remainEnergy += activity.amount;
	}
	// 「活性化」で追加回復
	const energized = playerInfo.statuses
		.find((status) => status.id === buffStatus.energized.id);
	if(energized){
		playerInfo.remainEnergy += energized.amount;
	}

	// 「ダブルアタック」のターンカウントは独立している
	const doubleDamage = playerInfo.statuses
		.find((status) => status.id === buffStatus.doubleDamage.id);
	if(doubleDamage){
		doubleDamage.amount--;
	}
	// ターン開始時効果を発動する
	playerInfo.statuses.forEach((status) => {
		switch(status.id){
			case buffStatus.invalidAttackDown.id://「防Down削除」で攻撃力ダウンが減る
				const attackDown = playerInfo.statuses
					.find((status2) => status2.id === buffStatus.attackDown.id);
				if(attackDown){
					if(attackDown.amount > status.amount){
						attackDown.amount -= status.amount;
					} else {
						attackDown.amount = 0;
					}
				}
				break;
			case buffStatus.infinite.id://「無限の飛刃」の効果発動
				if(animateFlag){
					// アニメーション用
					for(let i = 0; i < status.amount; i++){
						animateQueue.push(commonCardList.Knife);
					}
				} else {
					// 内部処理用
					for(let i = 0; i < status.amount; i++){
						pushHand(commonCardList.Knife);
					}
				}
				break;
			case buffStatus.moon.id://「月の雫」の効果発動
				if(animateFlag){
					// アニメーション用
					moonQueue.splice(0, moonQueue.length).forEach((card) => {
						animateQueue.push(card);
					});
				} else {
					// 内部処理用
					for(let i = 0; i < status.amount; i++){
						const selectCard = shuffleArray(Object.values(commonCardList))
							.filter((card) =>
								card.rarity === rarity.uncommon ||
								card.rarity === rarity.rare
							).slice(0, 1)[0];
						pushHand(selectCard);
						console.log(selectCard);
						moonQueue.push(selectCard);
					}
				}
				break;
			case buffStatus.deathcannon.id://「砲撃」の効果発動
				if(animateFlag){
					const cannonCards = cannonQueue.splice(0, cannonQueue.length);
					animatePlayDeckCard(cannonCards);
				} else {
					// 内部処理用
					if(myDeck.length <= 0){
						// 捨て札をデッキに再構築する
						reconfigureDeck();
					}
					// デッキからカードを引く
					const card = shiftDeck();
					if(card !== undefined){
						playEffectCard(card, false);
						cannonQueue.push(card);
					} else {
						console.log('shiftDeck undefined');
					}
				}
				break;
			case buffStatus.grudge.id://「怨念」の効果発動
				actionStatusAllDebuffForAnimate(enemiesInfo, buffStatus.poison, status.amount, animateFlag);
				break;
			case buffStatus.end.id://「果ての力」の効果発動
				actionStatusBufForAnimate(playerInfo, buffStatus.attackUp, status.amount, animateFlag);
				break;
			case buffStatus.Ereshkigal.id:
				actionStatusBufForAnimate(playerInfo, buffStatus.doubleDamage, 1, animateFlag);
				status.amount--;
				break;
			case buffStatus.defenseUp.id:
			case buffStatus.damageCut.id:
			case buffStatus.defenseDown.id:
			case buffStatus.frail.id:
			case buffStatus.weak.id:
			case buffStatus.drawReduction.id:
			case buffStatus.attackSealed.id:
				status.amount--;// ターン制の状態変化のターンを進める
				break;
			case buffStatus.reflection.id:
			case buffStatus.wind.id:
			case buffStatus.attackCombo.id:
			case buffStatus.skillCombo.id:
			case buffStatus.activity.id:
			case buffStatus.lightWall.id:
			case buffStatus.nextTurnBlock.id:
			case buffStatus.nextTurnDraw.id:
			case buffStatus.reproduction.id:
			case buffStatus.noDraw.id:
			case buffStatus.invalidAttackDown.id:
			case buffStatus.suffocation.id:
				status.amount = 0;
				break;
			default:
				break;
		}
	});
	// 効果が切れた状態変化を削除する
	playerInfo.statuses = playerInfo.statuses.filter((status) => {
		return status.amount !== 0;
	});

	// エネミーの状態変化処理(敵のターン終了時点)
	enemiesInfo.forEach((enemy) => {
		enemy.currentStatus.status.forEach((status) => {
			switch(status.id){
				// 飛行が残った個体と鍛錬は毎ターン初期値に戻す。撃墜後は再飛行まで復活させない。
				case buffStatus.flight.id:
				case buffStatus.training.id:
					status.amount = 3;
					break;
				case buffStatus.invincible.id:
					status.amount = heartDamageLimit;
					break;
				case buffStatus.slow.id:
					status.amount = '';
					break;
				case buffStatus.explosive.id:
				case buffStatus.Fading.id:
					status.amount--;
					if(status.amount === 0){
						enemy.currentStatus.remainHP = 0;
					}
					break;
				case buffStatus.armor.id:
					enemyActionBlock(enemy, animateFlag, status.amount);
					break;
				case buffStatus.invalidAttackDown.id://「攻Down削除」で攻撃力ダウンが減る
					const attackDown = enemy.currentStatus.status
						.find((status2) => status2.id === buffStatus.attackDown.id);
					if(attackDown){
						if(attackDown.amount > status.amount){
							attackDown.amount -= status.amount;
						} else {
							attackDown.amount = 0;
						}
					}
					// 一時的な低下分を戻したら、次のターン以降の攻撃力ダウンを消さないようにする。
					status.amount = 0;
					break;
				case buffStatus.bossRegen.id:
					if(enemy.currentStatus.remainHP > 0){
						enemy.currentStatus.remainHP = Math.min(enemy.currentStatus.maxHP, enemy.currentStatus.remainHP + status.amount);
					}
					break;
				case buffStatus.rage.id:// 「激怒」の効果
					enemyActionStatusBuf(enemy, animateFlag, buffStatus.attackUp, status.amount);
					break;
				case buffStatus.barrier.id:// 「バリア」の効果
					enemyActionBlock(enemy, animateFlag, status.amount);
					break;
				case buffStatus.defenseUp.id:
				case buffStatus.damageCut.id:
				case buffStatus.defenseDown.id:
				case buffStatus.frail.id:
				case buffStatus.weak.id:
					status.amount--;
					break;
				case buffStatus.reflection.id:
				case buffStatus.wind.id:
				case buffStatus.attackCombo.id:
				case buffStatus.activity.id:
				case buffStatus.lightWall.id:
				case buffStatus.nextTurnBlock.id:
				case buffStatus.nextTurnDraw.id:
				case buffStatus.noDraw.id:
				case buffStatus.invalidAttackUp.id:
				case buffStatus.suffocation.id:
				case buffStatus.fainting.id:
					status.amount = 0;
					break;
				case buffStatus.sleep.id:
					status.amount--;
					const barrier = enemy.currentStatus.status
						.find((status) => status.id === buffStatus.barrier.id);
					if(barrier && status.amount === 0){
						barrier.amount = 0;
					}
					break;
				default:
					break;
			}
		});
		// 偶数ターンの開始時に付け、次の敵行動が終わるまで反射を含めて軽減する。
		if(enemy.actionAlgorithm === 'actionNemesis' && enemy.currentStatus.actionCount.step % 2 === 1){
			enemy.currentStatus.status.push({...buffStatus.damageCut, amount: 1});
		}
		// 効果が切れた状態変化を削除する
		enemy.currentStatus.status = enemy.currentStatus.status.filter((status) => {
			return status.amount !== 0;
		});
	});

	// 保留したカードを手札に加える
	if(animateFlag && holdCard.length > 0){
		// アニメーション用
		holdCard.splice(0, holdCard.length).forEach((card) => {
			animateQueue.push(card);
		});
	} else {
		// 内部処理用
		holdCard.forEach((card) => {
			pushHand(card);
		});
	}
	// ターン開始時に手札に加えるアニメーション
	if(animateFlag && animateQueue.length > 0){
		animatePlayerAddHand(animateQueue);
	}
	// アーティファクトの効果を発動
	if(!animateFlag){
		triggerArtifactEffects('turnFunc');
	}
	// カウントをリセットする
	playerInfo.Count.trashCountPerTurn = 0;
	playerInfo.Count.playCardPerTurn = 0;
	resetCardTypeCounts(playerInfo);
}

/*******************************************************/
/* resetCardTypeCounts：初回を含む各ターンのカード種別の使用回数と碧葉の発動権を初期化する
/*******************************************************/
function resetCardTypeCounts(playerInfo){
	playerInfo.Count.playAttackPerTurn = 0;
	playerInfo.Count.playSkillPerTurn = 0;
	playerInfo.Count.playPowerPerTurn = 0;
	const clear = ownedArtifact('clear');
	// 演出用のコピーでは実際のアーティファクトの発動状態を変更しない。
	if(clear && playerInfo === playerStatus && !clear.amount.flag){
		clear.amount.flag = true;
		setLocalStorage(keyContinueArtifact, myArtifacts);
	}
}

/*******************************************************/
/* startTurnProcess：ターン開始時の処理を行う
/*******************************************************/
function startTurnProcess(){
	console.log('startTurnProcess');
	// ドロー処理
	// 「フルンティング」の効果発動
	const hrunting = playerStatus.statuses
		.find((status) => status.id === buffStatus.hrunting.id);
	if(hrunting){
		battleDamageHP(1, playerStatus);
		if(isDefeated){
			return;
		}
		drawCardFromDeck(hrunting.amount).forEach((drawCard) => {
			drawCardQueue.push(drawCard);
		});
	}
	// 「ヘイスト」で追加2枚
	const nextTurnDraw = playerStatus.statuses
		.find((status) => status.id === buffStatus.nextTurnDraw.id);
	if(nextTurnDraw){
		drawCardFromDeck(nextTurnDraw.amount).forEach((drawCard) => {
			drawCardQueue.push(drawCard);
		});
	}
	// 「ケット・シー」で追加1枚
	const caitSea = playerStatus.statuses
		.find((status) => status.id === buffStatus.caitSea.id);
	if(caitSea){
		drawCardFromDeck(caitSea.amount).forEach((drawCard) => {
			drawCardQueue.push(drawCard);
		});
	}
	// ドロー減少は通常のターン開始ドローだけに適用する。
	const reduced = playerStatus.statuses.some(item => item.id === buffStatus.drawReduction.id);
	drawCardFromDeck(initialHandNum - (reduced ? 1 : 0)).forEach((drawCard) => {
		drawCardQueue.push(drawCard);
	});
	applyRoomEquipment(false);
	// フェイズを決定
	if(caitSea){
		changePhase(phase.caitSea);
	} else {
		changePhase(phase.action);
	}
	// ターンを進める
	currentTurn++;

}

/*******************************************************/
/* applyRoomEquipment：イベントで入手した装備の初手効果と毎ターンの手札強化を適用する
/*******************************************************/
function applyRoomEquipment(firstTurn){
	if(firstTurn){
		if(ownedArtifact('roomMask')){
			actionStatusAllDebuffForAnimate(currentEnemies, buffStatus.weak, 1, false);
		}
		if(ownedArtifact('roomGremlin')){
			actionStatusBufForAnimate(playerStatus, buffStatus.weak, 1, false);
		}
		if(ownedArtifact('roomMuscle')){
			actionStatusBufForAnimate(playerStatus, buffStatus.attackUp, 3, false);
			actionStatusBufForAnimate(playerStatus, buffStatus.invalidAttackUp, 3, false);
		}
		if(ownedArtifact('roomPower') && myHand.length < maxHandCardNum){
			const power = deepCopyCard(shuffleArray(roomCardPool().filter(item => item.type === type.power))[0]);
			power.amount.tmpCost = 0;
			pushHand(power);
			drawCardQueue.push(power);
		}
		if(ownedArtifact('roomCult')){
			showRoomCryDom();
		}
		updatePlayerAreaDom(playerStatus);
	}
	const book = ownedArtifact('roomNecro');
	if(book){
		book.amount.Count = 0;
		setLocalStorage(keyContinueArtifact, myArtifacts);
	}
	if(ownedArtifact('roomTongs')){
		const item = shuffleArray(myHand.filter(card => getReadyUpgrade(card)))[0];
		if(item){
			// 手札とドロー演出で共有する一時コストを強化後も引き継ぐ。
			const upgraded = deepCopyCard(getReadyUpgrade(item));
			for(const prop of ['changedCost', 'tmpCost', 'untilPlayCost']){
				if(prop in item.amount){
					upgraded.amount[prop] = item.amount[prop];
				}
			}
			myHand[myHand.indexOf(item)] = {...upgraded, id: item.id};
			const index = drawCardQueue.findIndex(card => card.amount === item.amount);
			if(index >= 0){
				drawCardQueue[index] = upgraded;
			}
		}
	}
	setLocalStorage(keyContinueHand, myHand);
}

/*******************************************************/
/* applyRoomCurses：ターン終了時点の手札を参照し、ブロック可能な腐敗とHPを直接失う後悔を区別する
/*******************************************************/
function applyRoomCurses(cards){
	for(const card of cards){
		if(card.No === curseCardList.Decay.No){
			takeBlockableDamage(2);
		} else if(card.No === curseCardList.Regret.No){
			battleDamageHP(cards.length);
		} else if(card.No === curseCardList.Shame.No || card.No === curseCardList.Doubt.No){
			const debuff = card.No === curseCardList.Shame.No ? buffStatus.frail : buffStatus.weak;
			const active = playerStatus.statuses.some(item => item.id === debuff.id);
			actionStatusBufForAnimate(playerStatus, debuff, active ? 1 : 2, false);
		}
		if(isDefeated){
			return;
		}
	}
}

/*******************************************************/
/* startAbility：敵やAFの開始時効果処理を行う
/*******************************************************/
function startAbility(){
	// アーティファクトの効果を発動
	myArtifacts.forEach((artifact) => {
		if('firstFunc' in artifact){
			pushStackCards({
				func: artifact.firstFunc,
				amount: artifact.amount,
			});
		}
	});
	setLocalStorage(keyContinueStack, stackCards);
	// エネミーの開始時効果発動
	currentEnemies.forEach((enemy) => {
		if(enemy.actionFirst !== ''){
			const storedFunc = globalThis[enemy.actionFirst];
			if(typeof storedFunc === 'function'){
				storedFunc(enemy, playerStatus, true);
			}
		}
	});

}

/*******************************************************/
/* takeBlockableDamage：反撃装甲や火傷の固定ダメージをブロックで軽減する
/*******************************************************/
function takeBlockableDamage(damage){
	const blocked = Math.min(playerStatus.block, damage);
	playerStatus.block -= blocked;
	if(damage > blocked){
		battleDamageHP(damage - blocked);
	}
}

/*******************************************************/
/* requestEndTurn：手動とタイムワープの両方で保留カードの選択を経てターンを終了する
/*******************************************************/
function requestEndTurn(){
	const repair = playerStatus.statuses.some(status => status.id === buffStatus.repair.id);
	const resume = () => startPhase(repair ? phase.repair : phase.enemy);
	const codex = ownedArtifact('roomCodex');
	if(codex){
		// 選択途中で再開しても同じ候補を表示する。
		codex.amount = {...codex.amount, cards: codex.amount.cards ?? shuffleArray(roomCardPool()).slice(0, 3)};
		setLocalStorage(keyContinueArtifact, myArtifacts);
		showRoomCodexDom(codex.amount.cards, () => {
			delete codex.amount.cards;
			setLocalStorage(keyContinueArtifact, myArtifacts);
			resume();
		});
		return;
	}
	resume();
}

/*******************************************************/
/* endTurn：ターン終了処理を行う
/*******************************************************/
function endTurn(){
	potionBattleReady = false;
	if(isDefeated){
		return;
	}
	// カードに触れれなくする
	disabledMyHand(true);
	// 手札と保留札の火傷だけを取り出す。手札を維持する効果があっても火傷は捨て札に移す。
	const closingHand = [...myHand, ...holdCard];
	const burns = [];
	for(const pile of [myHand, holdCard]){
		for(let i = pile.length - 1; i >= 0; i--){
			const card = pile[i];
			if(card.No === abnormalCardList.Burn.No || card.No === abnormalCardList.BurnPlus.No){
				pile.splice(i, 1);
				burns.push(card);
				pushTrash(card);
				if(pile === myHand){
					animateHandToTrash(card);
				}
			}
		}
	}
	if(burns.length){
		setLocalStorage(keyContinueHold, holdCard);
	}
	// 手札維持や保留を使ったカードにも、次ターンまで無料効果を残さない。
	for(const card of [...myHand, ...holdCard, ...myTrash, ...myDeck, ...discard]){
		delete card.amount.potionFree;
	}
	// 機神の基板で手札を維持してもエセリアルは廃棄する。
	// 廃棄時のドローで増えた手札を巻き込まないよう、先に対象を切り離す。
	const noTrash = ownedArtifact('NoTrash');
	const endTurnCards = noTrash ? myHand.filter(card => card.amount.ethereal) : deleteAllHand();
	if(noTrash){
		myHand = myHand.filter(card => !card.amount.ethereal);
	}
	for(const card of endTurnCards){
		if(card.amount.ethereal){
			discardCardProcess(card);
			animateHandToDiscard(card);
		} else {
			delete card.amount.tmpCost;
			pushTrash(card);
			animateHandToTrash(card);
		}
	}

	if(!noTrash){
		// トラッシュアニメーションが完了したら
		$.when(
			cardTrashPromise,
			cardDiscardPromise
		).done(() => {
			hiddenHandDom();
			updateDiscardDom();
			updateTrashDom();
		});
	} else {
		updateDiscardDom();
		updateTrashDom();
	}
	// アーティファクトの効果を発動（turnEndFunc）
	triggerArtifactEffects('turnEndFunc');
	// ターン終了時効果の発動
	playerStatus.statuses.forEach((status) => {
		switch(status.id){
			// 弱体無効で解除効果を防いだ場合は強化が残る。通常は一時上昇分だけを敵の行動前に引く。
			case buffStatus.invalidAttackUp.id:
			case buffStatus.invalidDexterity.id: {
				const buff = status.id === buffStatus.invalidAttackUp.id ? buffStatus.attackUp : buffStatus.dexterity;
				const active = playerStatus.statuses.find(item => item.id === buff.id);
				if(active){
					active.amount = Math.max(0, active.amount - status.amount);
				}
				status.amount = 0;
				break;
			}
			case buffStatus.duplicate.id:
				status.amount = 0;
				break;
			case buffStatus.regen.id:
				battleRecoveryHP(status.amount);
				status.amount--;
				break;
			case buffStatus.regeneration.id://「再生」の効果
				battleRecoveryHP(status.amount);
				updatePlayerStatusDom(playerStatus);
				status.amount = 0;
				break;
			case buffStatus.barrier.id://「バリア」の効果
				actionBlock(status.amount, otherPaly);
				break;
			case buffStatus.armor.id://「アーマー」の効果
				actionBlock(status.amount, otherPaly);
				break;
			case buffStatus.madness.id://「狂化」の効果
				battleDamageHP(1, playerStatus);
				if(isDefeated){
					return;
				}
				actionAllAttackSimple(status.amount, false);
				break;
			case buffStatus.slowing.id://「鈍化」の効果
				actionStatusBuf(buffStatus.dexterityDown, status.amount);
				break;
			case buffStatus.rage.id://「激怒」の効果
				actionStatusBuf(buffStatus.attackUp, status.amount);
				break;
			case buffStatus.bomb40.id://「爆弾」の効果
				status.amount--;
				if(status.amount === 0){
					actionAllAttackSimple(40, false);
				}
				break;
			case buffStatus.bomb50.id://「爆弾」の効果
				status.amount--;
				if(status.amount === 0){
					actionAllAttackSimple(50, false);
				}
				break;
			default:
				break;
		}
	});
	// 効果が切れた状態変化を削除する
	playerStatus.statuses = playerStatus.statuses.filter((status) => {
		return status.amount !== 0;
	});
	if(isDefeated){
		return;
	}
	applyRoomCurses(closingHand);
	if(isDefeated){
		return;
	}
	// ターン終了時に得たブロックも使えるよう、火傷は1枚ずつ強化効果の解決後に処理する。
	for(const card of burns){
		takeBlockableDamage(card.amount.burnDamage);
		if(isDefeated){
			return;
		}
	}
	const constricted = playerStatus.statuses.find(item => item.id === buffStatus.constricted.id);
	if(constricted){
		takeBlockableDamage(constricted.amount);
		if(isDefeated){
			return;
		}
	}
	// エネミーの状態変化処理
	currentEnemies.forEach((enemy) => {
		// ブロックの初期化
		const tears = enemy.currentStatus.status
			.find((status) => status.id === buffStatus.tears.id);
		if(!tears){
			enemy.currentStatus.block = 0;
		}
		// 「毒」の効果発動
		const poison = enemy.currentStatus.status
			.find((status) => status.id === buffStatus.poison.id);
		if(poison){
			applyEnemyHPDamage(enemy, poison.amount);
			poison.amount--;
		}
		// 無敵は残量0でもターン開始時に再設定するため残す。
		enemy.currentStatus.status = enemy.currentStatus.status.filter((status) => {
			return status.amount !== 0 || status.id === buffStatus.invincible.id;
		});
	});
	checkEnemyDefeated(currentEnemies, playerStatus);
	updatePlayerStatusDom(playerStatus);
	updateEnemyStatusDom(currentEnemies);
	if(allDefeatedFlag){
		allEnemiesDefeated();
	} else {
		startEnemiesTurn();
	}
}

/*******************************************************/
/* applyConfusionCost：混乱中のドローやポーションの効果で戦闘用カードのコストを再抽選する
/*******************************************************/
function applyConfusionCost(card, force = false){
	const amount = card.amount;
	if((!force && !playerStatus.statuses.some(item => item.id === buffStatus.confusion.id)) ||
		!Number.isInteger(amount.cost) || amount.cost < 0 ||
		['conditionsNotAvailable', 'conditionsAbnormal', 'conditionsCurse'].includes(amount.conditions)){
		return;
	}
	// 混乱を解除しても、すでに抽選したコストは戦闘中のカードに残す。
	// 戦闘用のコピーだけを書き換え、次のドローで混乱が続いていれば再抽選する。
	card.amount = {...amount, changedCost: Math.floor(Math.random() * 4)};
}

/*******************************************************/
/* insertHexCard：呪詛で山札のランダムな位置にめまいを1枚挿入する
/*******************************************************/
function insertHexCard(){
	const card = deepCopyCard(abnormalCardList.Dizziness);
	insertAbnormalCard(card);
	setLocalStorage(keyContinueDeck, myDeck);
	updateDeckDom();
	animatePlayerAddDeck([card]);
}

/*******************************************************/
/* insertAbnormalCard：状態異常カード1枚を山札のランダムな位置に挿入する
/*******************************************************/
function insertAbnormalCard(card){
	const position = Math.floor(Math.random() * (myDeck.length + 1));
	pushDeck(card);
	const added = myDeck.pop();
	myDeck.splice(position, 0, added);
	myDeck = renumberCards(myDeck);
}

/*******************************************************/
/* drawCardFromDeck：追加ドローも含めて処理の深さを管理し、引いたカードを返す
/*******************************************************/
function drawCardFromDeck(count = 1){
	if(isDefeated){
		return [];
	}
	// シャッフル時のアーティファクトが endAction を呼んでも、進行中のドローを優先する。
	drawDepth++;
	try{
		return drawCardsFromPile(count);
	} finally{
		drawDepth--;
	}
}

/*******************************************************/
/* drawCardsFromPile：ドロー制限と手札上限を確認し、必要に応じて捨て札を山札に戻しながら引く
/*******************************************************/
function drawCardsFromPile(count){
	let drawCount = count;
	const drawCards = [];
	if(playerStatus.statuses
		.find((status) => status.id === buffStatus.noDraw.id)
	){
		console.log('デバフによって引けません');
		return drawCards;
	}
	if(myHand.length + drawCount >= maxHandCardNum){
		drawCount = maxHandCardNum - myHand.length;
	}
	console.log(`draw: ${drawCount}`);
	for(let i = 0; i < drawCount; i++){
		if(myDeck.length <= 0){
			// 捨て札をデッキに再構築する
			reconfigureDeck();
		}
		// デッキから手札へカードを引く
		const card = shiftDeck();
		if(card !== undefined){
			applyConfusionCost(card);
			pushHand(card);
			drawCards.push(card);
			if('drawFanc' in card.amount){
				if(card.amount.drawFanc !== ''){
					const storedFunc = globalThis[card.amount.drawFanc];
					if(typeof storedFunc === 'function'){
						storedFunc(card);
					}
				}
			}
			if(card.type === type.abnormal){
				// 「弾幕」の効果
				const barrage = playerStatus.statuses
					.find((status) => status.id === buffStatus.barrage.id);
				if(barrage){
					actionAllAttackSimple(barrage.amount, false);
				}
				// 「逆境」の効果
				const adversity = playerStatus.statuses
					.find((status) => status.id === buffStatus.adversity.id);
				if(adversity){
					const cards = drawCardFromDeck(adversity.amount);
					cards.forEach((drawCard) => {
						drawCards.push(drawCard);
					});
				}
			}
		} else {
			console.log('shiftDeck undefined');
			break;
		}
	}
	// デッキと手札をローカルストレージに記憶
	setLocalStorage(keyContinueDeck, myDeck);
	setLocalStorage(keyContinueHand, myHand);
	return drawCards;
}

/*******************************************************/
/* giftDrawFromDeck：「天賦」のカードを引く
/*******************************************************/
function giftDrawFromDeck(){
	const returnCard = [];
	const giftCardIndex = myDeck.reduce((acc, current, index) => {
		if('gift' in current.amount && current.amount.gift){
			acc.push(index);
		}
		return acc;
	}, []);
	console.log(myDeck);
	console.log(giftCardIndex);
	for(let i = giftCardIndex.length - 1; i >= 0; i--){
		const giftCard = spliceDeck(giftCardIndex[i]);
		applyConfusionCost(giftCard);
		pushHand(giftCard);
		returnCard.push(giftCard);
	}
	console.log(`天賦：${giftCardIndex.length}枚`);
	return returnCard;
}

/*******************************************************/
/* reconfigureDeck：捨て札のカードをデッキに再構成する
/*******************************************************/
function reconfigureDeck(){
	// 捨て札をデッキに格納
	deleteAllTrash().forEach((card) => {
		pushDeck(card);
	});
	// デッキをシャッフル
	myDeck = shuffleArray(myDeck);
	// アーティファクトの効果を発動
	triggerArtifactEffects('shuffleFunc');
	setLocalStorage(keyContinueDeck, myDeck);
	setLocalStorage(keyContinueTrash, myTrash);
}

/*******************************************************/
/* isTimeWarpPending：12枚目の効果を解決している間は追加プレイを止める
/*******************************************************/
function isTimeWarpPending(){
	return currentEnemies.some(enemy => enemy.currentStatus.actionCount.timeWarpPending);
}

/*******************************************************/
/* queueCardPlay：複製を含む各プレイを登録し、死の鼓動・好奇心・タイムワープを処理する
/*******************************************************/
function queueCardPlay(card, amount = card.amount){
	if(isTimeWarpPending() || isDefeated){
		return;
	}
	for(const enemy of currentEnemies){
		const status = enemy.currentStatus;
		if(status.remainHP <= 0){
			continue;
		}
		// 複製も1プレイずつ数え、カード自身がブロックを得る前に処理する。
		const beat = status.status.find(item => item.id === buffStatus.beatOfDeath.id);
		if(beat){
			takeBlockableDamage(beat.amount);
			updatePlayerStatusDom(playerStatus);
			if(isDefeated){
				return;
			}
		}
		const curiosity = status.status.find(item => item.id === buffStatus.curiosity.id);
		if(curiosity && card.type === type.power){
			enemyActionStatusBuf(enemy, true, buffStatus.attackUp, curiosity.amount);
		}
		const warp = status.status.find(item => item.id === buffStatus.timeWarp.id);
		if(warp){
			warp.amount = Number(warp.amount) + 1;
			if(warp.amount === 12){
				status.actionCount.timeWarpPending = true;
			}
		}
	}
	pushStackCards({func: card.func, amount});
	countCardPlay();
}

/*******************************************************/
/* resolveTimeWarp：12枚目の効果と撃破判定が完了してから一度だけ敵ターンに移る
/*******************************************************/
function resolveTimeWarp(){
	const enemy = currentEnemies.find(unit => unit.currentStatus.actionCount.timeWarpPending);
	if(!enemy || enemy.currentStatus.remainHP <= 0 || isDefeated || stackCards.length || currentPhase !== phase.action){
		return;
	}
	delete enemy.currentStatus.actionCount.timeWarpPending;
	const warp = enemy.currentStatus.status.find(item => item.id === buffStatus.timeWarp.id);
	warp.amount = '';
	enemyActionStatusBuf(enemy, false, buffStatus.attackUp, 2);
	setLocalStorage(keyContinueEnemy, currentEnemies);
	updateEnemyAreaDom(currentEnemies, true);
	requestEndTurn();
}

/*******************************************************/
/* countCardPlay：プレイ回数を加算し、均衡の秩序の全体ダメージを判定する
/*******************************************************/
function countCardPlay(){
	// 2回プレイの追加分でも5枚目を通過するため、1回加算するたびに判定する。
	playerStatus.Count.playCardPerTurn++;
	// 複製分も実行順に数えるため、各プレイの直前の枚数を効果キューに残す。
	if(currentEnemies.some(enemy => enemy.actionAlgorithm === 'actionGiantHead')){
		stackCards[stackCards.length - 1].previousPlays = playerStatus.Count.playCardPerTurn - 1;
	}
	if(playerStatus.Count.playCardPerTurn % 5 !== 0){
		return;
	}
	const cosmic = playerStatus.statuses.find((status) => status.id === buffStatus.cosmic.id);
	if(cosmic){
		actionAllAttackSimple(cosmic.amount, false);
	}
}

/*******************************************************/
/* playEffectCard：カードをプレイする
/*******************************************************/
function playEffectCard(card, useCost = true){
	const energyBefore = playerStatus.remainEnergy;

	// 禁聖はプレイ時に判定し、自動プレイでも効果解決後に一度だけ廃棄する。
	const sacredSkill = isSacredSkill(card);
	if(sacredSkill){
		card.amount.tmpDiscard = true;
		delete card.amount.untilPlayCost;
		delete card.amount.tmpCost;
	}

	// 禁聖中は固定コストの支払いを省き、Xの効果量は通常どおり計算する。
	const potionFree = card.amount.potionFree;
	delete card.amount.potionFree;
	if(useCost && !potionFree && (!sacredSkill || card.amount.cost === 'X')){
		if(card.amount.cost === 'X'){
			// コストXのカードの場合
			card.amount.variable = playerStatus.remainEnergy;
			const xPlus = ownedArtifact('XPlus');
			if(xPlus){
				card.amount.variable += 2;
			}
			// 禁聖中も残りエナジーとアーティファクトの補正でXを決め、消費だけを省く。
			if(!sacredSkill){
				playerStatus.remainEnergy = 0;
				updateEnergyDom();
			}
		} else if('changedCost' in card.amount && playerStatus.remainEnergy >= card.amount.changedCost){
			// 仮コスト（戦闘終了時まで）
			playerStatus.remainEnergy -= card.amount.changedCost;
			updateEnergyDom();
		} else if('untilPlayCost' in card.amount && playerStatus.remainEnergy >= card.amount.untilPlayCost){
			// 仮コスト（プレイするまで）
			playerStatus.remainEnergy -= card.amount.untilPlayCost;
			updateEnergyDom();
			delete card.amount.untilPlayCost;
		} else if('tmpCost' in card.amount && playerStatus.remainEnergy >= card.amount.tmpCost){
			// 仮コスト（このターンまで）
			playerStatus.remainEnergy -= card.amount.tmpCost;
			updateEnergyDom();
			delete card.amount.tmpCost;
		} else if(playerStatus.remainEnergy >= card.amount.cost){
			// コスト消費
			playerStatus.remainEnergy -= card.amount.cost;
			updateEnergyDom();
		} else {
			alert('エネルギーが足りません');
			deleteAllTemporaryArea();
			setLocalStorage(keyContinueTemporary, tmpArea);
			return false;
		}
	} else {
		if(card.amount.cost === 'X'){
			card.amount.variable = playerStatus.remainEnergy;
		}
	}
	// 使用確定後だけ手札に残った痛みが発動する。
	for(const item of myHand){
		if(item.No === curseCardList.Pain.No){
			battleDamageHP(1);
			if(isDefeated){
				return false;
			}
		}
	}
	// 支払いに成功した非アタックだけが対象。ドロー効果で直ちに引く可能性があるため先に挿入する。
	if(card.type !== type.attack && playerStatus.statuses.some(item => item.id === buffStatus.hex.id)){
		insertHexCard();
	}
	// 反撃装甲はヒット数によらず、アタックの使用が確定した時点で1回だけ発動する。
	if(card.type === type.attack && currentLevel === stageLevel.boss){
		const armor = currentEnemies[0]?.currentStatus.status.find(status => status.id === buffStatus.sharpArmor.id);
		if(armor){
			takeBlockableDamage(armor.amount);
			if(isDefeated){
				return false;
			}
		}
	}
	// アーティファクトの効果を発動
	triggerArtifactEffects('playFunc');
	// カードを1枚プレイするたび、敵全体に{X}ダメージを与える。
	const parazonium = playerStatus.statuses
		.find((status) => status.id === buffStatus.Parazonium.id);
	if(parazonium){
		actionAllAttackSimple(parazonium.amount, false);
	}
	// カードを1枚プレイするたび、{X}ブロックを得る。
	const lamentation = playerStatus.statuses
		.find((status) => status.id === buffStatus.lamentation.id);
	if(lamentation && lamentation.amount > 0){
		actionBlock(lamentation.amount, otherPaly);
	}

	// アタックカードプレイの場合
	if(card.type === type.attack){
		// アタックカードのカウント
		playerStatus.Count.playAttackPerTurn++;
		// 「アタック」をプレイするたび{X}ブロックを得る。1ターン有効。
		const wind = playerStatus.statuses
			.find((status) => status.id === buffStatus.wind.id);
		if(wind){
			actionBlock(wind.amount, otherPaly);
		}
		// 次の{X}枚の「アタック」を2回プレイする。1ターン有効。
		const attackCombo = playerStatus.statuses
			.find((status) => status.id === buffStatus.attackCombo.id);
		if(attackCombo && attackCombo.amount > 0){
			queueCardPlay(card);
			attackCombo.amount--;
		}
		// アーティファクトの効果を発動
		triggerArtifactEffects('attackFunc');
	}
	// スキルカードプレイの場合
	if(card.type === type.skill){
		// スキルカードのカウント
		playerStatus.Count.playSkillPerTurn++;
		// 次の{X}枚の「スキル」を2回プレイする。1ターン有効。
		const skillCombo = playerStatus.statuses
			.find((status) => status.id === buffStatus.skillCombo.id);
		if(skillCombo && skillCombo.amount > 0 && card.type === type.skill){
			queueCardPlay(card);
			skillCombo.amount--;
		}
		// アーティファクトの効果を発動
		triggerArtifactEffects('skillFunc');
	}
	// パワーカードプレイの場合
	if(card.type === type.power){
		// パワーカードのカウント
		playerStatus.Count.playPowerPerTurn++;
		// アーティファクトの効果を発動
		triggerArtifactEffects('powerFunc');
	}
	currentEnemies.forEach((enemy) => {
		// 「窒息」効果
		const suffocation = enemy.currentStatus.status
			.find((status) => status.id === buffStatus.suffocation.id);
		if(suffocation){
			// ブロック無視
			applyEnemyHPDamage(enemy, suffocation.amount);
		}
		// 「激怒」効果
		const strategy = enemy.currentStatus.status
			.find((status) => status.id === buffStatus.strategy.id);
		if(strategy && card.type === type.skill){
			enemyActionStatusBuf(enemy, true, buffStatus.attackUp, strategy.amount);
		}
	});
	playerStatus.statuses = playerStatus.statuses.filter((status) => {
		return status.amount > 0;
	});

	// 無料化やXコストを考慮し、実際の消費量で判定する。
	const book = ownedArtifact('roomNecro');
	if(book && !book.amount.Count && card.type === type.attack && energyBefore - playerStatus.remainEnergy >= 2){
		book.amount.Count = 1;
		setLocalStorage(keyContinueArtifact, myArtifacts);
		queueCardPlay(card, {...card.amount});
	}
	// 複製は全カード種別で効果のみを追加し、カード移動とコスト消費は1回に限る。
	const duplicate = playerStatus.statuses.find(status => status.id === buffStatus.duplicate.id);
	if(duplicate && duplicate.amount > 0){
		queueCardPlay(card, {...card.amount});
		duplicate.amount--;
		if(duplicate.amount === 0){
			playerStatus.statuses = playerStatus.statuses.filter(status => status !== duplicate);
		}
	}
	queueCardPlay(card);
	if(isDefeated){
		return;
	}
	pushPlayArea(card);
	setLocalStorage(keyContinueHand, myHand);
	setLocalStorage(keyContinueStack, stackCards);
	setLocalStorage(keyContinuePlayerStatus, playerStatus);
	setLocalStorage(keyContinueArtifact, myArtifacts);
}

/*******************************************************/
/* drawIfEmptyHand：陰陽の証で手札が空のときに1枚引く
/*******************************************************/
function drawIfEmptyHand(){
	// 選択中・敵ターン・勝利後には補充しない。最後の使用札も捨て札へ移動してから判定する。
	if(drawDepth || currentPhase !== phase.action || myHand.length || !ownedArtifact('noCardDraw') ||
		!currentEnemies.some(enemy => enemy.currentStatus.remainHP > 0) ||
		(!myDeck.length && !myTrash.length)){
		return;
	}
	const drawn = drawCardFromDeck(1);
	if(!drawn.length){
		return;
	}
	drawn.forEach(card => animateDrawDeck(card));
	setLocalStorage(keyContinueTrash, myTrash);
	updateDeckDom();
	updateTrashDom();
	$.when(cardDrawPromise).done(updateHandDom);
}

/*******************************************************/
/* endAction：待機中のカード効果を順に処理し、使用済みカードの移動と戦闘状態の更新を行う
/*******************************************************/
function endAction(){
	if(isDefeated){
		return false;
	}
	resolveTrainingBlock();
	// カードの解決を終えた時点で次のアタック用の倍率に切り替える。
	for(const enemy of currentEnemies){
		const slow = enemy.currentStatus.status.find(item => item.id === buffStatus.slow.id);
		if(slow){
			slow.amount = (stackCards[0]?.previousPlays ?? playerStatus.Count.playCardPerTurn) || '';
		}
	}
	console.log('endAction');
	let ret = false;
	if(stackCards.length === 0){
		// すべての効果を解決した後にだけ、使用したカードの移動先を決める。
		const playCards = deleteAllPlayArea();
		setLocalStorage(keyContinuePlayArea, playArea);
		playCards.forEach((playCard) => {
			if(playCard.type === type.power){
				// パワーは使用するとその戦闘中デッキから取り除かれる。この処理は廃棄ではない。
				console.log(`「${playCard.name}」は取り除かれた。`);
			} else if(
				('tmpDiscard' in playCard.amount && playCard.amount.tmpDiscard) ||
				('discard' in playCard.amount && playCard.amount.discard)
			){
				if('tmpDiscard' in playCard.amount){
					delete playCard.amount.tmpDiscard;
				}
				const probabilityTrash = ownedArtifact('probabilityTrash');
				if(probabilityTrash && probability(50)){
					pushTrash(playCard);
					setLocalStorage(keyContinueTrash, myTrash);
					updateTrashDom();
				} else {
					discardCardProcess(playCard);
					setLocalStorage(keyContinueDiscard, discard);
					updateDiscardDom();
				}
			} else {
				pushTrash(playCard);
				setLocalStorage(keyContinueTrash, myTrash);
				updateTrashDom();
			}
		});
		// 再帰したendActionの外側で撃破判定やセーブが終わるのを待つ。
		if(isTimeWarpPending()){
			queueMicrotask(resolveTimeWarp);
		}
		drawIfEmptyHand();
		return true;
	}
	// 攻撃を内部的に行う
	const cardInfo = shiftStackCards();
	if(cardInfo !== undefined){
		// 連鎖した効果は登録順に取り出す。選択待ちの効果はフェイズの再開後に続きを処理する。
		const storedFunc = globalThis[cardInfo.func];
		if(typeof storedFunc === 'function'){
			ret = storedFunc(cardInfo.amount);
		} else if(cardInfo.func === ''){
			// 蒸留した混沌で粘液などを使った場合も、後続の自動プレイを続ける。
			ret = endAction();
		}
	}
	if(isDefeated){
		return false;
	}
	// 同じターン内で「パワー」「アタック」「スキル」を1枚ずつプレイした時、
	// 自分にかかっているすべてのデバフを取り除く。
	const clear = ownedArtifact('clear');
	if(clear && clear.amount.flag &&
		playerStatus.Count.playAttackPerTurn >= 1 &&
		playerStatus.Count.playSkillPerTurn >= 1 &&
		playerStatus.Count.playPowerPerTurn >= 1
	){
		// 連鎖効果や再読み込みで同じターンに再発動しないよう、使用済みの状態を保存する。
		clear.amount.flag = false;
		// 包囲は矛か盾を撃破するまで解除できない。
		playerStatus.statuses = playerStatus.statuses.filter(status => status.type === statusType.buff || status.id === buffStatus.surrounded.id);
		setLocalStorage(keyContinueArtifact, myArtifacts);
	}

	checkEnemyDefeated(currentEnemies, playerStatus);
	setLocalStorage(keyContinueDeck, myDeck);
	setLocalStorage(keyContinueHand, myHand);
	setLocalStorage(keyContinueTrash, myTrash);
	setLocalStorage(keyContinueDiscard, discard);
	setLocalStorage(keyContinuePlayArea, playArea);
	setLocalStorage(keyContinueStack, stackCards);
	setLocalStorage(keyContinuePlayerStatus, playerStatus);
	setLocalStorage(keyContinueEnemy, currentEnemies);
	// ステータス部分だけ更新する
	updatePlayerStatusDom(playerStatus);
	updateEnemyStatusDom(currentEnemies);
	// アーティファクトのカウント更新
	updateArtifactDom();
	// 攻撃アニメーションの完了を待ち、DOM更新する
	$.when(
		playerAttackPromise,
		playerGetBlockPromise,
		playerAbnormalityPromise
	).done(() => {
		updatePlayerAreaDom(playerStatus);
	});
	$.when(
		enemyAbnormalityPromise,
		enemyDefeatedPromise
	).done(() => {
		updateEnemyAreaDom(currentEnemies, true);
	});
	$.when(
		cardDrawPromise,
		cardTrashPromise,
		cardDiscardPromise,
		cardAddHandPromise
	).done(() => {
		updateHandDom();
		updateDeckDom();
		updateTrashDom();
		updateDiscardDom();
	});
	updateEnergyDom();

	if(allDefeatedFlag){
		console.log('全滅');
		$.when(
			enemyDefeatedPromise
		).done(() => {
			console.log('allEnemiesDefeated');
			allEnemiesDefeated();
		});
	}
	return ret;
}

/*******************************************************/
/* clickHandProcess：手札クリック時の処理
/*******************************************************/
function clickHandProcess(handCardDiv, hand){
	const index = findIndexTemporaryArea('id', hand.id);
	switch(currentPhase){
		case phase.action:
			// 「アタック封印」の効果
			const attackSealed = playerStatus.statuses
				.find((status) => status.id === buffStatus.attackSealed.id);
			if(attackSealed && hand.type === type.attack){
				alert(`${buffStatus.attackSealed.name}によりアタックが使えません`);
				break;
			}
			// 発動条件
			if('conditions' in hand.amount && hand.amount.conditions !== ''){
				const conditionsFunc = globalThis[hand.amount.conditions];
				if(typeof conditionsFunc === 'function'){
					if(!conditionsFunc()){
						alert('発動条件を満たしていません。');
						break;
					} else {
						console.log('発動可能');
					}
				}
			}
			if(playerStatus.Count.playCardPerTurn >= 3 && myHand.some(item => item.No === curseCardList.Normality.No)){
				alert('凡庸により、これ以上カードをプレイできません。');
				return;
			}
			const energySixPlay = ownedArtifact('energySixPlay');
			if(energySixPlay && playerStatus.Count.playCardPerTurn >= 6){
				alert('これ以上カードをプレイできません。');
				break;
			}
			// 混乱で元のコストより高くなった場合も、支払えないカードは手札に残す。
			const cost = hand.amount.changedCost ?? hand.amount.untilPlayCost ?? hand.amount.tmpCost ?? hand.amount.cost;
			if(!hand.amount.potionFree && !isSacredSkill(hand) && hand.amount.cost !== 'X' && cost > playerStatus.remainEnergy){
				alert('エネルギーが足りません');
				return;
			}
			// 復活待機中に対象のない攻撃を消費しない。
			const needsTarget = hand.type === type.attack ||
				['effectDebuff', 'effectDoubleDebuff', 'effectTimesDebuff', 'effectDefenseAndDebuff'].includes(hand.func);
			if(needsTarget && !currentEnemies.some(enemy => enemy.currentStatus.remainHP > 0)){
				return;
			}
			const handIndex = findIndexHand('id', hand.id);
			const card = spliceHand(handIndex);
			updateHandDom();
			playEffectCard(card);
			endAction();
			break;
		case phase.enemy:
			break;
		case phase.trash:
		case phase.discard:
		case phase.unshiftDeck:
		case phase.unshiftDeckAndZero:
		case phase.pushDeckAndZero:
		case phase.reproductionToNextTurn:
			// 手札を1枚選択
			if(index === -1){
				if(tmpArea.length < 1){
					pushTemporaryArea(hand);
					handCardDiv.addClass('select');
				} else {
					const cancelCard = shiftTemporaryArea();
					$(`#hand-card${cancelCard.id}`).removeClass('select');
					pushTemporaryArea(hand);
					handCardDiv.addClass('select');
				}
			} else {
				spliceTemporaryArea(index);
				handCardDiv.removeClass('select');
			}
			break;
		case phase.twoTrash:
			// 手札を2枚選択
			if(index === -1){
				if(tmpArea.length < 2){
					pushTemporaryArea(hand);
					handCardDiv.addClass('select');
				} else {
					const cancelCard = shiftTemporaryArea();
					$(`#hand-card${cancelCard.id}`).removeClass('select');
					pushTemporaryArea(hand);
					handCardDiv.addClass('select');
				}
			} else {
				spliceTemporaryArea(index);
				handCardDiv.removeClass('select');
			}
			break;
		case phase.threeTrash:
		case phase.threeDiscard:
			// 手札を3枚選択
			if(index === -1){
				if(tmpArea.length < 3){
					pushTemporaryArea(hand);
					handCardDiv.addClass('select');
				} else {
					const cancelCard = shiftTemporaryArea();
					$(`#hand-card${cancelCard.id}`).removeClass('select');
					pushTemporaryArea(hand);
					handCardDiv.addClass('select');
				}
			} else {
				spliceTemporaryArea(index);
				handCardDiv.removeClass('select');
			}
			break;
		case phase.fiveDiscard:
			// 手札を5枚選択
			if(index === -1){
				if(tmpArea.length < 5){
					pushTemporaryArea(hand);
					handCardDiv.addClass('select');
				} else {
					const cancelCard = shiftTemporaryArea();
					$(`#hand-card${cancelCard.id}`).removeClass('select');
					pushTemporaryArea(hand);
					handCardDiv.addClass('select');
				}
			} else {
				spliceTemporaryArea(index);
				handCardDiv.removeClass('select');
			}
			break;
		case phase.selectPushDeckAndZero:
		case phase.selectTrashAndDraw:
			// 手札を好きな枚数選択
			if(index === -1){
				pushTemporaryArea(hand);
				handCardDiv.addClass('select');
			} else {
				spliceTemporaryArea(index);
				handCardDiv.removeClass('select');
			}
			break;
		case phase.upGrade:
			// 手札を1枚選択（アップグレード可能なカード限定）
			if(index === -1){
				if('key' in hand && hand.key !== undefined){
					if(tmpArea.length < 1){
						pushTemporaryArea(hand);
						handCardDiv.addClass('select');
						selectEnhanceCardDom(hand);
					} else {
						const cancelCard = shiftTemporaryArea();
						$(`#hand-card${cancelCard.id}`).removeClass('select');
						pushTemporaryArea(hand);
						handCardDiv.addClass('select');
						selectEnhanceCardDom(hand);
					}
				}
			} else {
				spliceTemporaryArea(index);
				handCardDiv.removeClass('select');
			}
			break;
		case phase.reproductionToHand:
		case phase.twoReproductionToHand:
			// 手札を1枚選択（アタック・パワー限定）
			if(hand.type === type.attack || hand.type === type.power){
				if(index === -1){
					if(tmpArea.length < 1){
						pushTemporaryArea(hand);
						handCardDiv.addClass('select');
					} else {
						const cancelCard = shiftTemporaryArea();
						$(`#hand-card${cancelCard.id}`).removeClass('select');
						pushTemporaryArea(hand);
						handCardDiv.addClass('select');
					}
				} else {
					spliceTemporaryArea(index);
					handCardDiv.removeClass('select');
				}
			} else {
				alert('「アタック」か「パワー」しか選択できません。');
			}
			break;
		case phase.repair:
			// 手札をX枚選択
			const repair = playerStatus.statuses
				.find((status) => status.id === buffStatus.repair.id);
			if(index === -1 && repair){
				if(tmpArea.length < repair.amount){
					pushTemporaryArea(hand);
					handCardDiv.addClass('select');
				} else {
					const cancelCard = shiftTemporaryArea();
					$(`#hand-card${cancelCard.id}`).removeClass('select');
					pushTemporaryArea(hand);
					handCardDiv.addClass('select');
				}
			} else {
				spliceTemporaryArea(index);
				handCardDiv.removeClass('select');
			}
			break;
		case phase.caitSea:
			// 手札をX枚選択
			const caitSea = playerStatus.statuses
				.find((status) => status.id === buffStatus.caitSea.id);
			if(index === -1 && caitSea){
				if(tmpArea.length < caitSea.amount){
					pushTemporaryArea(hand);
					handCardDiv.addClass('select');
				} else {
					const cancelCard = shiftTemporaryArea();
					$(`#hand-card${cancelCard.id}`).removeClass('select');
					pushTemporaryArea(hand);
					handCardDiv.addClass('select');
				}
			} else {
				spliceTemporaryArea(index);
				handCardDiv.removeClass('select');
			}
			break;

		default:
			break;
	}
	return true;
}

/*******************************************************/
/* clickTrashCardProcess：捨て札クリック時の処理
/*******************************************************/
function clickTrashCardProcess(trashCardDiv, card){
	const trashIndex = findIndexTemporaryArea('id', card.id);
	switch(currentPhase){
		case phase.restore:
			if(trashIndex === -1){
				if(tmpArea.length < 1){
					pushTemporaryArea(card);
					trashCardDiv.addClass('select');
				} else {
					spliceTemporaryArea(trashIndex);
					$('.show-card').removeClass('select');
					pushTemporaryArea(card);
					trashCardDiv.addClass('select');
				}
			} else {
				spliceTemporaryArea(trashIndex);
				trashCardDiv.removeClass('select');
			}
			console.log(tmpArea);
			break;
		default:
			break;
	}
	return true;
}

/*******************************************************/
/* clickDiscardCardProcess：廃棄札クリック時の処理
/*******************************************************/
function clickDiscardCardProcess(trashCardDiv, card){
	const discardIndex = findIndexTemporaryArea('id', card.id);
	switch(currentPhase){
		case phase.reuseToHand:
			if(discardIndex === -1){
				if(tmpArea.length < 1){
					pushTemporaryArea(card);
					trashCardDiv.addClass('select');
				} else {
					spliceTemporaryArea(discardIndex);
					$('.show-card').removeClass('select');
					pushTemporaryArea(card);
					trashCardDiv.addClass('select');
				}
			} else {
				spliceTemporaryArea(discardIndex);
				trashCardDiv.removeClass('select');
			}
			console.log(tmpArea);
			break;
		default:
			break;
	}
	return true;
}

/*******************************************************/
/* clickDeckCardProcess：デッキクリック時の処理
/*******************************************************/
function clickDeckCardProcess(deckCardDiv, card){
	// 対象外のカードをクリックしても、それまでの選択を維持する。
	const canSelect = (currentPhase === phase.searchAttackToHand && card.type === type.attack) ||
		(currentPhase === phase.searchSkillToHand && card.type === type.skill);
	if(!canSelect){
		return false;
	}

	// 選択は常に1枚まで。同じカードを再度クリックした場合は選択を解除する。
	const selected = shiftTemporaryArea();
	if(selected){
		$(`#deck-card${selected.id}`).removeClass('select');
		if(selected.id === card.id){
			return true;
		}
	}
	pushTemporaryArea(card);
	deckCardDiv.addClass('select');
	return true;
}

/*************************************************************************************/
/* エネミー関連
/*************************************************************************************/
/*******************************************************/
/* isSurrounded：矛と盾の両方に包囲されているかを判定する
/*******************************************************/
function isSurrounded(){
	return playerStatus.statuses.some(item => item.id === buffStatus.surrounded.id);
}

/*******************************************************/
/* faceSpireEnemy：単体対象の行動で正面を変更し、背後の敵の予兆を更新する
/*******************************************************/
function faceSpireEnemy(target){
	if(!isSurrounded() || !currentEnemies.includes(target) || target.currentStatus.remainHP <= 0 ||
		!target.currentStatus.status.some(item => item.id === buffStatus.backAttack.id)){
		return;
	}
	for(const enemy of currentEnemies){
		const status = enemy.currentStatus;
		status.status = status.status.filter(item => item.id !== buffStatus.backAttack.id);
		if(enemy !== target && status.remainHP > 0){
			status.status.push({...buffStatus.backAttack});
		}
	}
	updateEnemyStatusDom(currentEnemies);
}

/*******************************************************/
/* releaseSpireSurround：片方の撃破時に包囲を解除し、残った敵の背面補正を消す
/*******************************************************/
function releaseSpireSurround(enemies, player){
	if(!player.statuses.some(item => item.id === buffStatus.surrounded.id) || !enemies.some(enemy => enemy.currentStatus.remainHP <= 0)){
		return;
	}
	player.statuses = player.statuses.filter(item => item.id !== buffStatus.surrounded.id);
	for(const enemy of enemies){
		enemy.currentStatus.status = enemy.currentStatus.status.filter(item => item.id !== buffStatus.backAttack.id);
	}
}

/*******************************************************/
/* setupEnemy：出現した敵をレベルごとに決める
/*******************************************************/
function setupEnemy(){
	const encounter = getLocalStorage(keyContinueEvent);
	const mt = new MersenneTwister();
	const continued = getLocalStorage(keyContinueFlag);
	const lastEnemyGroup = getLocalStorage(keyContinueEnemy);
	if(lastEnemyGroup && continued === continueFlag.inGame){
		currentEnemies = lastEnemyGroup;
		// 戦闘途中でも残りHPや行動は維持し、ボスの種別と表示サイズを現在の定義に合わせる。
		if(currentLevel === stageLevel.boss){
			const bosses = Object.values(bossEnemyList);
			for(const enemy of currentEnemies){
				const boss = bosses.find(item => item.name === enemy.name);
				if(boss){
					enemy.isBoss = boss.isBoss;
					enemy.size = boss.size;
				}
			}
		}
	} else {
		switch(currentLevel){
			case stageLevel.normal:
			case stageLevel.special: {
				const isElite = currentLevel === stageLevel.special;
				const towerBattles = battleCount - getLocalStorage(keyContinueTowerStartCount);
				const pool = encounter?.fight ?
					[{weight: 1, enemiesFunc: () => getRoomEnemies(encounter)}] : getTowerEnemyPool(isElite, towerBattles);
				const totalWeight = pool.reduce((sum, item) => sum + item.weight, 0);
				let enemyGroupWeight = mt.nextInt(0, totalWeight);
				for(const enemy of pool){
					if(enemyGroupWeight < enemy.weight){
						const enemiesOrganization = enemy.enemiesFunc();
						if(!isElite && towerBattles < 3){
							console.log(enemiesOrganization);
						}
						currentEnemies = deepCopyEnemies(enemiesOrganization);
						break;
					}
					enemyGroupWeight -= enemy.weight;
				}

				// エリート戦だけアーティファクトのHP低下を初期HPと最大HPの両方に反映する。
				const reduceHP = isElite && ownedArtifact('eliteHpDown');
				currentEnemies.forEach((enemy, i) => {
					const randomHP = mt.nextInt(enemy.minHP, enemy.maxHP + 1);
					const maxHP = reduceHP ? Math.floor(randomHP * 0.75) : randomHP;
					enemy.currentStatus.maxHP = maxHP;
					enemy.currentStatus.remainHP = maxHP;
					enemy.currentStatus.divId = `enemy${i}`;
				});
				break;
			}
			case stageLevel.boss: {
				const bossKey = getLocalStorage(keyContinueTowerBoss);
				currentEnemies = createBossParty(encounter?.fight === 'bloom' ? encounter.boss : bossKey);
				break;
			}
			default:
				const enemiesOrganization = testEnemies[0].enemiesFunc();
				currentEnemies = deepCopyEnemies(enemiesOrganization);
				currentEnemies.forEach((enemy, i) => {
					const randomHP = mt.nextInt(enemy.minHP, enemy.maxHP + 1);
					enemy.currentStatus.maxHP = randomHP;
					enemy.currentStatus.remainHP = randomHP;
					enemy.currentStatus.divId = `enemy${i}`;
				});
				break;
		}
		console.log(`currentLevel: ${currentLevel}`);
		// 第3階層のガーゴイルだけ、最初の予兆より前に興奮を適用する。
		if(getLocalStorage(keyContinueClearedTowers) === 2){
			for(const enemy of currentEnemies){
				if(enemy.actionAlgorithm === 'actionGargoyle'){
					enemyActionBlock(enemy, false, enemyMoves.crusherPower.block);
					enemyActionStatusBuf(enemy, false, buffStatus.attackUp, enemyMoves.crusherPower.buff);
					enemy.currentStatus.actionCount.last = 'crusherPower';
				}
			}
		}
		// 初回表示前に敵HPを確定する。戦闘再開時は保存済みの編成を使い、回数を消費しない。
		triggerArtifactEffects('enemySetupFunc');
		if(currentEnemies.some(enemy => enemy.actionAlgorithm === 'actionSpireShield')){
			playerStatus.statuses.push({...buffStatus.surrounded, amount: 1});
			updatePlayerStatusDom(playerStatus);
		}
		setLocalStorage(keyContinueLevel, currentLevel);
		setLocalStorage(keyContinueEnemy, currentEnemies);
	}
	targetingEnemy();
	if(isSurrounded()){
		currentTarget = currentEnemies.find(enemy => !enemy.currentStatus.status.some(item => item.id === buffStatus.backAttack.id)) ?? currentTarget;
	}
	updateEnemyAreaDom(currentEnemies, false);
	console.log(currentEnemies);
}

/*******************************************************/
/* startEnemiesTurn：敵のターン処理を行う
/*******************************************************/
async function startEnemiesTurn(){
	if(isDefeated){
		return;
	}
	// 先に確定した戦闘結果を保存し、画面では行動前のコピーを使って敵の攻撃を順に再現する。
	const animatePlayerStatus = deepCopyPlayerStatus(playerStatus);
	// 計算前の復活可否を演出用に保持する。
	animatePlayerStatus.fairyCount = potionSlots.filter(key => key === 'fairy').length;
	animatePlayerStatus.canRevive = ownedArtifact('Reraise')?.amount.Count > 0;
	const animateCurrentEnemies = deepCopyEnemies(currentEnemies);
	// 敵の予測した攻撃を内部的に行う
	for(const [index, enemy] of currentEnemies.entries()){
		if(
			!enemy.currentStatus.status.some(status => status.id === dead.id) &&
			!enemy.currentStatus.status.some(status => status.id === buffStatus.fainting.id)
		){
			const nextAction = enemy.currentStatus.nextAction;
			if(Object.keys(nextAction).length > 0){
				const storedFunc = globalThis[nextAction.func];
				if(typeof storedFunc === 'function'){
					storedFunc(enemy, playerStatus, false, currentEnemies);
					if(isDefeated){
						// 次のターンには進まず、致死攻撃を行った敵までを順に再生する。
						await animateEnemyActions(animateCurrentEnemies, animatePlayerStatus, index);
						showDefeatDom();
						return;
					}
				}
			}
		}
	}
	// 召喚元が反射・カウンターで倒れた場合は、演出後に戦闘を終了する。
	if(isSummonerDefeated(currentEnemies)){
		await animateEnemyActions(animateCurrentEnemies, animatePlayerStatus);
		checkEnemyDefeated(currentEnemies, playerStatus);
		allEnemiesDefeated();
		return;
	}
	resolveGoblinSummons();
	resolveBossSummons();
	resolveDaggerSummons();
	resolveEnemyRevivals();
	// ターン開始効果とセーブは分裂後の編成に適用し、演出には行動前のコピーを使う。
	resolveSlimeSplits();
	startTurnStatuses(playerStatus, currentEnemies, false);
	// 自爆・死の宣告・反射による死亡も次のドロー前に確定し、全滅時は演出後に報酬へ進む。
	if(currentEnemies.some(enemy => enemy.currentStatus.remainHP <= 0 && !enemy.currentStatus.status.some(item => item.id === dead.id))){
		checkEnemyDefeated(currentEnemies, playerStatus, false);
		if(allDefeatedFlag){
			await animateEnemyActions(animateCurrentEnemies, animatePlayerStatus);
			allEnemiesDefeated();
			return;
		}
	}
	startTurnProcess();
	if(isDefeated){
		return;
	}
	// 次の予測を決定する
	decideNextAction();
	setLocalStorage(keyContinueArtifact, myArtifacts);
	setLocalStorage(keyContinuePhase, currentPhase);
	setLocalStorage(keyContinueDeck, myDeck);
	setLocalStorage(keyContinueHand, myHand);
	setLocalStorage(keyContinueTrash, myTrash);
	setLocalStorage(keyContinueDiscard, discard);
	// 保留札は手札へ移動済み。演出用に残した分を再開時に再度加えない。
	removeLocalStorage(keyContinueHold);
	setLocalStorage(keyContinueTurn, currentTurn);
	setLocalStorage(keyContinueEnemy, currentEnemies);
	setLocalStorage(keyContinuePlayerStatus, playerStatus);

	await animateEnemyActions(animateCurrentEnemies, animatePlayerStatus);
	startTurnStatuses(animatePlayerStatus, animateCurrentEnemies, true);
	startTurn();
}

/*******************************************************/
/* animateEnemyActions：敵の行動を順番に再生し、致死攻撃ではHP0の表示を残して終了する
/*******************************************************/
async function animateEnemyActions(animateCurrentEnemies, animatePlayerStatus, lethalIndex = -1){
	for(const [index, enemy] of animateCurrentEnemies.entries()){
		const isLethalHit = index === lethalIndex;
		if(!enemy.currentStatus.status.some(status => status.id === dead.id)){
			const nextAction = enemy.currentStatus.nextAction;
			if(Object.keys(nextAction).length > 0){
				fadeOutEnemyOmenDom(enemy);
				await sleep(omenFadeOutWaitTime);
				if(!enemy.currentStatus.status.some(status => status.id === buffStatus.fainting.id)){
					const storedFunc = globalThis[nextAction.func];
					if(typeof storedFunc === 'function'){
						await storedFunc(enemy, animatePlayerStatus, true, animateCurrentEnemies);
					}
					updateEnemyStatusDom(animateCurrentEnemies);
					if(enemyAttackWaitFlag || isLethalHit){
						// 敵の前進が完了した瞬間に、被弾演出と両方のHP表示を同期する。
						await animateEnemyAttack(enemy);
						animatePlayerDamage(isLethalHit);
						if(isLethalHit){
							animatePlayerStatus.remainHP = 0;
						}
						updatePlayerStatusDom(animatePlayerStatus);
					}
					await sleep(enemyActionDisplayTime);
					if(isLethalHit){
						enemyAttackWaitFlag = false;
						return;
					}
				}
				enemy.currentStatus.nextAction = {};
			}
		}
		updatePlayerAreaDom(animatePlayerStatus);
		updateEnemyAreaDom(animateCurrentEnemies, true);
		enemyAttackWaitFlag = false;
	}
}

/*******************************************************/
/* decideNextAction：敵の次の行動を決める
/*******************************************************/
function decideNextAction(){
	currentEnemies.forEach((enemy) => {
		if(!enemy.currentStatus.status.some(status => status.id === dead.id)){
			const actionFunc = enemy.actionAlgorithm;
			if(actionFunc !== ''){
				const storedFunc = globalThis[actionFunc];
				if(typeof storedFunc === 'function'){
					enemy.currentStatus.nextAction = storedFunc(enemy.currentStatus);
				}
			}
		}
	});
}

/*******************************************************/
/* checkEnemyDefeated：敵が倒されたかチェックする
/*******************************************************/
function checkEnemyDefeated(enemies, playerInfo, animationFlag = true){
	if(isDefeated){
		return;
	}
	releaseSpireSurround(enemies, playerInfo);
	// 召喚元の撃破で逃走するお供は討伐報酬や撃破時の効果を発生させない。
	if(isSummonerDefeated(enemies)){
		for(const enemy of enemies){
			if(isMinion(enemy) && enemy.currentStatus.remainHP > 0){
				enemy.currentStatus.status = [dead];
				enemy.currentStatus.nextAction = {};
				animateDefeated(enemy);
			}
		}
	}
	allDefeatedFlag = true;
	let autophagyFlag = false;
	enemies.forEach((enemy) => {
		if(!enemy.currentStatus.status.some(status => status.id === dead.id)){
			if(enemy.currentStatus.remainHP <= 0){
				if(enemy.currentStatus.status.some(item => item.id === buffStatus.sleepingBoss.id)){
					prepareAwakening(enemy.currentStatus);
					targetingEnemy();
					return;
				}
				// 待機中は討伐扱いにして攻撃対象から外す。全員が倒れた場合はそのまま勝利する。
				if(enemy.currentStatus.status.some(item => item.id === buffStatus.lifeLink.id)){
					enemy.currentStatus.remainHP = 0;
					enemy.currentStatus.actionCount.revive = 2;
					enemy.currentStatus.nextAction = {};
				}
				// 停滞のカードは撃破したときだけ返す。逃走した個体はこの処理を通らない。
				if(enemy.currentStatus.actionCount.stolenCard){
					releaseOrbCard(enemy.currentStatus);
				}
				enemy.currentStatus.status.splice(0);
				enemy.currentStatus.status.push(dead);
				// 「自壊因子」の効果発動
				const autophagy = enemy.currentStatus.status
					.find((status) => status.id === buffStatus.autophagy.id);
				if(autophagy){
					autophagyFlag = true;
					for(const targetenemy of currentEnemies){
						let totalAttack = enemy.currentStatus.maxHP;
						// ブロック計算
						const enemyBlock = targetenemy.currentStatus.block;
						if(enemyBlock > 0){
							if(enemyBlock >= totalAttack){
								targetenemy.currentStatus.block -= totalAttack;
								totalAttack = 0;
							} else if(enemyBlock < totalAttack){
								targetenemy.currentStatus.block = 0;
								totalAttack = totalAttack - enemyBlock;
							}
						}
						targetenemy.currentStatus.remainHP -= totalAttack;
					}
				}
				// 「花粉」の効果発動
				const pollen = enemy.currentStatus.status
					.find((status) => status.id === buffStatus.pollen.id);
				if(pollen){
					enemyActionStatusDebuff(enemy, playerInfo, animationFlag, buffStatus.defenseDown, pollen.amount);
				}
				// 倒した敵に蓄積していた毒をランダムな敵に付与する。
				const poison = enemy.currentStatus.status
					.find((status) => status.id === buffStatus.poison.id);
				const poisonInfection = ownedArtifact('poisonInfection');
				if(poison && poisonInfection){
					actionStatusRandomDebuf(buffStatus.poison, poison.amount);
				}
				// 敵を倒すと、1エナジーを得て、カードを1枚引く。
				const knockEnergyAndDraw = ownedArtifact('knockEnergyAndDraw');
				if(knockEnergyAndDraw){
					// 討伐状態を付けた直後にだけ付与し、演出の有無で獲得数を変えない。
					playerInfo.remainEnergy += knockEnergyAndDraw.amount.energy;
					const cards = drawCardFromDeck(knockEnergyAndDraw.amount.draw);
					if(animationFlag){
						cards.forEach((card) => animateDrawDeck(card));
					}
				}
				if(animationFlag){
					animateDefeated(enemy);
				}
				targetingEnemy();
			} else {
				allDefeatedFlag = false;
			}
		}
	});
	// お供が全滅していても、第一形態の撃破では報酬を出さない。
	if(enemies.some(enemy => enemy.actionAlgorithm === 'actionMammoth' && enemy.currentStatus.actionCount.revive)){
		allDefeatedFlag = false;
	}
	// 撃破時のドローで弾幕が発動すると、判定済みの敵が新たに倒れることがある。
	const pendingDefeat = enemies.some(enemy => enemy.currentStatus.remainHP <= 0 &&
		!enemy.currentStatus.status.some(status => status.id === dead.id));
	if(autophagyFlag || pendingDefeat){
		checkEnemyDefeated(enemies, playerInfo, animationFlag);
	}
}

/*******************************************************/
/* targetingEnemy：自動でターゲッティングする
/*******************************************************/
function targetingEnemy(){
	// 全員が倒れた復活待機中も、再読み込み時のカード表示に必要な参照を保持する。
	const waiting = currentEnemies.find(enemy => enemy.currentStatus.actionCount.revive);
	if(waiting){
		currentTarget = waiting;
	}
	currentEnemies.forEach((enemy) => {
		if(!enemy.currentStatus.status.some(status => status.id === dead.id)){
			currentTarget = enemy;
		}
	});
}

/*******************************************************/
/* omenText：予兆行動のテキストを出力する
/*******************************************************/
function omenText(omenAction, totalAttack = 0){
	// 予兆の本文では固有効果を伏せ、行動の種類と予測ダメージだけを伝える。
	if(!omenAction){
		return 'この敵が予定している<br>行動を予測できません。';
	}
	const omenText = 'この敵が予定しているのは<br>';
	switch(omenAction.type){
		case enemyActionType.attack:
			return omenText + omenAction.type + 'による<span>' + totalAttack + '</span>ダメージ。';
			break;
		case enemyActionType.block:
			return omenText + omenAction.type + 'を与えること。';
			break;
		case enemyActionType.buff:
			return omenText + omenAction.type + 'の使用。';
			break;
		case enemyActionType.debuff:
			return omenText + omenAction.type + 'を与えること。';
			break;
		case enemyActionType.blockAndAttack:
			return omenText + omenAction.type + 'を<span>' + totalAttack + '</span>ダメージ。';
			break;
		case enemyActionType.blockAndDebuff:
		case enemyActionType.blockAndBuff:
			return omenText + omenAction.type + 'の使用。';
			break;

		case enemyActionType.buffAndAttack:
			return omenText + 'バフを使用し、アタックを<span>' + totalAttack + '</span>ダメージ。';
			break;
		case enemyActionType.debuffAndAttack:
			return omenText + 'デバフを与え、アタックを<span>' + totalAttack + '</span>ダメージ。';
			break;
		default:
			return omenText + '不明です';
			break;
	}
}

/*******************************************************/
/* allEnemiesDefeated：敵がすべて倒された時の処理
/*******************************************************/
function allEnemiesDefeated(){
	if(isDefeated){
		return;
	}
	console.log('allEnemiesDefeated');
	const lastReward = getLocalStorage(keyContinueReward);
	if(lastReward){
		rewards = lastReward;
		continueArtifactPhase();
	} else {
		// 初期化
		rewards = [];
		// 寄生は戦闘中に引かせず、初回の勝利報酬生成時にだけ所有デッキへ加える。
		if(currentEnemies.some(enemy => enemy.currentStatus.actionCount.implanted)){
			getCurseToOriginalDeck('Parasite');
		}
		// 固定報酬のイベントでは通常のポーション抽選やボス報酬を消費しない。
		const encounter = getLocalStorage(keyContinueEvent);
		if(!['arena', 'finals', 'sphere', 'bloom'].includes(encounter?.fight)){
			decidePotionReward();
			// コイン報酬
			const decidedMoneyReward = decideMoneyReward();
			rewards.push(decidedMoneyReward);

			// 武器報酬
			const selectCards = decideCardReward(currentLevel);
			rewards.push(selectCards);

			// 通常の敵が追加でカードをドロップするようになる。
			const additionalRemuneration = ownedArtifact('AdditionalRemuneration');
			if(additionalRemuneration && currentLevel === stageLevel.normal){
				const selectCards = decideCardReward(currentLevel);
				rewards.push(selectCards);
			}

			// アーティファクト報酬
			switch(currentLevel){
				case stageLevel.normal:
					// アーティファクト報酬なし
					break;
				case stageLevel.special:
					const selectArtifacts = decideArtifactsReward();
					selectArtifacts.forEach((selectArtifact) => {
						rewards.push(selectArtifact);
					});
					break;
				case stageLevel.boss:
					const selectArtifact = decideBossArtifactReward();
					rewards.push(selectArtifact);
					break;
				case stageLevel.test:
					const testArtifact = {
						type: rewardType.artifact,
						getFlag: true,
						amount: normalArtifact.insertDeck
					};
					rewards.push(testArtifact);
					break;
				default:
					break;
			}
		}
		if(encounter?.fight){
			prepareRoomRewards(encounter);
		}
		setLocalStorage(keyContinueReward, rewards);
	}
	updateResultContentDom();
	$('.result-title').html('QUEST RESULT');
	$('.skip-btn').off()
		.one('click', () => {
			endBattle();
		});
	$('.result-modal').addClass('active');
}

/*******************************************************/
/* decideMoneyReward：コイン報酬の設定
/*******************************************************/
function decideMoneyReward(){
	const mt = new MersenneTwister();
	let money = 0;
	console.log(`currentLevel: ${currentLevel}`);
	switch(currentLevel){
		case stageLevel.test:
			money = mt.nextInt(moneyReward.normal.min, moneyReward.normal.max);
			break;
		case stageLevel.normal:
			money = mt.nextInt(moneyReward.normal.min, moneyReward.normal.max);
			break;
		case stageLevel.special:
			money = mt.nextInt(moneyReward.special.min, moneyReward.special.max);
			break;
		case stageLevel.boss:
			money = mt.nextInt(moneyReward.boss.min, moneyReward.boss.max);
			break;
		default:
			break;
	}
	if(ownedArtifact('roomIdol')){
		money = Math.floor(money * 1.25);
	}
	return {type: rewardType.money, getFlag: true, amount: money};
}

/*******************************************************/
/* finishDefeat：敗北を確定して戦闘の続行を止め、最後の戦場を保存する
/*******************************************************/
function finishDefeat(deferDefeat = false){
	if(isDefeated){
		return;
	}
	// HPと戦場を先に保存し、再読み込み時は戦闘を再開せずに敗北画面を復元する。
	setLocalStorage(keyContinuePlayerStatus, playerStatus);
	setLocalStorage(keyContinueEnemy, currentEnemies);
	setLocalStorage(keyContinueTurn, currentTurn);
	setLocalStorage(keyContinueArtifact, myArtifacts);
	setLocalStorage(keyContinueFlag, continueFlag.defeat);
	isDefeated = true;
	disabledEndBtn(true);
	if(!deferDefeat){
		showDefeatDom();
	}
}
