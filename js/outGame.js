// ゲーム開始、マップ生成とステージ遷移

/*******************************************************/
/* startGame：ゲームスタート
/*******************************************************/
function startGame(){
	// ブラウザの履歴から戦闘画面が復元された場合も、保存済みの終了状態を優先する。
	window.addEventListener('pageshow', (event) => {
		const savedState = getLocalStorage(keyContinueFlag);
		if(event.persisted && (savedState === continueFlag.clear || (savedState === continueFlag.defeat && !isDefeated))){
			window.location.reload();
		}
	});
	const continued = getLocalStorage(keyContinueFlag);
	// セットアップ
	setupCharaStatus();
	setupDeck();
	setupArtifact();
	setupPotions();
	setupOutGameInformation();
	switch(continued){
		case continueFlag.clear:
			showGameClearDom();
			break;
		case continueFlag.defeat:
			isDefeated = true;
			currentEnemies = getLocalStorage(keyContinueEnemy) ?? [];
			currentTurn = getLocalStorage(keyContinueTurn) ?? 1;
			displayBattleArea();
			updateEnemyAreaDom(currentEnemies);
			showDefeatDom();
			break;
		case continueFlag.inGame:
			//戦闘再開
			continueBattle();
			break;
		case continueFlag.eventArea:
			showRoomEvent(getLocalStorage(keyContinueEvent));
			break;
		case continueFlag.restArea:
			//休憩再開
			startRestEvent();
			break;
		case continueFlag.shopArea:
			//ショップ再開
			startShopEvent();
			break;
		case continueFlag.giftArea:
			//宝箱再開
			startGiftEvent();
			break;
		case continueFlag.outGame:
			//再開
			climbTowerContinue();
			break;
		default:
			getReady();
			break;
	}
}

/*******************************************************/
/* setupCharaStatus：キャラステータスをセットアップ
/*******************************************************/
function setupCharaStatus(){
	const continued = getLocalStorage(keyContinueFlag);
	const selectChara = getLocalStorage(keySelectChara);
	const lastPlayerStatus = getLocalStorage(keyContinuePlayerStatus);

	if(selectChara){
		$('.name-space').html(selectChara);
		if(selectChara === selectCharacter.gran.name){
			$('.player-character').attr('src', 'images/gifs/gran_idle.gif');
		} else if(selectChara === selectCharacter.djeeta.name){
			$('.player-character').attr('src', 'images/gifs/djeeta_idle.gif');
		} else {
			alert('別キャラが選択されています。');
			window.location.href = 'index.html';
		}
	} else {
		alert('キャラが選択されていません。');
		window.location.href = 'index.html';
	}

	if(lastPlayerStatus && continued){
		playerStatus.remainHP = lastPlayerStatus.remainHP;
		playerStatus.maxHP = lastPlayerStatus.maxHP;
		playerStatus.money = lastPlayerStatus.money;
		playerStatus.maxEnergy = lastPlayerStatus.maxEnergy;
		playerStatus.Count.deleteServiceCount = lastPlayerStatus.Count?.deleteServiceCount ?? 0;
	} else {
		if(selectChara === selectCharacter.gran.name){ // グランの場合
			playerStatus.remainHP = selectCharacter.gran.maxHP;
			playerStatus.maxHP = selectCharacter.gran.maxHP;
			playerStatus.money = selectCharacter.gran.money;

		} else if(selectChara === selectCharacter.djeeta.name){ // ジータの場合
			playerStatus.remainHP = selectCharacter.djeeta.maxHP;
			playerStatus.maxHP = selectCharacter.djeeta.maxHP;
			playerStatus.money = selectCharacter.djeeta.money;
			playerStatus.remainEnergy = initialEnergy;
		}
		setLocalStorage(keyContinuePlayerStatus, playerStatus);
	}
	updateHPDom();
	updateMoneyDom();
}

/*******************************************************/
/* setupOutGameInformation：保存した戦闘回数を復元する
/*******************************************************/
function setupOutGameInformation(){
	const lastBattleCount = getLocalStorage(keyContinueBattleCount);
	if(lastBattleCount !== null){
		battleCount = lastBattleCount;
	}
}

/*******************************************************/
/* climbTowerStart：塔を上る（クライムスタート）
/*******************************************************/
function climbTowerStart(){
	// ボスと経路は塔ごとに一度だけ決め、前の塔の足跡を持ち越さない。
	// 新しい階層でのみ戦闘ドロップ率を初期化する。
	potionRate = potionBaseRate;
	savePotions();
	setLocalStorage(keyContinueTowerStartCount, battleCount);
	const clearedTowers = getLocalStorage(keyContinueClearedTowers) ?? 0;
	const bossKeys = [defaultBossKeys, secondBossKeys, thirdBossKeys, fourthBossKeys][clearedTowers] ?? defaultBossKeys;
	setLocalStorage(keyContinueTowerBoss, shuffleArray(bossKeys)[0]);
	mapHistory.length = 0;
	map = createTowerMap();
	currentMap = {...initialMap, row: map.length};
	setLocalStorage(keyContinueMap, map);
	setLocalStorage(keyContinueCurrentMap, currentMap);
	showTowerMapDom();
}

/*******************************************************/
/* createTowerMap：下から6本の道を伸ばし、分岐と合流のある塔を生成する
/*******************************************************/
function createTowerMap(){
	// 最終階層は下から休憩、ショップ、エリート、ボスへ続く一本道。行番号は最上段が0。
	if(getLocalStorage(keyContinueClearedTowers) === 3){
		const center = Math.floor(mapColumns / 2);
		return [stages.boss, stages.special, stages.shop, stages.rest].map((stage, row) => {
			const floor = Array(mapColumns).fill(null);
			floor[center] = {
				...stage,
				x: 50,
				y: mapTopMargin + row * mapRowHeight,
				next: row === 0 ? [] : [center],
			};
			return floor;
		});
	}
	const tower = Array.from({length: mapRows}, () => Array(mapColumns).fill(null));
	const columns = Array.from({length: mapColumns}, (_, index) => index);
	const starts = shuffleArray(columns).slice(0, 3 + Math.floor(Math.random() * 3));
	let routes = [...starts, ...shuffleArray(starts).slice(0, mapRouteCount - starts.length)].sort((a, b) => a - b);

	for(let row = fixedStageNormal; row >= fixedStageBoss; row--){
		// 同じ列に入った経路は1マスにまとめ、位置の揺らぎも保存して再開時に固定する。
		for(const column of new Set(routes)){
			const stage = decideMapStage(tower, row, column);
			const boss = row === fixedStageBoss;
			tower[row][column] = {
				...stage,
				x: boss ? 50 : 50 + (column - 3) * 13 + Math.random() * 4 - 2,
				y: mapTopMargin + row * mapRowHeight + (boss ? 0 : Math.round(Math.random() * 22) - 11),
				next: [],
			};
		}
		if(row === fixedStageBoss){
			break;
		}
		const next = row === fixedStageRest
			? routes.map(() => Math.floor(mapColumns / 2))
			: decideNextColumns(routes, row);
		routes.forEach((column, index) => {
			const exits = tower[row][column].next;
			if(!exits.includes(next[index])){
				exits.push(next[index]);
			}
		});
		routes = next;
	}
	return tower;
}

/*******************************************************/
/* decideNextColumns：経路の左右の順序を保ちながら次の段の列を決める
/*******************************************************/
function decideNextColumns(routes, row){
	// 左右1列以内で移動し、同じ順番で接続することで、経路同士の交差を防ぐ。
	for(let attempt = 0; attempt < 32; attempt++){
		const next = routes.map(column => {
			const offset = Math.floor(Math.random() * 3) - 1;
			return Math.max(0, Math.min(mapColumns - 1, column + offset));
		}).sort((a, b) => a - b);
		const count = new Set(next).size;
		if(count >= 3 && (row !== fixedStageNormal || count > new Set(routes).size)){
			return next;
		}
	}
	// 候補が偏ったときも直進なら必ず次の階へ進める。
	return routes.slice();
}

/*******************************************************/
/* decideMapStage：固定階と前後の接続条件を考慮してマスの種類を抽選する
/*******************************************************/
function decideMapStage(tower, row, column){
	switch(row){
		case fixedStageBoss:
			return stages.boss;
		case fixedStageRest:
			return stages.rest;
		case fixedStageGift:
			return stages.gift;
		case fixedStageNormal:
			return stages.normal;
	}
	const parents = tower[row + 1].filter(node => node?.next.includes(column));
	const limited = [stages.shop, stages.special, stages.rest];
	const candidates = Object.values(stages).filter(stage => {
		if(stage.weight <= 0 || (mapRows - row <= 5 && [stages.special, stages.rest].includes(stage))){
			return false;
		}
		// 固定の休憩階に入る直前も、休憩が連続しないようにする。
		if(row === fixedStageRest + 1 && stage === stages.rest){
			return false;
		}
		return !limited.includes(stage) || !parents.some(parent => parent.name === stage.name);
	});
	// 同じ分岐から選べる別のマスとは、可能な限り違う種類にする。
	const alternatives = candidates.filter(stage => !parents.some(parent =>
		parent.next.some(index => tower[row][index]?.name === stage.name)
	));
	const pool = alternatives.length ? alternatives : candidates;
	let roll = Math.random() * pool.reduce((sum, stage) => sum + stage.weight, 0);
	for(const stage of pool){
		roll -= stage.weight;
		if(roll < 0){
			return stage;
		}
	}
	return stages.normal;
}

/*******************************************************/
/* climbTowerContinue：保存した経路と移動履歴を復元して現在地を表示する
/*******************************************************/
function climbTowerContinue(){
	map = getLocalStorage(keyContinueMap);
	currentMap = getLocalStorage(keyContinueCurrentMap);
	if(!map || !currentMap){
		climbTowerStart();
		return;
	}
	mapHistory.length = 0;
	if(currentMap.row < map.length){
		mapHistory.push(...currentMap.history);
	}
	showTowerMapDom();
}

/*******************************************************/
/* bindStageChoice：通過済みのマスと、通常移動または金華羽飾で進めるマスを区別する
/*******************************************************/
function bindStageChoice(mapDiv, row, column){
	if(mapHistory[row] === column){
		mapDiv.addClass('visited');
		if(currentMap.row === row){
			mapDiv.addClass('current').attr('aria-current', 'step');
		}
	}
	if(row !== currentMap.row - 1){
		return;
	}
	// 最初は全入口を選べる。途中から経路を外れる場合だけ金華羽飾を使う。
	const useFlight = currentMap.row < map.length && !map[currentMap.row][currentMap.column].next.includes(column);
	const flying = ownedArtifact('flying');
	if(useFlight){
		if(!flying || flying.amount.Count <= 0){
			return;
		}
		mapDiv.addClass('flight').attr('title', '金華羽飾を使う（残り' + flying.amount.Count + '回）');
	}
	mapDiv.addClass('choices').prop('disabled', false).one('click', () => {
		if(useFlight){
			flying.amount.Count--;
			setLocalStorage(keyContinueArtifact, myArtifacts);
			updateArtifactDom();
		}
		// 戦闘中の再読み込みにも備え、入室する前に現在地と足跡をまとめて保存する。
		mapHistory[row] = column;
		currentMap = {row, column, history: mapHistory.slice()};
		setLocalStorage(keyContinueCurrentMap, currentMap);
		admissionStage(map[row][column]);
	});
}

/*******************************************************/
/* enterRandomRoom：封印櫃の入室回数に応じて宝箱またはランダムイベントに進む
/*******************************************************/
function enterRandomRoom(){
	if(ownedArtifact('roomSerpent')){
		getMoney(50);
		setLocalStorage(keyContinuePlayerStatus, playerStatus);
		updateMoneyDom();
		updateHPDom();
	}
	const sealed = ownedArtifact('randomRoom');
	if(sealed){
		// 4部屋目でカウントを0に戻し、宝箱に移る前に保存する。
		sealed.amount.Count = (sealed.amount.Count + 1) % 4;
		setLocalStorage(keyContinueArtifact, myArtifacts);
		updateArtifactDom();
		if(sealed.amount.Count === 0){
			startGiftEvent();
			return;
		}
	}
	startRandomEvent();
}

/*******************************************************/
/* admissionStage：マップを閉じ、選択したマスに応じて戦闘やイベントを開始する
/*******************************************************/
function admissionStage(stageInfo){
	deleteTalkingBtn();
	$('.talk-area').addClass('hidden');
	$('.rest-area').addClass('hidden');
	$('.map-modal').removeClass('active');
	$('.map-modal-body').html('');
	console.log(stageInfo);
	switch(stageInfo.name){
		case stages.boss.name:
			battleCount++;
			setLocalStorage(keyContinueBattleCount, battleCount);
			currentLevel = stageLevel.boss;
			startBattle();
			break;
		case stages.gift.name:
			startGiftEvent();
			break;
		case stages.shop.name:
			startShopEvent();
			break;
		case stages.rest.name:
			startRestEvent();
			break;
		case stages.event.name:
			enterRandomRoom();
			break;
		case stages.special.name:
			battleCount++;
			setLocalStorage(keyContinueBattleCount, battleCount);
			currentLevel = stageLevel.special;
			startBattle();
			break;
		case stages.normal.name:
			battleCount++;
			setLocalStorage(keyContinueBattleCount, battleCount);
			currentLevel = stageLevel.normal;
			startBattle();
			break;
		default:
			battleCount++;
			setLocalStorage(keyContinueBattleCount, battleCount);
			currentLevel = stageLevel.test;
			console.log(`currentLevel: ${currentLevel}`);
			startBattle();
			break;
	}
}

/*******************************************************/
/* appendTalkingBtn：hand-areaに会話ボタンを追加する
/*******************************************************/
function appendTalkingBtn(text){
	const talkingBtn = $('<div>').addClass('talking-btn');
	const btnImage = $('<img>').attr('src', 'images/btn4.png');
	const textSpan = $('<span>').html(text);
	talkingBtn
		.append(btnImage)
		.append(textSpan);
	$('.talk-area').append(talkingBtn);
	return talkingBtn;
}
