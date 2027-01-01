// ポーションの定義、所持枠、抽選、使用効果
const potionLimit = 3;
const potionBaseRate = 40;
const potionPrices = {common: [48, 53], uncommon: [71, 79], rare: [95, 105]};
const potionLabels = {common: 'コモン', uncommon: 'アンコモン', rare: 'レア'};
const potionList = {
	blood: {name: 'ハーフエリクシール', rarity: 'common', image: 'images/Potion/Harf.png', effect: '最大HPの{n}%を回復。', amount: 20, owner: 'gran', mode: 'outside'},
	poison: {name: 'ポイズンカクテル', rarity: 'common', image: 'images/Potion/Poison.png', effect: `敵1体に${buffStatus.poison.name}{n}を付与。`, amount: 6, owner: 'djeeta', mode: 'target'},
	block: {name: '硬化薬', rarity: 'common', image: 'images/Potion/Perfume.png', effect: 'ブロックを{n}獲得。', amount: 12},
	dexterity: {name: 'ランナーズハイ', rarity: 'common', image: 'images/Potion/Runner.png', effect: `${buffStatus.dexterity.name}{n}を獲得。`, amount: 2},
	energy: {name: '缶コーヒー', rarity: 'common', image: 'images/Potion/Coffee.png', effect: 'エナジーを{n}獲得。', amount: 2},
	explosion: {name: 'ビリビリぶどうサイダー', rarity: 'common', image: 'images/Potion/Soda.png', effect: '敵全体に{n}ダメージ。', amount: 10},
	fire: {name: 'ファイアカクテル', rarity: 'common', image: 'images/Potion/Flame.png', effect: '敵1体に{n}ダメージ。', amount: 20, mode: 'target'},
	attackUp: {name: 'ハンサム・ゴリラ', rarity: 'common', image: 'images/Potion/Gorilla.png', effect: `${buffStatus.attackUp.name}{n}を獲得。`, amount: 2},
	draw: {name: 'ニーベルングラス', rarity: 'common', image: 'images/Potion/NibelungGlas.png', effect: 'カードを山札から{n}枚引く。', amount: 3},
	weak: {name: 'エレキカクテル', rarity: 'common', image: 'images/Potion/Electric.png', effect: `敵1体に${buffStatus.weak.name}を{n}ターン付与。`, amount: 3, mode: 'target'},
	defenseDown: {name: 'フロストカクテル', rarity: 'common', image: 'images/Potion/Frost.png', effect: `敵1体に${buffStatus.defenseDown.name}を{n}ターン付与。`, amount: 3, mode: 'target'},
	attack: {name: 'アタックポーション', rarity: 'common', image: 'images/Potion/Attack.png', effect: 'アタック3種から選んだカードを{n}枚手札に加える。このターンはコスト0。', amount: 1, mode: 'discover'},
	skill: {name: 'スキルポーション', rarity: 'common', image: 'images/Potion/Skill.png', effect: 'スキル3種から選んだカードを{n}枚手札に加える。このターンはコスト0。', amount: 1, mode: 'discover'},
	power: {name: 'パワーポーション', rarity: 'common', image: 'images/Potion/Power.png', effect: 'パワー3種から選んだカードを{n}枚手札に加える。このターンはコスト0。', amount: 1, mode: 'discover'},
	colorless: {name: '無色のポーション', rarity: 'common', image: 'images/Potion/Colorless.png', effect: '無色カード3種から選んだカードを{n}枚手札に加える。このターンはコスト0。', amount: 1, mode: 'discover'},
	steroid: {name: 'モラールショット', rarity: 'common', image: 'images/Potion/MoraleShot.png', effect: `${buffStatus.attackUp.name}{n}を獲得。ターン終了時に同量を失う。`, amount: 5},
	speed: {name: 'アポクリファ', rarity: 'common', image: 'images/Potion/Apocrypha.png', effect: `${buffStatus.dexterity.name}{n}を獲得。ターン終了時に同量を失う。`, amount: 5},
	forge: {name: 'オーシャンクレイン', rarity: 'common', image: 'images/Potion/OceanKlein.png', effect: '戦闘終了まで、手札のカードを全てアップグレードする。'},
	elixir: {name: 'バーストソウル', rarity: 'uncommon', image: 'images/Potion/BurstSoul.png', effect: '手札から好きな枚数を選んで廃棄する。', owner: 'gran', mode: 'select'},
	knife: {name: 'ガーリッシュドルチェ', rarity: 'uncommon', image: 'images/Potion/GirlishDolce.png', effect: '強化されたナイフを{n}枚手札に加える。', amount: 3, owner: 'djeeta'},
	regen: {name: '清らかな水', rarity: 'uncommon', image: 'images/Potion/Water.png', effect: `${buffStatus.regen.name}{n}を獲得。`, amount: 5},
	mount: {name: 'プライマル・レガシー', rarity: 'uncommon', image: 'images/Potion/Legacy.png', effect: `${buffStatus.mount.name}{n}を獲得。`, amount: 1},
	counter: {name: 'ドン・パリミニオン', rarity: 'uncommon', image: 'images/Potion/Paripignon.png', effect: `${buffStatus.counter.name}{n}を獲得。`, amount: 3},
	gamble: {name: 'リフレイン', rarity: 'uncommon', image: 'images/Potion/Refrain.png', effect: '選んだ手札を捨て、その枚数だけ引く。', mode: 'select'},
	armor: {name: 'アドレナル', rarity: 'uncommon', image: 'images/Potion/Adrenal.png', effect: `${buffStatus.armor.name}{n}を獲得。`, amount: 4},
	duplicate: {name: '識者の秘薬', rarity: 'uncommon', image: 'images/Potion/SecretMedicine.png', effect: `${buffStatus.duplicate.name}{n}を獲得。`, amount: 1},
	chaos: {name: 'オーバーパワー', rarity: 'uncommon', image: 'images/Potion/OverPower.png', effect: '山札の上から{n}枚を自動でプレイする。', amount: 3},
	memory: {name: '水還の儀酒', rarity: 'uncommon', image: 'images/Potion/ReturningWater.png', effect: '捨て札から{n}枚まで手札に戻す。このターンはコスト0。', amount: 1, mode: 'select'},
	barrier: {name: 'ミルク', rarity: 'rare', image: 'images/Potion/Milk.png', effect: `${buffStatus.barrier.name}{n}を獲得。`, amount: 6, owner: 'gran'},
	ghost: {name: 'ゾンピタン', rarity: 'rare', image: 'images/Potion/Zompitan.png', effect: `${buffStatus.damageCut.name}{n}を獲得。`, buffType: 'damageCut', amount: 1, owner: 'djeeta'},
	ritual: {name: '仁義の盃', rarity: 'rare', image: 'images/Potion/Sacred.png', effect: `${buffStatus.rage.name}{n}を獲得。`, buffType: 'rage', amount: 1},
	fruit: {name: '厳峰の清水', rarity: 'rare', image: 'images/Potion/Shimizu.png', effect: '最大HPと現在HPを{n}増やす。', amount: 5, mode: 'outside'},
	oil: {name: '虚ろなる魄', rarity: 'rare', image: 'images/Potion/HollowSoul.png', effect: '{n}枚引き、手札のコストを0～3に再抽選する。', amount: 5},
	fairy: {name: 'エリクシール', rarity: 'rare', image: 'images/Potion/Elixir.png', effect: 'HPが0になると自動で消費し、最大HPの{n}%で復活。', amount: 30, mode: 'auto'},
	smoke: {name: '白煙弾', rarity: 'rare', image: 'images/Potion/Smoke.png', effect: 'ボス以外の戦闘から逃げる。戦闘報酬は得られない。'},
	brew: {name: 'ヘルメスの実験器具', rarity: 'rare', image: 'images/Potion/Helmuth.png', effect: 'すべての空きポーションスロットをランダムなポーションで満たす。', mode: 'outside'},
};
let potionSlots = [];
let potionRate = potionBaseRate;
let potionChoices = {};
let potionOffers = [];
let potionBattleReady = false;

/*******************************************************/
/* effectPotionBelt：ベルトの獲得時は既存の所持品を維持して2枠増やす
/*******************************************************/
function effectPotionBelt(){
	while(potionSlots.length < potionLimit + 2){
		potionSlots.push(null);
	}
	savePotions();
}

/*******************************************************/
/* setupPotions：所持品と抽選率を復元し、選択途中の調合があれば再表示する
/*******************************************************/
function setupPotions(){
	const saved = getLocalStorage(keyContinuePotions);
	potionSlots = saved?.slots ?? Array(potionLimit).fill(null);
	potionRate = saved?.rate ?? potionBaseRate;
	potionChoices = saved?.choices ?? {};
	potionOffers = saved?.offers ?? [];
	$('.potion-dialog').on('cancel', event => {
		if(potionOffers.length){
			event.preventDefault();
			showPotionOffersDom();
		}
	});
	updatePotionDom();
	if(potionOffers.length && !isDefeated){
		showPotionOffersDom();
	}
}

/*******************************************************/
/* savePotions：所持枠とドロップ率、調合の候補をまとめて保存する
/*******************************************************/
function savePotions(){
	setLocalStorage(keyContinuePotions, {slots: potionSlots, rate: potionRate, offers: potionOffers, choices: potionChoices});
	updatePotionDom();
}

/*******************************************************/
/* decidePotion：レアリティ決定後、使用キャラクターが入手可能な種類から均等に選ぶ
/*******************************************************/
function decidePotion(inBattle = false){
	const roll = Math.random();
	const grade = roll < 0.65 ? 'common' : roll < 0.9 ? 'uncommon' : 'rare';
	const character = getLocalStorage(keySelectChara);
	const keys = Object.keys(potionList).filter(key => {
		const item = potionList[key];
		return item.rarity === grade && (!item.owner || selectCharacter[item.owner].name === character) &&
			!(inBattle && key === 'fruit');
	});
	return keys[Math.floor(Math.random() * keys.length)];
}

/*******************************************************/
/* decidePotionReward：戦闘報酬の初回生成時だけ抽選する。取得やスキップでは確率を変えない
/*******************************************************/
function decidePotionReward(){
	if(ownedArtifact('energyNoPotion')){
		return;
	}
	const drop = ownedArtifact('potionDrop') || Math.random() * 100 < potionRate;
	potionRate = Math.max(0, Math.min(100, potionRate + (drop ? -10 : 10)));
	if(drop){
		rewards.push({type: rewardType.potion, getFlag: true, amount: decidePotion()});
	}
	savePotions();
}

/*******************************************************/
/* createPotionStock：ショップ用の商品と割引前の価格を確定する
/*******************************************************/
function createPotionStock(){
	const key = decidePotion();
	const [min, max] = potionPrices[potionList[key].rarity];
	return {key, stock: true, originPrice: min + Math.floor(Math.random() * (max - min + 1))};
}

/*******************************************************/
/* takePotion：空き枠への追加に成功したときだけ購入や報酬の受領を確定する
/*******************************************************/
function takePotion(key, slot = potionSlots.indexOf(null)){
	if(ownedArtifact('energyNoPotion') || slot < 0){
		return false;
	}
	delete potionChoices[slot];
	potionSlots[slot] = key;
	savePotions();
	return true;
}

/*******************************************************/
/* grantPotions：初期ボーナスやアーティファクトで入手する。枠が不足するときは残すものを選択する
/*******************************************************/
function grantPotions(count){
	if(ownedArtifact('energyNoPotion')){
		return;
	}
	const items = Array.from({length: count}, () => decidePotion());
	if(potionSlots.filter(key => !key).length >= count){
		items.forEach(key => takePotion(key));
	} else {
		potionOffers.push(...items);
		savePotions();
		showPotionOffersDom();
	}
}

/*******************************************************/
/* effectMixPotions：ヘルメスの実験器具による5本の調合を開始する
/*******************************************************/
function effectMixPotions(){
	grantPotions(5);
}

/*******************************************************/
/* getPotionAmount：紺碧の怪水は数値だけを倍にし、使用時効果を二重に発動させない
/*******************************************************/
function getPotionAmount(key){
	return (potionList[key].amount ?? 0) * (ownedArtifact('twicePotion') ? 2 : 1);
}

/*******************************************************/
/* reviveWithPotion：敵の攻撃演出ではコピー上の本数だけを減らし、実際の消費は本計算で一度だけ行う
/*******************************************************/
function reviveWithPotion(player){
	const actual = player === playerStatus;
	const slot = potionSlots.indexOf('fairy');
	if(actual ? slot < 0 : !player.fairyCount){
		return false;
	}
	if(actual){
		potionSlots[slot] = null;
		savePotions();
	} else {
		player.fairyCount--;
	}
	player.remainHP = Math.max(1, Math.floor(player.maxHP * getPotionAmount('fairy') / 100));
	if(ownedArtifact('potionRecovery')){
		player.remainHP = Math.min(player.maxHP, player.remainHP + 5);
	}
	return true;
}

/*******************************************************/
/* canUsePotion：敵の行動中、カード選択中、勝敗確定後は戦闘用ポーションを使わせない
/*******************************************************/
function canUsePotion(key){
	const mode = potionList[key].mode;
	const state = getLocalStorage(keyContinueFlag);
	if(isDefeated || state === continueFlag.clear || mode === 'auto' || (key === 'brew' && ownedArtifact('energyNoPotion'))){
		return false;
	}
	if(state !== continueFlag.inGame || allDefeatedFlag){
		return mode === 'outside';
	}
	if(!potionBattleReady || currentPhase !== phase.action || drawCardQueue.length || stackCards.length || playArea.length || $('.end-btn').prop('disabled')){
		return false;
	}
	if(mode === 'target' && !currentEnemies.some(enemy => enemy.currentStatus.remainHP > 0)){
		return false;
	}
	if(key === 'smoke' && (currentLevel === stageLevel.boss || isSurrounded())){
		return false;
	}
	if(key === 'memory'){
		return myTrash.length > 0 && myHand.length < maxHandCardNum;
	}
	if(mode === 'select' || key === 'forge'){
		return myHand.length > 0;
	}
	return mode !== 'discover' || myHand.length < maxHandCardNum;
}

/*******************************************************/
/* usePotion：使用確定時に所持品とフェイズを再確認し、カードをプレイせずに効果を適用する
/*******************************************************/
function usePotion(slot, key, choice){
	if(potionSlots[slot] !== key || !canUsePotion(key)){
		return;
	}
	const item = potionList[key];
	if(item.mode === 'target' && (!currentEnemies.includes(choice) || choice.currentStatus.remainHP <= 0)){
		return;
	}
	const battle = getLocalStorage(keyContinueFlag) === continueFlag.inGame && !allDefeatedFlag;
	if(item.mode === 'target'){
		faceSpireEnemy(choice);
	}
	potionSlots[slot] = null;
	delete potionChoices[slot];
	const amount = getPotionAmount(key);
	if(ownedArtifact('potionRecovery')){
		recoveryHP(5);
	}
	if(key === 'fruit'){
		playerStatus.maxHP += amount;
		recoveryHP(amount);
	} else if(key === 'blood'){
		const heal = Math.floor(playerStatus.maxHP * amount / 100);
		if(battle){
			battleRecoveryHP(heal);
		} else {
			recoveryHP(heal);
		}
	} else if(key === 'brew'){
		potionSlots.forEach((value, i) => {
			if(!value){
				takePotion(decidePotion(battle), i);
			}
		});
	} else if(key === 'smoke'){
		savePotions();
		endBattle();
		return;
	} else {
		applyBattlePotion(key, amount, choice);
	}
	savePotions();
	updateHPDom();
	setLocalStorage(keyContinuePlayerStatus, playerStatus);
	if(battle){
		// 捨て札や廃棄で発動したカード効果を既存のキューで解決し、撃破判定と保存も共通化する。
		if(!stackCards.length){
			pushStackCards({func: 'finishPotionAction', amount: {}});
		}
		endAction();
	}
}

/*******************************************************/
/* finishPotionAction：ポーション由来の効果を最後まで解決する
/*******************************************************/
function finishPotionAction(){
	return endAction();
}

/*******************************************************/
/* addPotionCard：ポーションで追加するカードは必ず複製し、所有デッキとマスターのコストを維持する
/*******************************************************/
function addPotionCard(card, free){
	const clone = deepCopyCard(card);
	if(free && Number.isInteger(clone.amount.cost)){
		clone.amount.potionFree = true;
	}
	if(myHand.length < maxHandCardNum){
		pushHand(clone);
	} else {
		delete clone.amount.potionFree;
		pushTrash(clone);
	}
}

/*******************************************************/
/* movePotionCards：選択したカードを後ろから移動して元の添字を維持する
/*******************************************************/
function movePotionCards(key, indexes){
	const sorted = [...indexes].sort((a, b) => b - a);
	for(const index of sorted){
		if(key === 'memory'){
			addPotionCard(spliceTrash(index), true);
		} else if(key === 'elixir'){
			discardCardProcess(spliceHand(index));
		} else {
			trashCardProcess(spliceHand(index));
		}
	}
	if(key === 'gamble'){
		drawCardFromDeck(sorted.length);
	}
}

/*******************************************************/
/* playChaosPotion：蒸留した混沌の各カードを順番に処理し、対象選択が必要なら残りをキューに残す
/*******************************************************/
function playChaosPotion(amount){
	if(isTimeWarpPending() || !currentEnemies.some(enemy => enemy.currentStatus.remainHP > 0)){
		return endAction();
	}
	if(!myDeck.length){
		reconfigureDeck();
	}
	const card = shiftDeck();
	if(!card){
		return endAction();
	}
	const living = currentEnemies.filter(enemy => enemy.currentStatus.remainHP > 0);
	currentTarget = living[Math.floor(Math.random() * living.length)];
	const condition = globalThis[card.amount.conditions];
	if((condition && !condition()) || (card.type === type.attack && playerStatus.statuses.some(s => s.id === buffStatus.attackSealed.id))){
		pushTrash(card);
	} else {
		playEffectCard(card, false);
	}
	if(amount.remaining > 1){
		pushStackCards({func: 'playChaosPotion', amount: {remaining: amount.remaining - 1}});
	}
	return endAction();
}

/*******************************************************/
/* applyBattlePotion：戦闘効果は既存の対象判定、ブロック、弱体無効、カード移動を利用する
/*******************************************************/
function applyBattlePotion(key, amount, choice){
	switch(key){
		case 'block':
			actionBlockSimple(amount);
			break;
		case 'energy':
			playerStatus.remainEnergy += amount;
			break;
		case 'explosion':
			actionAllAttackSimple(amount, false);
			break;
		case 'fire':
			calcAttackDamageToTarget(amount, choice, false);
			break;
		case 'weak':
		case 'defenseDown':
		case 'poison':
			actionStatusDebufToTarget(buffStatus[key], amount, choice);
			break;
		case 'draw':
		case 'oil':
			drawCardFromDeck(amount);
			if(key === 'oil'){
				myHand.forEach(card => applyConfusionCost(card, true));
			}
			break;
		case 'steroid':
		case 'speed':
			actionStatusBuf(key === 'steroid' ? buffStatus.attackUp : buffStatus.dexterity, amount);
			actionStatusBuf(key === 'steroid' ? buffStatus.invalidAttackUp : buffStatus.invalidDexterity, amount);
			break;
		case 'attack':
		case 'skill':
		case 'power':
		case 'colorless':
		case 'knife':
			for(let i = 0; i < amount; i++){
				addPotionCard(key === 'knife' ? commonEnhancedCardList.Knife : choice, key !== 'knife');
			}
			break;
		case 'forge':
			myHand.forEach((card, i) => {
				const upgraded = getReadyUpgrade(card);
				if(upgraded && upgraded.No !== card.No){
					myHand[i] = createZoneCard(deepCopyCard(upgraded), card.id);
					for(const field of ['tmpCost', 'untilPlayCost', 'changedCost', 'potionFree']){
						if(field in card.amount){
							myHand[i].amount[field] = card.amount[field];
						}
					}
				}
			});
			break;
		case 'elixir':
		case 'gamble':
		case 'memory':
			movePotionCards(key, choice);
			break;
		case 'chaos':
			pushStackCards({func: 'playChaosPotion', amount: {remaining: amount}});
			break;
		// 所持品のキーを維持し、付与先の指定がある場合はカードと同じバフに加算する。
		case 'dexterity':
		case 'attackUp':
		case 'regen':
		case 'mount':
		case 'counter':
		case 'armor':
		case 'duplicate':
		case 'barrier':
		case 'ghost':
		case 'ritual':
			actionStatusBuf(buffStatus[potionList[key].buffType ?? key], amount);
			break;
	}
}
