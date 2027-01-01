// 塔に入る前のボーナス候補と選択処理

const firstReadyBonuses = [
	{text: 'カードを1枚選んで獲得', action: 'choose', level: stageLevel.normal},
	{text: 'ランダムなレアカードを1枚獲得', action: 'randomRare'},
	{text: '無色のアンコモンカードを1枚獲得', action: 'randomCommon'},
	{text: 'カードを1枚削除', action: 'remove', count: 1},
	{text: 'カードを1枚変化', action: 'change', count: 1},
	{text: 'カードを1枚アップグレード', action: 'upgrade', count: 1},
];
const secondReadyBonuses = [
	{text: 'ランダムなノーマルAFを1個獲得', action: 'artifact', rarity: artifactRarity.common},
	{text: '最初の3回の戦闘で、敵のHPを1にする', action: 'weaken'},
	{text: 'ゴールド100獲得', action: 'gold', amount: 100},
	{text: '最大HP+10%', action: 'maxHP', percent: 10},
	{text: 'ランダムなポーションを3個獲得', action: 'potions', amount: 3},
];
const thirdReadyBonuses = [
	{text: 'レアカードを1枚選んで獲得', action: 'choose', level: stageLevel.boss},
	{text: 'レアな無色カードを1枚選んで獲得', action: 'choose', colorless: true},
	{text: 'カードを2枚削除', action: 'remove', count: 2},
	{text: 'カードを2枚変化', action: 'change', count: 2},
	{text: 'ランダムなレアAFを1個獲得', action: 'artifact', rarity: artifactRarity.rare},
	{text: 'ゴールド250獲得', action: 'gold', amount: 250},
	{text: '最大HP+20%', action: 'maxHP', percent: 20},
];
const thirdReadyPenalties = [
	{text: '現在HPの30%を失い、', action: 'loseHP', percent: 30},
	{text: '最大HPを10%減らし、', action: 'loseMaxHP', percent: 10},
	{text: 'ゴールドを全て失い、', action: 'loseGold'},
	{text: '呪いを獲得し、', action: 'curse'},
];
const fourthReadyBonus = {
	text: '初期AFを失い,ランダムなボスAFを獲得', action: 'artifact', rarity: artifactRarity.boss,
};
const readyCardTitles = {
	choose: '獲得する',
	remove: '削除する',
	change: '変化させる',
	upgrade: 'アップグレードする',
	changeAndUpgrade: '変化させて強化する',
};

/*******************************************************/
/* getReady：初回の準備画面または保存された選択段階を表示する
/*******************************************************/
function getReady(){
	const ready = getLocalStorage(keyContinueReady);
	$('.rest-area').removeClass('hidden');
	$('.talk-area').removeClass('hidden');
	if(ready?.done){
		getReadyOK();
	} else if(ready?.pending){
		selectReadyCards(ready.pending);
	} else if(ready?.offers){
		chooseBonus(ready.offers);
	} else {
		appendTalkingBtn('準備を整える').one('click', () => chooseBonus());
	}
}

/*******************************************************/
/* chooseBonus：4つの候補と3番目のデメリットを固定して表示する
/*******************************************************/
function chooseBonus(savedOffers){
	const offers = savedOffers ?? [
		shuffleArray(firstReadyBonuses)[0],
		shuffleArray(secondReadyBonuses)[0],
		{...shuffleArray(thirdReadyBonuses)[0], penalty: shuffleArray(thirdReadyPenalties)[0]},
		fourthReadyBonus,
	];
	setLocalStorage(keyContinueReady, {offers});
	setLocalStorage(keyContinueFlag, continueFlag.ready);
	deleteTalkingBtn();
	offers.forEach((offer) => {
		const text = (offer.penalty?.text ?? '') + offer.text;
		appendTalkingBtn(text).one('click', () => {
			deleteTalkingBtn();
			startReadyBonus({...offer});
		});
	});
}

/*******************************************************/
/* startReadyBonus：報酬を抽選し、追加の選択が必要な場合だけ確定を待つ
/*******************************************************/
function startReadyBonus(bonus){
	if(bonus.action === 'choose'){
		bonus.cards = bonus.colorless
			? shuffleArray(Object.values(commonCardList).filter(card => card.rarity === rarity.rare)).slice(0, 3)
			: decideCardReward(bonus.level).amount;
		bonus.count = 1;
	} else if(bonus.action === 'artifact'){
		const pool = bonus.rarity === artifactRarity.boss ? filteringBossArtifact() : filteringNormalArtifact();
		const candidates = pool.filter(item => item.rarity === bonus.rarity);
		bonus.artifact = structuredClone(shuffleArray(candidates)[0]);

		// ボスAFの獲得時選択も初期ボーナスの画面で行い、交換とデッキ変更を一度に確定する。
		if(bonus.artifact.getFunc === 'effectSelectRemove' || bonus.artifact.getFunc === 'effectSelectChangeAndUpgrade'){
			bonus.action = bonus.artifact.getFunc === 'effectSelectRemove' ? 'remove' : 'changeAndUpgrade';
			bonus.count = bonus.artifact.amount.count;
		}
	}
	if(bonus.count){
		setLocalStorage(keyContinueReady, {pending: bonus});
		selectReadyCards(bonus);
		return;
	}
	completeReadyBonus(bonus);
}

/*******************************************************/
/* selectReadyCards：獲得候補または操作可能な所有カードから指定枚数を選ばせる
/*******************************************************/
function selectReadyCards(bonus){
	const cards = bonus.cards ?? myOriginalDeck.filter(card =>
		card.type !== type.curse && (bonus.action !== 'upgrade' || getReadyUpgrade(card))
	);
	const title = (bonus.artifact ? bonus.artifact.name + '　' : '') + readyCardTitles[bonus.action];
	showReadyCardsDom(cards, title, bonus.count, selected => completeReadyBonus(bonus, selected));
}

/*******************************************************/
/* getReadyUpgrade：カードの所属とキーから対応する強化版を取得する
/*******************************************************/
function getReadyUpgrade(card){
	if(card.class === cardClass.gran){
		return granEnhancedCardList[card.key];
	}
	if(card.class === cardClass.djeeta){
		return djeetaEnhancedCardList[card.key];
	}
	if(card.key === 'RitualDagger'){
		const upgraded = deepCopyCard(commonEnhancedCardList.RitualDagger);
		upgraded.amount.attack = card.amount.attack;
		upgraded.amount.ritualId = card.amount.ritualId;
		return upgraded;
	}
	return commonEnhancedCardList[card.key];
}

/*******************************************************/
/* changeReadyDeck：選択したカードの削除・変化・強化をまとめて反映する
/*******************************************************/
function changeReadyDeck(action, selected){
	const replacements = [];
	// 追加時のID振り直しで別のカードを消さないように、先に選択分をすべて抜く。
	for(const card of selected){
		spliceOriginalDeck(findIndexOriginalDeck('id', card.id));
		if(action === 'remove'){
			continue;
		}
		if(action === 'upgrade'){
			replacements.push(getReadyUpgrade(card));
			continue;
		}
		// 変化元と同じ所属の通常報酬カードから、元のカードと初期カードを除いて抽選する。
		const pool = card.class === cardClass.common ? commonCardList :
			(card.class === cardClass.gran ? granCardList : djeetaCardList);
		const candidates = Object.entries(pool).filter(([, item]) =>
			item.rarity !== rarity.starter && item.No !== card.No
		);
		// 祖なる欠片では変化先の定義名を使い、同じ所属の強化版と対応させる。
		const [key, replacement] = shuffleArray(candidates)[0];
		replacements.push(action === 'changeAndUpgrade' ? getReadyUpgrade({...replacement, key}) : replacement);
	}
	myOriginalDeck = renumberCards(myOriginalDeck);
	replacements.forEach(card => pushOriginalDeck(deepCopyCard(card)));
	if(replacements.length){
		insertCardsToOriginalDeckDom(replacements);
	}
}

/*******************************************************/
/* applyReadyPenalty：第3候補のデメリットを報酬獲得前の値で適用する
/*******************************************************/
function applyReadyPenalty(penalty){
	switch(penalty.action){
		case 'loseHP':
			playerStatus.remainHP -= Math.floor(playerStatus.remainHP * penalty.percent / 100);
			break;
		case 'loseMaxHP':
			playerStatus.maxHP -= Math.floor(playerStatus.maxHP * penalty.percent / 100);
			playerStatus.remainHP = Math.min(playerStatus.remainHP, playerStatus.maxHP);
			break;
		case 'loseGold':
			payMoney(playerStatus.money);
			break;
		case 'curse':
			getCurseToOriginalDeck('Wings');
			break;
	}
}

/*******************************************************/
/* completeReadyBonus：選択確定後にデメリットと報酬を一度だけ反映して保存する
/*******************************************************/
function completeReadyBonus(bonus, selected = []){
	if(bonus.penalty){
		applyReadyPenalty(bonus.penalty);
	}
	let reward;
	switch(bonus.action){
		case 'choose':
			reward = selected[0];
			break;
		case 'randomRare':
			reward = decideCardReward(stageLevel.boss).amount[0];
			break;
		case 'randomCommon':
			reward = shuffleArray(Object.values(commonCardList).filter(card => card.rarity === rarity.uncommon))[0];
			break;
		case 'remove':
		case 'change':
		case 'changeAndUpgrade':
		case 'upgrade':
			changeReadyDeck(bonus.action, selected);
			break;
		case 'potions':
			grantPotions(bonus.amount);
			break;
		case 'weaken':
			getArtifact(normalArtifact.deathCard);
			break;
		case 'gold':
			getMoney(bonus.amount);
			break;
		case 'maxHP':
			// 最大HPの増加分だけ現在HPも回復する。
			const increase = Math.floor(playerStatus.maxHP * bonus.percent / 100);
			playerStatus.maxHP += increase;
			recoveryHP(increase);
			break;
	}
	if(reward){
		addCardToOriginalDeck(reward);
		insertCardsToOriginalDeckDom([reward]);
	}
	if(bonus.artifact){
		// 専用の置換効果がある場合はgetArtifactに任せ、それ以外は初期AFだけを外す。
		if(bonus.rarity === artifactRarity.boss && !bonus.artifact.replace){
			myArtifacts = myArtifacts.filter(item => item.rarity !== artifactRarity.starter);
		}
		getArtifact(bonus.artifact, !bonus.count);
	}
	setupOriginalDeckBtnDom();
	updateHPDom();
	updateMoneyDom();
	updateArtifactDom();
	setLocalStorage(keyContinuePlayerStatus, playerStatus);
	setLocalStorage(keyContinueOriginalDeck, myOriginalDeck);
	setLocalStorage(keyContinueArtifact, myArtifacts);
	// 再開時にボーナスを二重に獲得しないよう、選択完了だけを記録する。
	setLocalStorage(keyContinueReady, {done: true});
	getReadyOK();
}

/*******************************************************/
/* getReadyOK：準備完了後に塔へ進むボタンを表示する
/*******************************************************/
function getReadyOK(){
	appendTalkingBtn('塔へ上る').one('click', climbTowerStart);
}
