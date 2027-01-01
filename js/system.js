// 共通のデータ操作、カードの移動とセーブ処理

/***********************************************************************************/
/* システム関数
/***********************************************************************************/
/*******************************************************/
/* probability：ランダムでtrueとfalseを割り振る
/*******************************************************/
function probability(threshold){
	return Math.random() * 100 < threshold;
}

/*******************************************************/
/* getMoney：金貨を得る
/*******************************************************/
function getMoney(money){
	let ret = false;
	const energyNoGold = ownedArtifact('energyNoGold');
	if(!energyNoGold){
		if(money > 0 && ownedArtifact('roomBlood')){
			recoveryHP(5);
			updateHPDom();
		}
		playerStatus.money += money;
		ret = true;
	}
	return ret;
}

/*******************************************************/
/* payMoney：金貨を払う
/*******************************************************/
function payMoney(money){
	if(playerStatus.money > money){
		playerStatus.money -= money;
	} else {
		playerStatus.money = 0;
	}
}

/*******************************************************/
/* recoveryHP：HPを回復する
/*******************************************************/
function recoveryHP(recovery){
	if(isDefeated || ownedArtifact('roomBloom')){
		return;
	}
	if(playerStatus.remainHP + recovery > playerStatus.maxHP){
		playerStatus.remainHP = playerStatus.maxHP;
	} else {
		playerStatus.remainHP += recovery;
	}
}

/*******************************************************/
/* damageHP：HPが減少する
/*******************************************************/
function damageHP(damage, playerInfo = playerStatus, deferDefeat = false){
	if(isDefeated && playerInfo === playerStatus){
		return 0;
	}
	console.log(`Damage: ${damage}`);
	// ダメージカットは自傷や火傷によるHP喪失も軽減する。
	let totalDamage = playerInfo.statuses.some(status => status.id === buffStatus.damageCut.id) ? Math.min(1, damage) : damage;

	const hpMitigation = ownedArtifact('HPMitigation');
	if(hpMitigation){
		totalDamage--;
	}

	// 敵の行動は結果計算と演出で2回通る。演出用のコピーでは所持品を消費しない。
	const isActualPlayer = playerInfo === playerStatus;
	if(playerInfo.remainHP > totalDamage){
		playerInfo.remainHP -= totalDamage;
	} else {
		const reraise = ownedArtifact('Reraise');
		const canRevive = isActualPlayer ? reraise?.amount.Count > 0 : playerInfo.canRevive;
		// 自動復活ポーションを先に消費し、同じ致死ダメージで復活AFまで失わないようにする。
		if(!ownedArtifact('roomBloom') && reviveWithPotion(playerInfo)){
			if(isActualPlayer){
				setLocalStorage(keyContinuePlayerStatus, playerStatus);
			}
			return totalDamage;
		}
		if(canRevive && !ownedArtifact('roomBloom')){
			playerInfo.remainHP = Math.max(1, Math.floor(playerInfo.maxHP / 2));
			if(isActualPlayer){
				reraise.amount.Count--;
				setLocalStorage(keyContinueArtifact, myArtifacts);
			} else {
				playerInfo.canRevive = false;
			}
		} else {
			playerInfo.remainHP = 0;
			if(isActualPlayer){
				finishDefeat(deferDefeat);
			}
		}
	}

	playerInfo.statuses = playerInfo.statuses.filter((status) => {
		return status.amount !== 0;
	});
	if(isActualPlayer && !isDefeated){
		setLocalStorage(keyContinuePlayerStatus, playerStatus);
	}
	return totalDamage;
}

/*******************************************************/
/* deepCopyCard：カード単体をディープコピーする
/*******************************************************/
function deepCopyCard(cardOjt){
	const cloneOjt = {};
	if('id' in cardOjt){
		cloneOjt.id = cardOjt.id;
	}
	cloneOjt.No = cardOjt.No;
	if('key' in cardOjt){
		cloneOjt.key = cardOjt.key;
	}
	cloneOjt.name = cardOjt.name;
	cloneOjt.class = cardOjt.class;
	cloneOjt.rarity = cardOjt.rarity;
	cloneOjt.type = cardOjt.type;
	cloneOjt.func = cardOjt.func;
	cloneOjt.image = cardOjt.image;
	cloneOjt.effect = cardOjt.effect;
	cloneOjt.amount = {...cardOjt.amount};
	return cloneOjt;
}

/*******************************************************/
/* deepCopyCardList：カード配列をディープコピーする
/*******************************************************/
function deepCopyCardList(arrayCard){
	const cloneArray = [];
	arrayCard.forEach((cardOjt) => {
		const cloneOjt = {};
		if('id' in cardOjt){
			cloneOjt.id = cardOjt.id;
		}
		cloneOjt.No = cardOjt.No;
		if('key' in cardOjt){
			cloneOjt.key = cardOjt.key;
		}
		cloneOjt.name = cardOjt.name;
		cloneOjt.class = cardOjt.class;
		cloneOjt.rarity = cardOjt.rarity;
		cloneOjt.type = cardOjt.type;
		cloneOjt.func = cardOjt.func;
		cloneOjt.image = cardOjt.image;
		cloneOjt.effect = cardOjt.effect;
		cloneOjt.amount = {...cardOjt.amount};
		cloneArray.push(cloneOjt);
	});
	return cloneArray;
}

/*******************************************************/
/* deepCopyPlayerStatus：演出用にプレイヤーの状態を複製する
/*******************************************************/
function deepCopyPlayerStatus(player){
	const cloneOjt = {};
	cloneOjt.remainHP = player.remainHP;
	cloneOjt.maxHP = player.maxHP;
	cloneOjt.money = player.money;
	cloneOjt.remainEnergy = player.remainEnergy;
	cloneOjt.maxEnergy = player.maxEnergy;
	cloneOjt.block = player.block;
	cloneOjt.statuses = [];
	player.statuses.forEach((status) => {
		const cloneStatus = {};
		cloneStatus.id = status.id;
		cloneStatus.name = status.name;
		cloneStatus.amount = status.amount;
		cloneStatus.effect = status.effect;
		cloneStatus.image = status.image;
		cloneOjt.statuses.push(cloneStatus);
	});
	cloneOjt.Count = {...player.Count};

	return cloneOjt;
}

/*******************************************************/
/* deepCopyEnemies：エネミー配列をディープコピーする
/*******************************************************/
function deepCopyEnemies(arrayEnemies){
	const cloneArray = [];
	arrayEnemies.forEach((enemyOjt) => {
		const cloneOjt = {};
		cloneOjt.name = enemyOjt.name;
		cloneOjt.size = enemyOjt.size;
		cloneOjt.isBoss = enemyOjt.isBoss;
		cloneOjt.image = enemyOjt.image;
		cloneOjt.minHP = enemyOjt.minHP;
		cloneOjt.maxHP = enemyOjt.maxHP;
		cloneOjt.actionAlgorithm = enemyOjt.actionAlgorithm;
		cloneOjt.actionFirst = enemyOjt.actionFirst;
		const cloneCurrentStatus = {};
		cloneCurrentStatus.remainHP = enemyOjt.currentStatus.remainHP;
		cloneCurrentStatus.maxHP = enemyOjt.currentStatus.maxHP;
		cloneCurrentStatus.block = enemyOjt.currentStatus.block;
		cloneCurrentStatus.status = [];
		enemyOjt.currentStatus.status.forEach((status) => {
			const cloneStatus = {};
			cloneStatus.id = status.id;
			cloneStatus.type = status.type;
			cloneStatus.name = status.name;
			cloneStatus.amount = status.amount;
			cloneStatus.effect = status.effect;
			cloneStatus.image = status.image;
			cloneCurrentStatus.status.push(cloneStatus);
		});
		cloneCurrentStatus.nextAction = {...enemyOjt.currentStatus.nextAction};
		cloneCurrentStatus.actionCount = {...enemyOjt.currentStatus.actionCount};
		cloneCurrentStatus.divId = enemyOjt.currentStatus.divId;
		cloneOjt.currentStatus = cloneCurrentStatus;
		cloneArray.push(cloneOjt);
	});
	return cloneArray;
}

/*******************************************************/
/* pushOriginalDeck：所有デッキの末尾にカードを追加する
/*******************************************************/
function pushOriginalDeck(card){
	myOriginalDeck = renumberCards(myOriginalDeck);
	// デッキから手札へカードを引く
	myOriginalDeck.push(createZoneCard(card, myOriginalDeck.length + 1));
}

/*******************************************************/
/* shiftOriginalDeck：所有デッキの先頭からカードを取り出す
/*******************************************************/
function shiftOriginalDeck(){
	return myOriginalDeck.shift();
}

/*******************************************************/
/* canRemoveDeckCard：福音の黒翼は所有デッキからの削除対象に含めない
/*******************************************************/
function canRemoveDeckCard(card){
	return !!card && card.No !== curseCardList.Wings.No && card.No !== curseCardList.Necro.No;
}

/*******************************************************/
/* removeSelectedDeckCards：選択した全カードが削除可能な場合のみ所有デッキから取り除く
/*******************************************************/
function removeSelectedDeckCards(count){
	if(tmpArea.length !== count){
		return false;
	}
	// 保存済みの選択や重複を確認し、複数枚の一部だけが削除されるのを防ぐ。
	const indexes = tmpArea.map(card => findIndexOriginalDeck('id', card.id));
	if(new Set(indexes).size !== count || indexes.some(index => !canRemoveDeckCard(myOriginalDeck[index]))){
		return false;
	}
	// 後ろから削除して未処理のカードの位置を保つ。
	indexes.sort((a, b) => b - a).forEach(index => spliceOriginalDeck(index));
	deleteAllTemporaryArea();
	setLocalStorage(keyContinueTemporary, tmpArea);
	return true;
}

/*******************************************************/
/* spliceOriginalDeck：所有デッキの指定位置からカードを取り出す
/*******************************************************/
function spliceOriginalDeck(index){
	const removed = myOriginalDeck.splice(index, 1)[0];
	// 寄生は所有デッキからの削除・変化でのみ発動し、戦闘中の廃棄では発動しない。
	if(removed?.amount.removeMaxHP){
		playerStatus.maxHP = Math.max(1, playerStatus.maxHP - removed.amount.removeMaxHP);
		playerStatus.remainHP = Math.min(playerStatus.remainHP, playerStatus.maxHP);
		setLocalStorage(keyContinuePlayerStatus, playerStatus);
		updateHPDom();
	}
	return removed;
}

/*******************************************************/
/* findIndexOriginalDeck：所有デッキから条件に合うカードの位置を検索する
/*******************************************************/
function findIndexOriginalDeck(id, key){
	return myOriginalDeck.findIndex((card) => card[id] === key);
}

/*******************************************************/
/* deleteAllOriginalDeck：所有デッキのカードをすべて取り出す
/*******************************************************/
function deleteAllOriginalDeck(){
	return myOriginalDeck.splice(0, myOriginalDeck.length);
}

/*******************************************************/
/* pushDeck：デッキキューの末尾にカードを追加する
/*******************************************************/
function pushDeck(card){
	myDeck = renumberCards(myDeck);
	myDeck.push(createZoneCard(card, myDeck.length + 1));

}

/*******************************************************/
/* unshiftDeck：デッキキューの先頭にデータを追加する
/*******************************************************/
function unshiftDeck(card){
	myDeck.unshift(createZoneCard(card, myDeck.length + 1));
	myDeck = renumberCards(myDeck);
}

/*******************************************************/
/* shiftDeck：デッキキューの先頭からデータを取り出す
/*******************************************************/
function shiftDeck(){
	return myDeck.shift();
}

/*******************************************************/
/* findIndexDeck：デッキキューから検索する
/*******************************************************/
function findIndexDeck(id, key){
	return myDeck.findIndex((card) => card[id] === key);
}

/*******************************************************/
/* spliceDeck：デッキキューのIndex番目のデータを取り出す
/*******************************************************/
function spliceDeck(index){
	return myDeck.splice(index, 1)[0];
}

/*******************************************************/
/* deleteAllDeck：デッキキューをすべて削除する
/*******************************************************/
function deleteAllDeck(){
	return myDeck.splice(0, myDeck.length);
}

/*******************************************************/
/* pushHand：手札キューの末尾にカードを追加する
/*******************************************************/
function pushHand(card){
	console.log(card);
	// IDを採番しなおす
	myHand = renumberCards(myHand);
	// デッキから手札へカードを引く
	myHand.push(createZoneCard(card, myHand.length + 1));
}

/*******************************************************/
/* spliceHand：手札キューのIndex番目のデータを取り出す
/*******************************************************/
function spliceHand(index){
	return myHand.splice(index, 1)[0];
}

/*******************************************************/
/* findIndexHand：手札キューから検索する
/*******************************************************/
function findIndexHand(id, key){
	return myHand.findIndex((card) => card[id] == key);
}

/*******************************************************/
/* deleteAllHand：手札キューをすべて削除する
/*******************************************************/
function deleteAllHand(){
	return myHand.splice(0, myHand.length);
}

/*******************************************************/
/* pushTrash：捨て札キューの末尾にカードを追加する
/*******************************************************/
function pushTrash(card){
	myTrash = renumberCards(myTrash);
	myTrash.push(createZoneCard(card, myTrash.length + 1));
}

/*******************************************************/
/* spliceTrash：捨て札キューのIndex番目のデータを取り出す
/*******************************************************/
function spliceTrash(index){
	return myTrash.splice(index, 1)[0];
}

/*******************************************************/
/* findIndexTrash：捨て札キューから検索する
/*******************************************************/
function findIndexTrash(id, key){
	return myTrash.findIndex((card) => card[id] == key);
}

/*******************************************************/
/* deleteAllTrash：捨て札キューをすべて削除する
/*******************************************************/
function deleteAllTrash(){
	return myTrash.splice(0, myTrash.length);
}

/*******************************************************/
/* pushPlayArea：プレイエリアキューの末尾にカードを追加する
/*******************************************************/
function pushPlayArea(card){
	if('id' in card){
		playArea.push({
			No: card.No,
			key: card.key,
			name: card.name,
			class: card.class,
			rarity: card.rarity,
			type: card.type,
			func: card.func,
			image: card.image,
			effect: card.effect,
			amount: card.amount
		});
	} else {
		playArea.push(card);
	}
}

/*******************************************************/
/* deleteAllPlayArea：プレイエリアキューをすべて削除する
/*******************************************************/
function deleteAllPlayArea(){
	return playArea.splice(0, playArea.length);
}

/*******************************************************/
/* pushDiscard：廃棄キューの末尾にカードを追加する
/*******************************************************/
function pushDiscard(card){
	if(card.No === curseCardList.Necro.No){
		pushHand(card);
		return;
	}
	discard = renumberCards(discard);
	discard.push(createZoneCard(card, discard.length + 1));
}

/*******************************************************/
/* findIndexDiscard：廃棄札キューから検索する
/*******************************************************/
function findIndexDiscard(id, key){
	return discard.findIndex((card) => card[id] == key);
}

/*******************************************************/
/* spliceDiscard：廃棄札キューのIndex番目のデータを取り出す
/*******************************************************/
function spliceDiscard(index){
	return discard.splice(index, 1)[0];
}

/*******************************************************/
/* deleteAllDiscard：廃棄キューをすべて削除する
/*******************************************************/
function deleteAllDiscard(){
	return discard.splice(0, discard.length);
}

/*******************************************************/
/* pushTemporaryArea：一時用キューの末尾にカードを追加する
/*******************************************************/
function pushTemporaryArea(item){
	tmpArea.push(item);
}

/*******************************************************/
/* shiftTemporaryArea：一時用キューの先頭からデータを取り出す
/*******************************************************/
function shiftTemporaryArea(){
	return tmpArea.shift();
}

/*******************************************************/
/* spliceTemporaryArea：一時用キューのIndex番目のデータを取り出す
/*******************************************************/
function spliceTemporaryArea(index){
	return tmpArea.splice(index, 1)[0];
}

/*******************************************************/
/* findIndexTemporaryArea：一時用キューから検索する
/*******************************************************/
function findIndexTemporaryArea(id, key){
	return tmpArea.findIndex((card) => card[id] == key);
}

/*******************************************************/
/* deleteAllTemporaryArea：一時用キューをすべて削除する
/*******************************************************/
function deleteAllTemporaryArea(){
	return tmpArea.splice(0, tmpArea.length);
}

/*******************************************************/
/* pushStackCards：カード効果実行キューの末尾にカードを追加する
/*******************************************************/
function pushStackCards(func){
	stackCards.push(func);
}

/*******************************************************/
/* shiftStackCards：カード効果実行キューの先頭からデータを取り出す
/*******************************************************/
function shiftStackCards(){
	return stackCards.shift();
}

/*******************************************************/
/* deleteAllStackCards：カード効果実行キューをすべて削除する
/*******************************************************/
function deleteAllStackCards(){
	return stackCards.splice(0, stackCards.length);
}

/*******************************************************/
/* shuffleArray：配列のシャッフル
/*******************************************************/
function shuffleArray(array){
	const shuffled = [...array]; // 元の配列を破壊しないようにコピー
	for(let i = shuffled.length - 1; i > 0; i--){
		// 0 から i までのランダムなインデックスを生成
		const j = Math.floor(Math.random() * (i + 1));
		// 要素を交換
		[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
	}
	return shuffled;
}

/*******************************************************/
/* getLocalStorage：指定キーの保存データを読み込んで復元する
/*******************************************************/
function getLocalStorage(key){
	const item = localStorage.getItem(key);
	return item ? JSON.parse(item) : null;
}

/*******************************************************/
/* setLocalStorage：値をJSONに変換して保存する
/*******************************************************/
function setLocalStorage(key, value){
	// 敗北後は、演出完了時のコールバックで戦闘中の状態に戻さない。
	if(!isDefeated){
		localStorage.setItem(key, JSON.stringify(value));
	}
}

/*******************************************************/
/* removeLocalStorage：指定キーの保存データを削除する
/*******************************************************/
function removeLocalStorage(key){
	localStorage.removeItem(key);
}

/*******************************************************/
/* sleep：スリープ関数
/*******************************************************/
function sleep(ms){
	return new Promise(resolve => setTimeout(resolve, ms));
}

/*******************************************************/
/* createZoneCard：移動先のIDとカード情報を持つオブジェクトを作成する
/*******************************************************/
function createZoneCard(card, id){
	// 領域間の移動では戦闘中に変化したコストなどを引き継ぐため、従来どおりamountを共有する。
	return {
		id: id,
		No: card.No,
		key: card.key,
		name: card.name,
		class: card.class,
		rarity: card.rarity,
		type: card.type,
		func: card.func,
		image: card.image,
		effect: card.effect,
		amount: card.amount
	};
}

/*******************************************************/
/* renumberCards：カードの並び順に従って1からIDを振り直す
/*******************************************************/
function renumberCards(cards){
	return cards.map((card, index) => ({...card, id: index + 1}));
}
