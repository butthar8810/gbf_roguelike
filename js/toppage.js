// タイトル画面の操作とゲームの開始・再開

/*******************************************************/
/* loadTopPage：トップページの処理
/*******************************************************/
function loadTopPage(){
	createStartBtnDom();
	// 戻る操作でタイトルが復元された場合も、終了済みの冒険は再開できないようにする。
	window.addEventListener('pageshow', (event) => {
		const savedState = getLocalStorage(keyContinueFlag);
		if(event.persisted && (savedState === continueFlag.defeat || savedState === continueFlag.clear)){
			$('.toppage-continue-btn').remove();
		}
	});

	// モーダルの設定
	$('.toppage-play-btn').click((e) => {
		$('.select-modal').addClass('active');
	});
	$('.close-play-btn').click((e) => {
		$('.select-chara').removeClass('select');
		$('.select-modal').removeClass('active');
	});
	$('.select-chara').click((e) => {
		$('.select-chara').removeClass('select');
		$(e.currentTarget).addClass('select');
	});
	$('.start-btn').click((e) => {
		// 選択をキャンセルしても再開用のキャラクターが変わらないよう、開始時にだけ保存する。
		const selected = $('.select-chara.select');
		if(selected.length){
			const character = selected.hasClass('chara-gran') ? selectCharacter.gran : selectCharacter.djeeta;
			setLocalStorage(keySelectChara, character.name);
			removeLocalStorage(keyContinueFlag);
			removeLocalStorage(keyContinueBattleCount);
			removeLocalStorage(keyContinuePotions);
			removeLocalStorage(keyContinueKeys);
			removeLocalStorage(keyContinueClearedTowers);
			removeLocalStorage(keyContinueTowerStartCount);
			removeLocalStorage(keyContinueTowerBoss);
			removeLocalStorage(keyContinueReady);
			removeLocalStorage(keyContinueArtifact);
			removeLocalStorage(keyContinuePlayerStatus);
			removeLocalStorage(keyContinueMap);
			removeLocalStorage(keyContinueCurrentMap);
			removeLocalStorage(keyContinueOriginalDeck);
			removeLocalStorage(keyContinueShopLineup);
			removeLocalStorage(keyContinueEvent);
			setLocalStorage(keyRoomHistory, {seen: [], started: Date.now()});
			removeLocalStorage(keyContinueTreasure);
			removeLocalStorage(keyContinueTemporary);
			removeLocalStorage(keyContinueArtifactPhase);

			removeLocalStorage(keyContinueDeck);
			removeLocalStorage(keyContinueHand);
			removeLocalStorage(keyContinueTrash);
			removeLocalStorage(keyContinuePlayArea);
			removeLocalStorage(keyContinueDiscard);
			removeLocalStorage(keyContinueStack);
			removeLocalStorage(keyContinueTurn);
			removeLocalStorage(keyContinueEnemy);
			removeLocalStorage(keyContinueLevel);
			removeLocalStorage(keyContinueReward);
			removeLocalStorage(keyContinueHold);
			removeLocalStorage(keyContinuePhase);
			removeLocalStorage(keyContinueChoice);
			window.location.href = 'roguelike.html';
		} else {
			alert('キャラが選択されておりません');
		}
	});

	$('.toppage-continue-btn').click((e) => {
		window.location.href = 'roguelike.html';
	});

	// メニューモーダル表示
	$('.toppage-menu-btn').click((e) => {
		$('.menu-list-area').addClass('active');
	});
	$('.menu-close-btn').click((e) => {
		$('.menu-list-area').removeClass('active');
	});
	$('.menu-potion-list-btn').on('click', showPotionCollectionDom);
	// カード一覧の設定
	$('.menu-card-list-btn').click((e) => {
		$('.list-back-area').addClass('active');
		$('.cards-list').addClass('active');
		const checked = $('.upgrade-checkbox').prop('checked');
		if(checked){
			createTopPageEnhancedCardListDom();
		} else {
			createTopPageCardListDom();
		}
	});
	$('.menu-artifact-list-btn').on('click', createTopPageArtifactListDom);
	$('.close-list-btn').click((e) => {
		$('.list-back-area').removeClass('active');
		$('.cards-list').removeClass('active');
	});

	// Infoモーダルの設定
	$('.toppage-credit-btn').click((e) => {
		$('.information-modal').addClass('active');
	});
	$('.close-information-modal-btn').click((e) => {
		$('.information-modal').removeClass('active');
	});

	createTopPageProcessDom();
}
