// 画面要素の生成とゲーム状態の表示

/***************************************************************************************/
/* カードDOM作成処理
/***************************************************************************************/
/*******************************************************/
/* createCardDom：カードDOM作成処理
/*******************************************************/
function createCardDom(card){
	let effect = card.effect;
	if('attack' in card.amount){
		let attackDamage = calcDamage(card.amount, currentTarget);
		if(card.type === type.attack){
			attackDamage = applySlowDamage(attackDamage, currentTarget);
			if(currentTarget?.currentStatus?.status.some(item => item.id === buffStatus.damageCut.id)){
				attackDamage = Math.min(1, attackDamage);
			}
		}
		if(card.type === type.attack && currentTarget?.currentStatus?.status.some(item => item.id === buffStatus.flight.id)){
			attackDamage = Math.floor(attackDamage / 2);
		}
		if(card.amount.attack > attackDamage){
			effect = effect.replace(/{A}/g, `<span class='down'>${attackDamage}</span>`);
		} else if(card.amount.attack < attackDamage){
			effect = effect.replace(/{A}/g, `<span class='up'>${attackDamage}</span>`);
		} else {
			effect = effect.replace(/{A}/g, `${attackDamage}`);
		}
	}
	if('block' in card.amount){
		const blockCount = calcBlock(card.amount.block);
		if(card.amount.block > blockCount){
			effect = effect.replace(/{B}/g, `<span class='down'>${blockCount}</span>`);
		} else if(card.amount.block < blockCount){
			effect = effect.replace(/{B}/g, `<span class='up'>${blockCount}</span>`);
		} else {
			effect = effect.replace(/{B}/g, `${blockCount}`);
		}
	}
	if('count' in card.amount){
		effect = effect.replace(/{C}/g, `${card.amount.count}`);
	}
	if('debuff' in card.amount){
		effect = effect.replace(/{D}/g, `${card.amount.debuff}`);
	}
	if('debuff1' in card.amount){
		effect = effect.replace(/{D1}/g, `${card.amount.debuff1}`);
	}
	if('debuff1' in card.amount){
		effect = effect.replace(/{D2}/g, `${card.amount.debuff2}`);
	}
	if('draw' in card.amount){
		effect = effect.replace(/{Dr}/g, `${card.amount.draw}`);
	}
	if('energy' in card.amount){
		effect = effect.replace(/{E}/g, `${card.amount.energy}`);
	}
	if('buff' in card.amount){
		effect = effect.replace(/{F}/g, `${card.amount.buff}`);
	}
	if('harm' in card.amount){
		effect = effect.replace(/{HP}/g, `${card.amount.harm}`);
	}
	if('recovery' in card.amount){
		effect = effect.replace(/{R}/g, `${card.amount.recovery}`);
	}
	const textParagraph = $('<p>')
		.addClass('effect')
		.html(effect);
	const typeParagraph = $('<p>')
		.addClass('type')
		.html(card.type);

	const costDiv = $('<div>');
	if('costChange' in card.amount){
		const changeFunc = globalThis[card.amount.costChange];
		if(typeof changeFunc === 'function'){
			changeFunc(card.amount);
		}
	}
	// 禁聖は戦闘中の表示だけを変更し、効果量が残りエナジーで決まるXは残す。
	if(card.amount.potionFree || (currentLevel !== -1 && isSacredSkill(card) && card.amount.cost !== 'X')){
		costDiv.addClass('costDown').html(0);
	} else if('changedCost' in card.amount && card.amount.cost !== 'X'){
		costDiv
			.addClass('costDown')
			.html(card.amount.changedCost);
	} else if('untilPlayCost' in card.amount && card.amount.cost !== 'X'){
		costDiv
			.addClass('costDown')
			.html(card.amount.untilPlayCost);
	} else if('tmpCost' in card.amount && card.amount.cost !== 'X'){
		costDiv
			.addClass('costDown')
			.html(card.amount.tmpCost);
	} else {
		costDiv.html(card.amount.cost);
	}
	const cardImage = $('<img>')
		.attr('src', card.image);
	const cardDiv = $('<div>');
	if(card.name.length > 10){
		cardDiv.addClass('is-small');
	}
	cardDiv
		.addClass('card-style')
		.html(`${card.name}`)
		.append(cardImage)
		.append(typeParagraph)
		.append(textParagraph)
		.append(costDiv);
	if(card.class === cardClass.gran){
		cardDiv.addClass('gran-card');
	} else if(card.class === cardClass.djeeta){
		cardDiv.addClass('djeeta-card');
	} else if(card.class === cardClass.common){
		cardDiv.addClass('common-card');
	} else if(card.class === cardClass.abnormal){
		cardDiv.addClass('abnormal-card');
	} else if(card.class === cardClass.curse){
		cardDiv.addClass('curse-card');
	}
	return cardDiv;
}

/***************************************************************************************/
/* アーティファクトDOMを生成
/***************************************************************************************/
/*******************************************************/
/* createArtifactDom：アーティファクトDOMを生成
/*******************************************************/
function createArtifactDom(artifact){
	const modalName = $('<p>')
		.append(artifact.name);
	const modalDiv = $('<div>')
		.addClass('artifact-modal')
		.append(modalName)
		.append(artifact.effect);
	const modalsDiv = $('<div>')
		.addClass('artifact-modals')
		.addClass('hidden')
		.append(modalDiv)
		.hover(() => {
			modalsDiv.addClass('hidden');
		}, () => {});
	const artifactImage = $('<img>')
		.attr('src', artifact.image);
	const artifactDiv = $('<div>')
		.addClass('artifact')
		.append(artifactImage)
		.append(modalsDiv)
		.hover(() => {
			modalsDiv.removeClass('hidden');
		}, () => {
			modalsDiv.addClass('hidden');
		});
	if('amount' in artifact && 'Count' in artifact.amount){
		const countParagraph = $('<p>')
			.html(artifact.amount.Count);
		artifactDiv.append(countParagraph);
	}
	return artifactDiv;
}

/***************************************************************************************/
/* トップページDOM作成処理
/***************************************************************************************/
/*******************************************************/
/* createTopPageCardListDom：トップページのカードリストを表示
/*******************************************************/
function createTopPageCardListDom(){
	renderCardPanel('#panel1', granCardList);
	renderCardPanel('#panel2', djeetaCardList);
	renderCardPanel('#panel3', {...commonCardList, RitualDagger: roomDagger});
}

/*******************************************************/
/* createTopPageEnhancedCardListDom：強化後のカード一覧をタイトル画面に表示する
/*******************************************************/
function createTopPageEnhancedCardListDom(){
	renderCardPanel('#panel1', granEnhancedCardList);
	renderCardPanel('#panel2', djeetaEnhancedCardList);
	renderCardPanel('#panel3', commonEnhancedCardList);
}

/*******************************************************/
/* createTopPageArtifactListDom：トップページのアーティファクトリストを表示
/*******************************************************/
function createTopPageArtifactListDom(){
	console.log('createTopPageArtifactListDom');
	const labels = {starter: 'スターター', ...potionLabels, boss: 'ボス', shop: 'ショップ', event: 'イベント'};
	showItemCollectionDom('アーティファクト一覧', labels, Object.values(normalArtifact));
}

/*******************************************************/
/* createTopPageProcessDom：タイトル画面のコレクションの表示切り替えを設定する
/*******************************************************/
function createTopPageProcessDom(){
	$('input[name="card-list-group"]:radio').change(() => {
		const selectedID = $('input[name="card-list-group"]:checked').attr('id');
		switch(selectedID){
			case 'gran':
				$('.tab-header')
					.addClass('gran-card')
					.removeClass('djeeta-card')
					.removeClass('common-card');
				break;
			case 'djeeta':
				$('.tab-header')
					.removeClass('gran-card')
					.addClass('djeeta-card')
					.removeClass('common-card');
				break;
			case 'common':
				$('.tab-header')
					.removeClass('gran-card')
					.removeClass('djeeta-card')
					.addClass('common-card');
				break;
			default:
				break;
		}
	});
	$('.upgrade-checkbox').change(() => {
		const checked = $('.upgrade-checkbox').prop('checked');
		if(checked){
			createTopPageEnhancedCardListDom();
		} else {
			createTopPageCardListDom();
		}
	});

}

/*******************************************************/
/* createStartBtnDom：トップページのスタートボタンの表示
/*******************************************************/
function createStartBtnDom(){
	const playBtn1Image = $('<img>')
		.attr('src', 'images/btn1.png');
	const playSpan = $('<span>')
		.html('プレイ');
	const playAnchor = $('<a>')
		.addClass('toppage-play-btn')
		.append(playBtn1Image)
		.append(playSpan);
	$('.start-btn-area').append(playAnchor);

	const savedState = getLocalStorage(keyContinueFlag);
	if(savedState && savedState !== continueFlag.defeat && savedState !== continueFlag.clear){
		const continueBtn1Image = $('<img>')
			.attr('src', 'images/btn1.png');
		const continueSpan = $('<span>')
			.html('つづきから');
		const continueAnchor = $('<a>')
			.addClass('toppage-continue-btn')
			.append(continueBtn1Image)
			.append(continueSpan);
		$('.start-btn-area').append(continueAnchor);
	}

	const listBtn1Image = $('<img>')
		.attr('src', 'images/btn1.png');
	const listSpan = $('<span>')
		.html('コレクション');
	const listAnchor = $('<a>')
		.addClass('toppage-menu-btn')
		.append(listBtn1Image)
		.append(listSpan);
	$('.start-btn-area').append(listAnchor);

	const creditBtn1Image = $('<img>')
		.attr('src', 'images/btn1.png');
	const creditSpan = $('<span>')
		.html('クレジット');
	const creditAnchor = $('<a>')
		.addClass('toppage-credit-btn')
		.append(creditBtn1Image)
		.append(creditSpan);
	$('.start-btn-area').append(creditAnchor);
}

/***************************************************************************************/
/* ステータスDOM作成処理
/***************************************************************************************/
/*******************************************************/
/* updateHPDom：ヘッダーの現在HPと最大HPを更新する
/*******************************************************/
function updateHPDom(status = playerStatus){
	$('.remainHp').html(status.remainHP);
	$('.maxHp').html(status.maxHP);
	return;
}

/*******************************************************/
/* updateMoneyDom：所持コインをDOM更新する
/*******************************************************/
function updateMoneyDom(){
	$('.remainMoney').html(playerStatus.money);
	return;
}

/*******************************************************/
/* updateArtifactDom：アーティファクトDOMを更新
/*******************************************************/
function updateArtifactDom(){
	$('.artifact-area').html('');
	myArtifacts.forEach((artifact) => {
		const artifactDiv = createArtifactDom(artifact);
		$('.artifact-area')
			.append(artifactDiv);
	});
}

/*******************************************************/
/* showTowerMapDom：塔のマップを描画し、次の移動先と現在地が見える位置までスクロールする
/*******************************************************/
function showTowerMapDom(){
	const body = $('.map-modal-body').empty();
	const canvas = $('<div>').addClass('tower-map').appendTo(body);
	const height = mapTopMargin + map.length * mapRowHeight;
	canvas.height(height);
	drawTowerPathsDom(canvas, height);
	const boss = bossEnemyList[getLocalStorage(keyContinueTowerBoss)];
	const bossName = boss === bossEnemyList.Qilin ? `${boss.name}＆${bossEnemyList.Huanglong.name}` : boss?.name;
	map.forEach((floor, row) => {
		$('<span>').addClass('map-floor').css('top', mapTopMargin + row * mapRowHeight)
			.text(`${map.length - row}F`).appendTo(canvas);
		floor.forEach((node, column) => {
			if(!node?.name){
				return;
			}
			const isBoss = row === fixedStageBoss && boss;
			const label = isBoss ? bossName : node.name;
			const button = $('<button>').addClass('stage')
				.attr({type: 'button', title: label, 'aria-label': `${map.length - row}階 ${label}`})
				.prop('disabled', true)
				.append($('<img>').attr({src: isBoss ? boss.image : node.image, alt: label}));
			button.css({left: `${node.x}%`, top: node.y});
			if(isBoss){
				button.addClass('map-boss');
			}
			bindStageChoice(button, row, column);
			canvas.append(button);
		});
	});
	showMapLegendDom();
	$('.map-modal').addClass('active');
	const focus = canvas.find('.stage.choices:not(.flight)').first()[0];
	if(focus){
		body.scrollTop(focus.offsetTop - body.height() * 0.54);
	}
	setLocalStorage(keyContinueFlag, continueFlag.outGame);
}

/*******************************************************/
/* drawTowerPathsDom：保存した接続先を曲線で結び、通過した道と次に進める道を濃く描く
/*******************************************************/
function drawTowerPathsDom(canvas, height){
	const namespace = 'http://www.w3.org/2000/svg';
	const svg = document.createElementNS(namespace, 'svg');
	svg.setAttribute('viewBox', `0 0 1000 ${height}`);
	svg.setAttribute('preserveAspectRatio', 'none');
	svg.setAttribute('aria-hidden', 'true');
	canvas.append(svg);
	map.forEach((floor, row) => {
		floor.forEach((node, column) => {
			node?.next.forEach(index => {
				const target = map[row - 1][index];
				const middle = (node.y + target.y) / 2;
				const path = document.createElementNS(namespace, 'path');
				path.setAttribute('d', `M${node.x * 10} ${node.y} C${node.x * 10} ${middle} ${target.x * 10} ${middle} ${target.x * 10} ${target.y}`);
				if(mapHistory[row] === column){
					if(row === currentMap.row){
						path.classList.add('available');
					} else if(mapHistory[row - 1] === index){
						path.classList.add('traveled');
					}
				}
				svg.append(path);
			});
		});
	});
}

/*******************************************************/
/* showMapLegendDom：マスの種類と現在の移動方法を凡例に表示する
/*******************************************************/
function showMapLegendDom(){
	const legend = $('.map-legend').empty();
	const finalTower = getLocalStorage(keyContinueClearedTowers) === 3;
	$('<h2>').text(finalTower ? '第4階層・終点' : 'マップ').appendTo(legend);
	const keys = getLocalStorage(keyContinueKeys) ?? {};
	$('<p>').text(`ルビーの鍵　${keys.ruby ? '取得済' : '回想'}`).appendTo(legend);
	$('<p>').text(`サファイアの鍵　${keys.sapphire ? '取得済' : '宝箱'}`).appendTo(legend);
	const legendStages = finalTower
		? [stages.rest, stages.shop, stages.special, stages.boss]
		: [stages.event, stages.shop, stages.gift, stages.rest, stages.normal, stages.special];
	for(const stage of legendStages){
		$('<div>').append($('<img>').attr({src: stage.image, alt: ''}), stage.name).appendTo(legend);
	}
	$('<p>').text('◯ 通過済み').appendTo(legend);
	$('<p>').text('◆ 移動先').addClass('map-next-key').appendTo(legend);
	const flying = ownedArtifact('flying');
	if(flying?.amount.Count > 0){
		$('<p>').addClass('map-flight-key').text(`◇ 金華羽飾 ×${flying.amount.Count}`).appendTo(legend);
	}
}

/*******************************************************/
/* showReadyCardsDom：初期ボーナスの選択枚数を表示し、必要枚数が揃ったら確定を許可する
/*******************************************************/
function showReadyCardsDom(cards, title, count, onConfirm){
	const area = $('.show-original-deck-area').addClass('active');
	const heading = area.find('.show-original-deck-title');
	const originalTitle = heading.text();
	const body = area.find('.show-original-deck-modal-body').empty();
	const button = area.find('.show-original-deck-btn').off('click');
	const selected = new Map();
	const updateSelection = () => {
		heading.text(`${title}カードを選んでください（${selected.size}/${count}）`);
		button.attr('aria-disabled', selected.size !== count);
	};
	cards.forEach((card) => {
		const item = createCardDom(card).addClass('show-original-deck-card').appendTo(body);
		item.on('click', () => {
			if(selected.has(card)){
				selected.delete(card);
				item.removeClass('select');
			} else {
				// 上限に達したら最初の1枚を入れ替え、同名カードも別々に選べるようにする。
				if(selected.size === count){
					const first = selected.keys().next().value;
					selected.get(first).removeClass('select');
					selected.delete(first);
				}
				selected.set(card, item);
				item.addClass('select');
			}
			updateSelection();
		});
	});
	updateSelection();
	button.on('click', () => {
		if(selected.size !== count){
			return;
		}
		button.off('click').removeAttr('aria-disabled');
		area.removeClass('active');
		heading.text(originalTitle);
		body.empty();
		onConfirm([...selected.keys()]);
	});
}

/*******************************************************/
/* setupOriginalDeckBtnDom：デッキアイコンをDOM更新する
/*******************************************************/
function setupOriginalDeckBtnDom(){
	$('.original-deck-count')
		.html(myOriginalDeck.length);
	$('.card-list').html('');
	myOriginalDeck.forEach((card) => {
		const cardDiv = createCardDom(card);
		cardDiv
			.addClass('show-card');
		$('.card-list').append(cardDiv);
	});
	$('.deck-space')
		.off()
		.click(() => {
			$('.list-back-area').toggleClass('active');
			$('.list-area').toggleClass('active');
		});
	$('.close-list-btn')
		.off()
		.click((e) => {
			$('.list-back-area').removeClass('active');
			$('.list-area').removeClass('active');
		});

	return;
}

/***************************************************************************************/
/* イベントDOM作成処理
/***************************************************************************************/
/*******************************************************/
/* deleteTalkingBtn：hand-areaの会話ボタンを削除する
/*******************************************************/
function deleteTalkingBtn(){
	$('.talk-area').html('');
	return;
}

/*******************************************************/
/* hiddenStageArea：ステージエリアの非表示
/*******************************************************/
function hiddenStageArea(){
	$('.battle-area').addClass('hidden');
	$('.shop-area').addClass('hidden');
	$('.info-area').addClass('hidden');
}

/*******************************************************/
/* displayRestEventArea：休憩イベントエリアの表示
/*******************************************************/
function displayRestEventArea(){
	hiddenStageArea();
	$('.rest-area').removeClass('hidden');
	$('.talk-area').removeClass('hidden');
}

/*******************************************************/
/* displayShopEventArea：ショップイベントエリアの表示
/*******************************************************/
function displayShopEventArea(){
	hiddenStageArea();
	$('.shop-area').removeClass('hidden');
	$('.talk-area').removeClass('hidden');
}

/*******************************************************/
/* displayGiftEventArea：宝箱イベントエリアの表示
/*******************************************************/
function displayGiftEventArea(){
	updateSpireFacingDom([]);
	const selectChara = getLocalStorage(keySelectChara);
	hiddenStageArea();
	changeBattleArea();
	$('.battle-area').removeClass('hidden');
	$('.talk-area').removeClass('hidden');
	// プレイヤー立ち絵
	$('.player-area').html('');
	const playerImage = $('<img>')
		.addClass('player-picture');
	if(selectChara === selectCharacter.gran.name){
		playerImage.attr('src', 'images/gifs/gran_idle.gif');
	} else if(selectChara === selectCharacter.djeeta.name){
		playerImage.attr('src', 'images/gifs/djeeta_idle.gif');
	} else {
		alert('別キャラが選択されています。');
		window.location.href = 'index.html';
	}
	const playerAreaInnerDiv = $('<div>')
		.addClass('player-area-inner')
		.append(playerImage);
	$('.player-area')
		.append(playerAreaInnerDiv);

	// ミミックの立ち絵
	$('.enemies-area').html('');
	const enemyImage = $('<img>')
		.attr('src', 'images/enemy/small/mimic.png');
	const enemyAreaDiv = $('<div>')
		.addClass('enemy-area')
		.addClass('small')
		.append(enemyImage);
	$('.enemies-area').append(enemyAreaDiv);
}

/*******************************************************/
/* createCardPrice：値段DOMを生成
/*******************************************************/
function createCardPrice(price, discount){
	const moneyImage = $('<img>')
		.attr('src', 'images/information/money.png');
	const priceDiv = $('<p>')
		.addClass('shop-price')
		.append(moneyImage)
		.append(price);
	if(discount){
		priceDiv.addClass('shop-discount');
	}
	return priceDiv;
}

/*******************************************************/
/* insertCardsToOriginalDeckDom：デッキ挿入DOM生成
/*******************************************************/
function insertCardsToOriginalDeckDom(cards){
	$('.insert-card-area').addClass('active');
	cards.forEach((card) => {
		const cardDiv = createCardDom(card);
		cardDiv
			.addClass('display-card');
		$('.insert-card-display').append(cardDiv);
		setTimeout(() => {
			animateInsertCardsToOriginalDeck(cardDiv);
		}, 1000);
	});
}

/***************************************************************************************/
/* バトル用DOM要素の更新処理
/***************************************************************************************/
/*******************************************************/
/* displayBattleArea：バトルエリアの表示
/*******************************************************/
function displayBattleArea(){
	$('.rest-area').addClass('hidden');
	$('.shop-area').addClass('hidden');
	$('.talk-area').addClass('hidden');

	changeBattleArea();
	$('.battle-area').removeClass('hidden');
	$('.info-area').removeClass('hidden');
}

/*******************************************************/
/* hiddenBattleArea：戦闘画面と報酬画面を非表示にする
/*******************************************************/
function hiddenBattleArea(){
	$('.result-modal').removeClass('active');
	$('.battle-area').addClass('hidden');
	$('.info-area').addClass('hidden');
	$('.hand-area').html('');
}

/*******************************************************/
/* changeBattleArea：クリア済みの塔の数から現在の階層の背景を設定する
/*******************************************************/
function changeBattleArea(){
	const clearedTowers = getLocalStorage(keyContinueClearedTowers) ?? 0;
	// 該当する階層の背景が未設定の場合は第1階層の画像を使う。
	const background = battleArea[`stage${clearedTowers + 1}`] ?? battleArea.stage1;
	$('.battle-area > img').attr('src', background);
}

/*******************************************************/
/* updateDeckDom：デッキ用DOMを生成
/*******************************************************/
function updateDeckDom(){
	const deckImage = $('.deck-area').children('img');
	if(myDeck.length <= 0){
		deckImage.addClass('empty');
	} else {
		deckImage.removeClass('empty');
	}
	$('.deck-count').html(`${myDeck.length}`);
}

/*******************************************************/
/* updateTrashDom：捨て札用DOMを生成
/*******************************************************/
function updateTrashDom(){
	const trashImage = $('.trash-area').children('img');
	if(myTrash.length <= 0){
		trashImage.addClass('empty');
	} else {
		trashImage.removeClass('empty');
	}
	$('.trash-count').html(`${myTrash.length}`);
}

/*******************************************************/
/* updateDiscardDom：捨て札用DOMを生成
/*******************************************************/
function updateDiscardDom(){
	if(discard.length <= 0){
		$('.discard').addClass('empty');
	} else {
		$('.discard').removeClass('empty');
	}
	$('.discard-count').html(`${discard.length}`);
}

/*******************************************************/
/* updateEnergyDom：残りエネルギー用DOMを生成
/*******************************************************/
function updateEnergyDom(){
	$('.energy-count').html(`${playerStatus.remainEnergy}/${playerStatus.maxEnergy}`);
}

/*******************************************************/
/* updatePlayerAreaDom：プレイヤーエリアを生成
/*******************************************************/
function updatePlayerAreaDom(argPlayerStatus){
	// 敗北確定後は、遅れて完了した処理で演出中のHPを上書きしない。
	if(isDefeated && argPlayerStatus === playerStatus){
		return;
	}
	updateHPDom(argPlayerStatus);
	console.log('updatePlayerAreaDom');
	const selectChara = getLocalStorage(keySelectChara);
	$('.player-area').html('');
	// HPバー[player-hp-container]の要素
	const remainHP = 100 * (argPlayerStatus.remainHP / argPlayerStatus.maxHP);
	const hpBerDiv = $('<div>')
		.addClass('player-hp-bar')
		.css('width', `${remainHP}%`);
	const hpParagraph = $('<p>')
		.html(`${argPlayerStatus.remainHP}/${argPlayerStatus.maxHP}`);
	const hpContainerDiv = $('<div>')
		.addClass('player-hp-container')
		.append(hpBerDiv)
		.append(hpParagraph);
	if(argPlayerStatus.block > 0){
		hpContainerDiv.addClass('block');
		const blockImage = $('<img>')
			.attr('src', 'images/status/block.png');
		const blockCountSpan = $('<span>')
			.addClass('block-count')
			.html(argPlayerStatus.block);
		const blockInnerDiv = $('<div>')
			.addClass('block-inner')
			.append(blockImage)
			.append(blockCountSpan);
		const blockDiv = $('<div>')
			.addClass('block-container')
			.append(blockInnerDiv);
		hpContainerDiv
			.append(blockDiv);
	}
	// innerDivの要素
	const innerDiv = $('<div>')
		.addClass('player-hp')
		.append(hpContainerDiv);
	// プレイヤー立ち絵の要素
	const playerImage = $('<img>')
		.addClass('player-picture');
	if(selectChara === selectCharacter.gran.name){
		playerImage.attr('src', 'images/gifs/gran_idle.gif');
	} else if(selectChara === selectCharacter.djeeta.name){
		playerImage.attr('src', 'images/gifs/djeeta_idle.gif');
	} else {
		alert('別キャラが選択されています。');
		window.location.href = 'index.html';
	}
	// ステータス[status]の要素
	const statusesDiv = $('<div>')
		.addClass('player-statuses');
	// 状態変化モーダルの枠
	const modalsDiv = $('<div>')
		.addClass('player-modals');
	effectivePlayerStatuses(argPlayerStatus).forEach((status) => {
		// ステータス[status]の要素
		const statusImage = $('<img>')
			.attr('src', status.image);
		const amountSpan = $('<span>')
			.addClass('player-status-amount')
			.html(status.amount);
		const statusDiv = $('<div>')
			.addClass('player-status')
			.append(statusImage)
			.append(amountSpan);
		statusesDiv.append(statusDiv);
		// 状態変化モーダルの枠
		const modalImage = $('<img>')
			.attr('src', status.image);
		const modalName = $('<p>')
			.append(status.name)
			.append(modalImage);
		const modalDiv = $('<div>')
			.addClass('player-modal')
			.append(modalName)
			.append(status.effect.replace(/{X}/g, `<span>${status.amount}</span>`));
		modalsDiv.append(modalDiv);
	});
	const playerAreaInnerDiv = $('<div>')
		.addClass('player-area-inner')
		.append(playerImage)
		.append(innerDiv)
		.append(statusesDiv)
		.append(modalsDiv);
	$('.player-area')
		.append(playerAreaInnerDiv);
}

/*******************************************************/
/* updatePlayerStatusDom：プレイヤーのステータス部を生成
/*******************************************************/
function updatePlayerStatusDom(argPlayerStatus){
	// 敗北確定後は、遅れて完了した処理で演出中のHPを上書きしない。
	if(isDefeated && argPlayerStatus === playerStatus){
		return;
	}
	updateHPDom(argPlayerStatus);
	console.log('updatePlayerStatusDom');
	$('.player-hp').html('');
	// HPバー[player-hp-container]の要素
	const remainHP = 100 * (argPlayerStatus.remainHP / argPlayerStatus.maxHP);
	const hpBerDiv = $('<div>')
		.addClass('player-hp-bar')
		.css('width', `${remainHP}%`);
	const hpParagraph = $('<p>')
		.html(`${argPlayerStatus.remainHP}/${argPlayerStatus.maxHP}`);
	const hpContainerDiv = $('<div>')
		.addClass('player-hp-container')
		.append(hpBerDiv)
		.append(hpParagraph);
	if(argPlayerStatus.block > 0){
		hpContainerDiv.addClass('block');
		const blockImage = $('<img>')
			.attr('src', 'images/status/block.png');
		const blockCountSpan = $('<span>')
			.addClass('block-count')
			.html(argPlayerStatus.block);
		const blockInnerDiv = $('<div>')
			.addClass('block-inner')
			.append(blockImage)
			.append(blockCountSpan);
		const blockDiv = $('<div>')
			.addClass('block-container')
			.append(blockInnerDiv);
		hpContainerDiv
			.append(blockDiv);
	}
	$('.player-hp').append(hpContainerDiv);

	// ステータス[status]の要素
	$('.player-statuses').html('');
	$('.player-modals').html('');
	effectivePlayerStatuses(argPlayerStatus).forEach((status) => {
		// ステータス[status]の要素
		const statusImage = $('<img>')
			.attr('src', status.image);
		const amountSpan = $('<span>')
			.addClass('player-status-amount')
			.html(status.amount);
		const statusDiv = $('<div>')
			.addClass('player-status')
			.append(statusImage)
			.append(amountSpan);
		$('.player-statuses').append(statusDiv);
		// 状態変化モーダルの枠
		const modalImage = $('<img>')
			.attr('src', status.image);
		const modalName = $('<p>')
			.append(status.name)
			.append(modalImage);
		const modalDiv = $('<div>')
			.addClass('player-modal')
			.append(modalName)
			.append(status.effect.replace(/{X}/g, `<span>${status.amount}</span>`));
		$('.player-modals').append(modalDiv);
	});
}

/*******************************************************/
/* createOmenModalDom：技名とアイコンを見出しに表示し、本文は予兆の共通説明に統一する
/*******************************************************/
function createOmenModalDom(action, totalAttack){
	const modal = $('<div>').addClass('enemy-modal');
	// 予測不能時は技名・アイコンから行動を判別できないようにする。
	if(!action){
		modal.append($('<p>').text('予測不能'));
	} else if(action.name){
		const title = $('<p>').text(action.name);
		if(action.image){
			title.append($('<img>').attr({src: action.image, alt: ''}));
		}
		modal.append(title);
	}
	return modal.append(omenText(action, totalAttack));
}

/*******************************************************/
/* getOmenDamage：攻撃力補正後の1発のダメージと連撃回数を予兆に表示する
/*******************************************************/
function getOmenDamage(enemy){
	const action = enemy.currentStatus.nextAction;
	if(!action.damage){
		return '';
	}
	const damage = calcEnemyDamage(action.damage, enemy, playerStatus);
	return action.count > 1 ? `${damage}×${action.count}` : String(damage);
}

/*******************************************************/
/* updateSpireFacingDom：矛と盾の戦闘では中央のプレイヤーを正面の敵に向ける
/*******************************************************/
function updateSpireFacingDom(enemies){
	const spear = enemies.find(enemy => enemy.actionAlgorithm === 'actionSpireSpear');
	const right = spear && spear.currentStatus.remainHP > 0 &&
		!spear.currentStatus.status.some(item => item.id === buffStatus.backAttack.id);
	$('.battle-area').toggleClass('spire-battle', Boolean(spear)).toggleClass('face-right', Boolean(right));
}

/*******************************************************/
/* updateEnemyAreaDom：エネミーエリアを生成
/*******************************************************/
function updateEnemyAreaDom(argEnemies, omenFlag = false){
	updateSpireFacingDom(argEnemies);
	console.log('updateEnemyAreaDom');
	$('.enemies-area').html('');
	argEnemies.forEach((enemy) => {
		// 敵立ち絵要素
		const enemyImage = $('<img>')
			.attr('src', enemy.image);
		// 残りHP[enemy-hp-container]要素
		const remainHP = 100 * (enemy.currentStatus.remainHP / enemy.currentStatus.maxHP);
		const hpBerDiv = $('<div>')
			.addClass('enemy-hp-bar')
			.css('width', `${remainHP}%`);
		const hpParagraph = $('<p>')
			.html(`${enemy.currentStatus.remainHP}/${enemy.currentStatus.maxHP}`);
		const hpContainerInnerDiv = $('<div>')
			.addClass('enemy-hp-container-inner')
			.append(hpBerDiv)
			.append(hpParagraph);
		const hpContainerDiv = $('<div>')
			.addClass('enemy-hp-container')
			.append(hpContainerInnerDiv);
		if(enemy.currentStatus.block > 0){
			hpContainerDiv.addClass('block');
			const blockImage = $('<img>')
				.attr('src', 'images/status/block.png');
			const blockCountSpan = $('<span>')
				.addClass('enemy-block-count')
				.html(enemy.currentStatus.block);
			const blockInnerDiv = $('<div>')
				.addClass('enemy-block-inner')
				.append(blockImage)
				.append(blockCountSpan);
			const blockDiv = $('<div>')
				.addClass('enemy-block-container')
				.append(blockInnerDiv);
			hpContainerDiv
				.append(blockDiv);
		}
		// ステータス[status]の要素
		const statusesDiv = $('<div>')
			.addClass('statuses');
		// 状態変化モーダルの枠
		const modalsDiv = $('<div>')
			.addClass('enemy-modals');
		enemy.currentStatus.status.forEach((status) => {
			// ステータス[status]の要素
			const statusImage = $('<img>')
				.attr('src', status.image);
			const amountSpan = $('<span>')
				.addClass('amount')
				.html(status.amount);
			const statusDiv = $('<div>')
				.addClass('status')
				.append(statusImage)
				.append(amountSpan);
			statusesDiv.append(statusDiv);
			// 状態変化モーダルの枠
			const modalImage = $('<img>')
				.attr('src', status.image);
			const modalName = $('<p>')
				.append(status.name)
				.append(modalImage);
			const modalDiv = $('<div>')
				.addClass('enemy-modal')
				.append(modalName)
				.append(status.effect.replace(/{X}/g, `<span>${status.amount}</span>`));
			modalsDiv.append(modalDiv);
		});
		// 「enemy-area」要素
		const enemyAreaDiv = $('<div>')
			.attr('id', enemy.currentStatus.divId)
			.addClass('enemy-area')
			.addClass(enemy.size)
			.append(enemyImage)
			.append(hpContainerDiv)
			.append(statusesDiv)
			.append(modalsDiv);

		// 仮の立ち絵を共有する間も、画像の代替テキストとツールチップで個体を識別できるようにする。
		if(enemy.image === 'images/enemy/small/uinasu_dark.png'){
			enemyImage.attr('alt', enemy.name);
			enemyAreaDiv.attr('title', enemy.name);
		}
		if(enemy.actionAlgorithm === 'actionReptomancer'){
			enemyAreaDiv.addClass('reptomancer');
		}
		// 復活待機中の個体は攻撃対象にせず、残りターンだけ表示する。
		if(enemy.currentStatus.actionCount.revive){
			enemyAreaDiv.empty().addClass('reviving').text(`復活まで${enemy.currentStatus.actionCount.revive}ターン`);
			$('.enemies-area').append(enemyAreaDiv);
			return;
		}
		if(enemy.actionAlgorithm === 'actionGoblinKing'){
			enemyAreaDiv.addClass('goblin-king');
			enemyImage.attr('alt', enemy.name);
		}

		if(omenFlag || Object.keys(enemy.currentStatus.nextAction).length === 0){
			const action = ownedArtifact('energyNotOmen') ? null : enemy.currentStatus.nextAction;
			const totalAttack = action ? getOmenDamage(enemy) : '';
			modalsDiv.prepend(createOmenModalDom(action, totalAttack));

			// 頭上のアイコンと攻撃回数は予兆の説明欄とは別に表示する。
			const omenInnerDiv = $('<div>').addClass('omen-inner');
			if(action){
				omenInnerDiv.append($('<img>').attr('src', action.image));
				if(action.damage > 0){
					omenInnerDiv.append($('<div>').addClass('damage').text(totalAttack));
				}
			}
			enemyAreaDiv.append($('<div>').addClass('omen').append(omenInnerDiv));
		}
		// 別の敵の行動で再描画されても、分裂演出が終わった親を再表示しない。
		if(enemy.actionAlgorithm === 'actionTowerSlime'){
			enemyImage.attr('alt', enemy.name);
			enemyAreaDiv.attr('aria-label', enemy.name);
			enemyAreaDiv.addClass('tower-slime');
			if(enemy.currentStatus.actionCount.splitPending){
				enemyAreaDiv.css('visibility', 'hidden');
			}
		}
		if(enemy.isBoss || ['actionSpireShield', 'actionSpireSpear'].includes(enemy.actionAlgorithm) || (enemy.actionAlgorithm === 'actionMinotaur' && isMinion(enemy))){
			enemyImage.attr('alt', enemy.name);
			enemyAreaDiv.append($('<div>').addClass('boss-name').text(enemy.name));
		}
		$('.enemies-area').append(enemyAreaDiv);
		if(enemy.currentStatus.status.some(status => status.id === dead.id)){
			enemyAreaDiv.addClass('defeated');
		} else {
			enemyAreaDiv.click(enemy, (e) => {
				$('.enemy-area').removeClass('select');
				enemyAreaDiv.addClass('select');
				currentTarget = enemy;
				updateHandDom();
			});
		}
		$(`#${enemy.currentStatus.divId}`);
	});
}

/*******************************************************/
/* updateEnemyStatusDom：エネミーのステータス部を生成
/*******************************************************/
function updateEnemyStatusDom(argEnemies){
	updateSpireFacingDom(argEnemies);
	console.log('updateEnemyStatusDom');
	argEnemies.forEach((enemy) => {
		// 残りHP[enemy-hp-container]要素
		const hpContainerDiv =
			$(`#${enemy.currentStatus.divId}`).children('.enemy-hp-container');
		hpContainerDiv.html('');
		const remainHP = 100 * (enemy.currentStatus.remainHP / enemy.currentStatus.maxHP);
		const hpBerDiv = $('<div>')
			.addClass('enemy-hp-bar')
			.css('width', `${remainHP}%`);
		const hpParagraph = $('<p>')
			.html(`${enemy.currentStatus.remainHP}/${enemy.currentStatus.maxHP}`);
		const hpContainerInnerDiv = $('<div>')
			.addClass('enemy-hp-container-inner')
			.append(hpBerDiv)
			.append(hpParagraph);
		hpContainerDiv.append(hpContainerInnerDiv);
		if(enemy.currentStatus.block > 0){
			hpContainerDiv.addClass('block');
			const blockImage = $('<img>')
				.attr('src', 'images/status/block.png');
			const blockCountSpan = $('<span>')
				.addClass('enemy-block-count')
				.html(enemy.currentStatus.block);
			const blockInnerDiv = $('<div>')
				.addClass('enemy-block-inner')
				.append(blockImage)
				.append(blockCountSpan);
			const blockDiv = $('<div>')
				.addClass('enemy-block-container')
				.append(blockInnerDiv);
			hpContainerDiv
				.append(blockDiv);
		}
		// ステータス[status]の要素
		const statusesDiv =
			$(`#${enemy.currentStatus.divId}`).children('.statuses');
		statusesDiv.html('');
		// 状態変化モーダルの枠
		const modalsDiv =
			$(`#${enemy.currentStatus.divId}`).children('.enemy-modals');
		modalsDiv.html('');
		const action = ownedArtifact('energyNotOmen') ? null : enemy.currentStatus.nextAction;
		const totalAttack = action ? getOmenDamage(enemy) : '';
		if(action?.damage && $('.battle-area').hasClass('spire-battle')){
			$(`#${enemy.currentStatus.divId} .omen .damage`).text(totalAttack);
		}
		modalsDiv.append(createOmenModalDom(action, totalAttack));
		enemy.currentStatus.status.forEach((status) => {
			// ステータス[status]の要素
			const statusImage = $('<img>')
				.attr('src', status.image);
			const amountSpan = $('<span>')
				.addClass('amount')
				.html(status.amount);
			const statusDiv = $('<div>')
				.addClass('status')
				.append(statusImage)
				.append(amountSpan);
			statusesDiv.append(statusDiv);
			// 状態変化モーダルの枠
			const modalImage = $('<img>')
				.attr('src', status.image);
			const modalName = $('<p>')
				.append(status.name)
				.append(modalImage);
			const modalDiv = $('<div>')
				.addClass('enemy-modal')
				.append(modalName)
				.append(status.effect.replace(/{X}/g, `<span>${status.amount}</span>`));
			modalsDiv.append(modalDiv);
		});
	});
}

/*******************************************************/
/* fadeInEnemyOmenDom：予兆アイコンを生成しフェードイン
/*******************************************************/
function fadeInEnemyOmenDom(){
	currentEnemies.forEach((enemy) => {
		// 予測攻撃[omen]の要素
		const nextActionImage = $('<img>')
			.attr('src', enemy.currentStatus.nextAction.image);
		const omenInnerDiv = $('<div>')
			.addClass('omen-inner')
			.append(nextActionImage);
		if(enemy.currentStatus.nextAction.damage > 0){
			const damageDiv = $('<div>')
				.addClass('damage')
				.html(getOmenDamage(enemy));
			omenInnerDiv.append(damageDiv);
		}
		const omenDiv = $('<div>')
			.css('opacity', 0)
			.addClass('omen')
			.append(omenInnerDiv);
		$(`#${enemy.currentStatus.divId}`).append(omenDiv);

		omenDiv.animate({opacity: '1'}, omenFadeInWaitTime, 'easeInQuart');
	});
}

/*******************************************************/
/* fadeOutEnemyOmenDom：予兆アイコンをフェードアウト
/*******************************************************/
function fadeOutEnemyOmenDom(enemy){
	// 予測攻撃[omen]の要素
	$(`#${enemy.currentStatus.divId}`).children('.omen')
		.animate({
			opacity: '0',
			top: '50px'
		}, omenFadeOutWaitTime, 'linear');

}

/*******************************************************/
/* openHandDecideArea：手札を選択する画面のDOM生成
/*******************************************************/
function openHandDecideArea(){
	$('.black-back-area').addClass('active');
	$('.hand-decide-area').addClass('active');
	$('.hand-area').addClass('front');
}

/*******************************************************/
/* closeHandDecideArea：手札を選択する画面のDOM終了
/*******************************************************/
function closeHandDecideArea(){
	$('.black-back-area').removeClass('active');
	$('.hand-decide-area').removeClass('active');
	$('.hand-area').removeClass('front');
	$('.hand-card').removeClass('select');
	$('.hand-enhance-area').addClass('hidden');
}

/*******************************************************/
/* updateHandDecideTitleDom：手札選択画面の案内を更新する
/*******************************************************/
function updateHandDecideTitleDom(text){
	$('.hand-decide-title').html(text);
}

/*******************************************************/
/* updateReturnDecideTitleDom：カードの移動先や選択条件を案内する
/*******************************************************/
function updateReturnDecideTitleDom(text){
	$('.return-decide-title').html(text);
}

/*******************************************************/
/* updateHandDom：現在の手札から表示とクリック処理を作り直す
/*******************************************************/
function updateHandDom(){
	console.log('updateHandDom');
	$('.hand-area').html('');
	myHand.forEach((hand) => {
		const handCardDiv = createCardDom(hand);
		handCardDiv
			.attr('id', `hand-card${hand.id}`)
			.addClass('hand-card')
			// 手札クリック時の処理登録
			.click(hand, () => {
				clickHandProcess(handCardDiv, hand);
			});
		$('.hand-area').append(handCardDiv);
	});
}

/*******************************************************/
/* hiddenHandDom：手札表示を消去する
/*******************************************************/
function hiddenHandDom(){
	$('.hand-area').html('');
}

/*******************************************************/
/* createDeckListDom：デッキ一覧のDOM生成
/*******************************************************/
function createDeckListDom(){
	$('.list-back-area').addClass('active');
	$('.list-area').addClass('active');
	$('.card-list').html('');
	const copyDeck = deepCopyCardList(myDeck);
	const eye = ownedArtifact('eye');
	if(!eye){
		copyDeck.sort((a, b) => {
			return a.No > b.No ? 1 : -1;
		});
	}
	copyDeck.forEach((card) => {
		const deckCardDiv = createCardDom(card);
		deckCardDiv
			.addClass('show-card');
		$('.card-list').append(deckCardDiv);
	});
}

/*******************************************************/
/* createTrashListDom：捨て札一覧のDOM生成
/*******************************************************/
function createTrashListDom(){
	$('.list-back-area').addClass('active');
	$('.list-area').addClass('active');
	$('.card-list').html('');
	myTrash.forEach((card) => {
		const trashCardDiv = createCardDom(card);
		trashCardDiv
			.addClass('show-card');
		$('.card-list').append(trashCardDiv);
	});
}

/*******************************************************/
/* createDiscardListDom：廃棄札一覧のDOM生成
/*******************************************************/
function createDiscardListDom(){
	$('.list-back-area').addClass('active');
	$('.list-area').addClass('active');
	$('.card-list').html('');
	discard.forEach((card) => {
		const discardCardDiv = createCardDom(card);
		discardCardDiv
			.addClass('show-card');
		$('.card-list').append(discardCardDiv);
	});
}

/*******************************************************/
/* createSearchListDom：カード効果で山札から選べる候補を表示する
/*******************************************************/
function createSearchListDom(){
	$('.return-card-list').html('');
	const copyDeck = deepCopyCardList(myDeck);
	copyDeck.sort((a, b) => {
		return a.No > b.No ? 1 : -1;
	});
	copyDeck.forEach((card) => {
		const searchCardDiv = createCardDom(card);
		searchCardDiv
			.attr('id', `deck-card${card.id}`)
			.addClass('show-card')
			.click(card, () => {
				console.log(searchCardDiv);
				clickDeckCardProcess(searchCardDiv, card);
			});
		$('.return-card-list').append(searchCardDiv);
	});
}

/*******************************************************/
/* createRestoreListDom：捨て札一覧のDOM生成(カード効果用)
/*******************************************************/
function createRestoreListDom(){
	$('.return-card-list').html('');
	myTrash.forEach((card) => {
		const restoreCardDiv = createCardDom(card);
		restoreCardDiv
			.attr('id', `trash-card${card.id}`)
			.addClass('show-card')
			.click(card, () => {
				clickTrashCardProcess(restoreCardDiv, card);
			});
		$('.return-card-list').append(restoreCardDiv);
	});
}

/*******************************************************/
/* createReuseListDom：廃棄札一覧のDOM生成(カード効果用)
/*******************************************************/
function createReuseListDom(){
	$('.return-card-list').html('');
	discard.forEach((card) => {
		const reuseCardDiv = createCardDom(card);
		reuseCardDiv
			.attr('id', `discard-card${card.id}`)
			.addClass('show-card')
			.click(card, () => {
				clickDiscardCardProcess(reuseCardDiv, card);
			});
		$('.return-card-list').append(reuseCardDiv);
	});
}

/*******************************************************/
/* updateEnhanceTitleDom：カード強化UIのDOM生成
/*******************************************************/
function updateEnhanceTitleDom(text){
	$('.enhance-title').html(text);
}

/*******************************************************/
/* updateChoiceDecideTitleDom：候補から選ぶカードの案内を更新する
/*******************************************************/
function updateChoiceDecideTitleDom(text){
	$('.choice-decide-title').html(text);
}

/*******************************************************/
/* createChoiceExclusiveCardDom：専用カードの選択候補を表示する
/*******************************************************/
function createChoiceExclusiveCardDom(){
	console.log('createChoiceExclusiveCardDom');
	let selectCards = [];
	const lastSelectCards = getLocalStorage(keyContinueChoice);

	$('.choice-card-list').html('');
	if(lastSelectCards){
		selectCards = lastSelectCards;
	} else {
		const selectChara = getLocalStorage(keySelectChara);
		let selectCardList = [];
		if(selectChara){
			$('.name-space').html(selectChara);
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
		selectCards = shuffleArray(selectCardList)
			.filter((card) =>
				card.rarity === rarity.common ||
			card.rarity === rarity.uncommon ||
			card.rarity === rarity.rare
			).slice(0, 3);
		setLocalStorage(keyContinueChoice, selectCards);
	}
	console.log(selectCards);
	selectCards.forEach((card) => {
		const selectCardDiv = createCardDom(card);
		selectCardDiv
			.addClass('select-card')
			.click(card, () => {
				GetChoiceCardAndCostDown(card);
			});
		$('.choice-card-list').append(selectCardDiv);
	});

}

/*******************************************************/
/* createChoiceCommonCardDom：共通カードの選択候補を表示する
/*******************************************************/
function createChoiceCommonCardDom(){
	console.log('createChoiceCommonCardDom');
	let selectCards = [];
	const lastSelectCards = getLocalStorage(keyContinueChoice);

	$('.choice-card-list').html('');
	if(lastSelectCards){
		selectCards = lastSelectCards;
	} else {
		const selectCardList = Object.values(commonCardList)
			.filter((card) =>
				card.rarity === rarity.common ||
			card.rarity === rarity.uncommon ||
			card.rarity === rarity.rare
			);
		selectCards = shuffleArray(selectCardList).slice(0, 3);
		setLocalStorage(keyContinueChoice, selectCards);
	}
	console.log(selectCards);
	selectCards.forEach((card) => {
		const selectCardDiv = createCardDom(card);
		selectCardDiv
			.addClass('select-card')
			.click(card, () => {
				GetChoiceCard(card);
			});
		$('.choice-card-list').append(selectCardDiv);
	});

}

/*******************************************************/
/* disabledMyHand：手札のdisabled化
/*******************************************************/
function disabledMyHand(flag){
	return $('.hand-area').prop('disabled', flag);
}

/*******************************************************/
/* disabledEndBtn：「ターン終了」ボタンのdisabled化
/*******************************************************/
function disabledEndBtn(flag){
	if(flag){
		$('.end-btn').off();
	} else {
		$('.end-btn').off();
		$('.end-btn').click(requestEndTurn);
	}
	return $('.end-btn').prop('disabled', flag);
}

/*******************************************************/
/* decideEnhanceCardDom：強化するカードの選択UIのDOM表示
/*******************************************************/
function decideEnhanceCardDom(card){
	updateEnhanceTitleDom('この武器を強化しますか。');
	$('.enhance-content').addClass('hidden');
	$('.enhance-decide-content').removeClass('hidden');
	$('.enhance-decide-content').html('');
	$('.enhance-btn-area').addClass('active');
	// 強化元のカード表示
	const enhanceCardDiv = createCardDom(card);
	enhanceCardDiv
		.addClass('enhance-decide-card')
		.addClass('before');
	$('.enhance-decide-content').append(enhanceCardDiv);
	// 矢印
	const arrowIcon = $('<i>')
		.addClass('arrow-icon')
		.addClass('fa-solid')
		.addClass('fa-angles-right');
	$('.enhance-decide-content').append(arrowIcon);
	// 強化後のカードを表示
	let enhancedCard;
	if(card.class === cardClass.gran){
		enhancedCard = granEnhancedCardList[card.key];
	} else if(card.class === cardClass.djeeta){
		enhancedCard = djeetaEnhancedCardList[card.key];
	} else if(card.class === cardClass.common){
		enhancedCard = getReadyUpgrade(card);
	}
	console.log(enhancedCard);
	const enhancedCardDiv = createCardDom(enhancedCard);
	enhancedCardDiv
		.addClass('enhance-decide-card')
		.addClass('after');
	$('.enhance-decide-content').append(enhancedCardDiv);

	$('.enhance-cancel-btn').off();
	$('.enhance-btn').off();
	$('.enhance-cancel-btn').click(() => {
		$('.enhance-content').removeClass('hidden');
		$('.enhance-decide-content').addClass('hidden');
		$('.enhance-btn-area').removeClass('active');
	});
	$('.enhance-btn').click(() => {
		$('.enhance-btn-area').removeClass('active');
		exchangeEnhancedCard(card, enhancedCard);
	});
}

/*******************************************************/
/* selectEnhanceCardDom：強化するカードの選択UIのDOM表示(カード効果)
/*******************************************************/
function selectEnhanceCardDom(card){
	$('.hand-enhance-area').html('');
	// 強化元のカード表示
	const enhanceCardDiv = createCardDom(card);
	enhanceCardDiv
		.addClass('enhance-decide-card')
		.addClass('before');
	$('.hand-enhance-area').append(enhanceCardDiv);
	// 矢印
	const arrowIcon = $('<i>')
		.addClass('fa-solid')
		.addClass('fa-angles-right');
	$('.hand-enhance-area').append(arrowIcon);
	// 強化後のカードを表示
	const enhancedCard = granEnhancedCardList[card.key];
	const enhancedCardDiv = createCardDom(enhancedCard);
	enhancedCardDiv
		.addClass('enhance-decide-card')
		.addClass('after')
		// 手札クリック時の処理登録
		.click(enhancedCard, () => {
			decideEnhanceCardDom(enhancedCard);
		});
	$('.hand-enhance-area').append(enhancedCardDiv);
}

/***************************************************************************************/
/* 戦闘報酬DOM作成処理
/***************************************************************************************/
/*******************************************************/
/* showGameClearDom：全階層の攻略後に戦闘結果の画面からタイトルへ案内する
/*******************************************************/
function showGameClearDom(){
	const cleared = getLocalStorage(keyContinueClearedTowers) ?? towerEnemyPools.length;
	const message = cleared === 3 ? '第3階層クリア！ 第4階層に進むにはルビーとサファイアの鍵が必要です。' : `全${cleared}階層をクリアしました！`;
	$('.result-title').text('GAME CLEAR');
	$('.result-content').empty().append(
		$('<h2>').text(message),
		$('<p>').text(`戦闘回数　${battleCount}回`)
	);
	$('.skip-btn').off('click').one('click', () => {
		window.location.replace('index.html');
	}).children('p').text('タイトルへ');
	$('.result-modal').addClass('active');
}

/*******************************************************/
/* updateResultContentDom：報酬部分のDOM生成
/*******************************************************/
function updateResultContentDom(){
	let rewardFlag = false;
	$('.result-content').html('');
	rewards.forEach((reward) => {
		if(reward.getFlag){
			switch(reward.type){
				case rewardType.potion:
					potionRewardDom(reward);
					break;
				case rewardType.money:
					moneyRewardDom(reward);
					break;
				case rewardType.card:
					cardRewardDom(reward);
					break;
				case rewardType.artifact:
					artifactRewardDom(reward);
					// 宝箱の通常枠と鍵で同じ取得フラグを使い、追加報酬には影響させない。
					if(reward.keyChoice && !getLocalStorage(keyContinueKeys)?.sapphire){
						$('<div>').addClass('reward').append($('<p>').text('サファイアの鍵（上の品との二択）'))
							.one('click', () => {
								const keys = getLocalStorage(keyContinueKeys) ?? {};
								reward.getFlag = false;
								setLocalStorage(keyContinueKeys, {...keys, sapphire: true});
								setLocalStorage(keyContinueReward, rewards);
								updateResultContentDom();
							}).appendTo('.result-content');
					}
					break;
				case rewardType.boss:
					artifactRewardForBossDom(reward);
					break;
				default:
					break;
			}
			rewardFlag = true;
		}
	});
	if(rewardFlag){
		$('.skip-btn').children('p').html('スキップ');
	} else {
		$('.skip-btn').children('p').html('進む');
	}
}

/*******************************************************/
/* moneyRewardDom：コイン報酬DOM生成
/*******************************************************/
function moneyRewardDom(money){
	// コイン報酬
	const rewardImage = $('<img>')
		.attr('src', 'images/information/money.png');
	const rewardParagraph = $('<p>')
		.html(`黄金の古紋 ${money.amount}枚`);
	const rewardDiv = $('<div>')
		.addClass('reward')
		.append(rewardImage)
		.append(rewardParagraph)
		.click(() => {
			getMoney(money.amount);
			rewardDiv.remove();
			money.getFlag = false;
			updateMoneyDom();
			updateResultContentDom();
			setLocalStorage(keyContinuePlayerStatus, playerStatus);
			setLocalStorage(keyContinueReward, rewards);
		});
	$('.result-content').append(rewardDiv);

}

/*******************************************************/
/* cardRewardDom：カード報酬DOM生成
/*******************************************************/
function cardRewardDom(rewardCards){
	// 武器報酬
	const rewardImage = $('<img>')
		.attr('src', 'images/information/card.png');
	const rewardParagraph = $('<p>')
		.html('武器を入手');
	const rewardDiv = $('<div>')
		.addClass('reward')
		.append(rewardImage)
		.append(rewardParagraph)
		.click(() => {
			selectCardRewardDom(rewardCards);
		});
	$('.result-content').append(rewardDiv);
}

/*******************************************************/
/* selectCardRewardDom：カード報酬選択関数
/*******************************************************/
function selectCardRewardDom(rewardCards){
	$('.select-cards-area').html('');
	$('.select-skip').html('');
	console.log(rewardCards);
	rewardCards.amount.forEach((card) => {
		const selectCardDiv = createCardDom(card);
		selectCardDiv
			.addClass('select-card')
			.click(card, () => {
				addCardToOriginalDeck(card);
				rewardCards.getFlag = false;
				setupOriginalDeckBtnDom();
				setLocalStorage(keyContinueOriginalDeck, myOriginalDeck);
				setLocalStorage(keyContinueReward, rewards);
				updateResultContentDom();
				$('.card-select').removeClass('active');
			});
		$('.select-cards-area').append(selectCardDiv);
	});
	const btnImage = $('<img>')
		.attr('src', 'images/btn2.png');
	const skipParagraph = $('<p>')
		.html('スキップ');
	const selectSkipBtnDiv = $('<div>')
		.addClass('select-skip-btn')
		.append(btnImage)
		.append(skipParagraph)
		.click((e) => {
			updateResultContentDom();
			$('.card-select').removeClass('active');
		});
	$('.select-skip').append(selectSkipBtnDiv);
	const skipBonus = ownedArtifact('skipBonus');
	if(skipBonus){
		const bonusBtnImage = $('<img>')
			.attr('src', 'images/btn2.png');
		const bonusParagraph = $('<p>')
			.html('MaxHP+2');
		const selectBonusBtnDiv = $('<div>')
			.addClass('select-skip-btn')
			.append(bonusBtnImage)
			.append(bonusParagraph)
			.click((e) => {
				playerStatus.maxHP += 2;
				recoveryHP(2);
				updateHPDom();
				rewardCards.getFlag = false;
				setLocalStorage(keyContinueReward, rewards);
				setLocalStorage(keyContinuePlayerStatus, playerStatus);
				updateResultContentDom();
				$('.card-select').removeClass('active');
			});
		$('.select-skip').append(selectBonusBtnDiv);
	}
	$('.card-select').addClass('active');
}

/*******************************************************/
/* selectCardRewardForArtifactDom：カード報酬選択関数(アーティファクト用)
/*******************************************************/
function selectCardRewardForArtifactDom(rewardCards){
	$('.select-cards-area').html('');
	$('.select-skip').html('');
	console.log(rewardCards);
	rewardCards.amount.forEach((card) => {
		const selectCardDiv = createCardDom(card);
		selectCardDiv
			.addClass('select-card')
			.click(card, () => {
				addCardToOriginalDeck(card);
				rewardCards.getFlag = false;
				setupOriginalDeckBtnDom();
				removeLocalStorage(keyContinueReward);
				$('.result-modal').removeClass('active');
				$('.card-select').removeClass('active');
			});
		$('.select-cards-area').append(selectCardDiv);
	});
	const btnImage = $('<img>')
		.attr('src', 'images/btn2.png');
	const skipParagraph = $('<p>')
		.html('スキップ');
	const selectSkipBtnDiv = $('<div>')
		.addClass('select-skip-btn')
		.append(btnImage)
		.append(skipParagraph)
		.click((e) => {
			removeLocalStorage(keyContinueReward);
			$('.result-modal').removeClass('active');
			$('.card-select').removeClass('active');
		});
	$('.select-skip').append(selectSkipBtnDiv);
	const skipBonus = ownedArtifact('skipBonus');
	if(skipBonus){
		const bonusBtnImage = $('<img>')
			.attr('src', 'images/btn2.png');
		const bonusParagraph = $('<p>')
			.html('MaxHP+2');
		const selectBonusBtnDiv = $('<div>')
			.addClass('select-skip-btn')
			.append(bonusBtnImage)
			.append(bonusParagraph)
			.click((e) => {
				playerStatus.maxHP += 2;
				recoveryHP(2);
				updateHPDom();
				rewardCards.getFlag = false;
				setLocalStorage(keyContinueReward, rewards);
				setLocalStorage(keyContinuePlayerStatus, playerStatus);
				updateResultContentDom();
				removeLocalStorage(keyContinueReward);
				$('.result-modal').removeClass('active');
				$('.card-select').removeClass('active');
			});
		$('.select-skip').append(selectBonusBtnDiv);
	}
	$('.card-select').addClass('active');
}

/*******************************************************/
/* artifactRewardDom：アーティファクト報酬DOM生成
/*******************************************************/
function artifactRewardDom(rewardArtifact){
	console.log(rewardArtifact);
	// アーティファクト報酬
	const rewardImage = $('<img>')
		.attr('src', rewardArtifact.amount.image);
	const rewardParagraph = $('<p>')
		.html(rewardArtifact.amount.name);
	const rewardDiv = $('<div>')
		.addClass('reward')
		.append(rewardImage)
		.append(rewardParagraph)
		.click(() => {
			getArtifact(rewardArtifact.amount);
			rewardDiv.remove();
			rewardArtifact.getFlag = false;
			updateArtifactDom();
			updateResultContentDom();
			setLocalStorage(keyContinueOriginalDeck, myOriginalDeck);
			setLocalStorage(keyContinueArtifact, myArtifacts);
			setLocalStorage(keyContinueReward, rewards);
		});
	$('.result-content').append(rewardDiv);
}

/*******************************************************/
/* artifactRewardForBossDom：アーティファクト報酬DOM生成(ボス用)
/*******************************************************/
function artifactRewardForBossDom(rewardArtifacts){
	// 武器報酬
	const rewardImage = $('<img>')
		.attr('src', 'images/information/card.png');
	const rewardParagraph = $('<p>')
		.html('アーティファクトを入手');
	const rewardDiv = $('<div>')
		.addClass('reward')
		.append(rewardImage)
		.append(rewardParagraph)
		.click(() => {
			selectArtifactRewardDom(rewardArtifacts);
		});
	$('.result-content').append(rewardDiv);
}

/*******************************************************/
/* selectArtifactRewardDom：アーティファクト報酬選択関数(ボス用)
/*******************************************************/
function selectArtifactRewardDom(rewardArtifacts){
	$('.select-artifacts-area').html('');
	$('.artifact-select-skip').html('');
	console.log(rewardArtifacts);
	rewardArtifacts.amount.forEach((artifact) => {
		const selectCardDiv = createArtifactDom(artifact);
		selectCardDiv
			.click(() => {
				getArtifact(artifact);
				rewardArtifacts.getFlag = false;
				updateArtifactDom();
				setLocalStorage(keyContinueArtifact, myArtifacts);
				setLocalStorage(keyContinueReward, rewards);
				updateResultContentDom();
				$('.artifact-select').removeClass('active');
				$('.result-modal-body').removeClass('hidden');
			});
		$('.select-artifacts-area').append(selectCardDiv);
	});
	const btnImage = $('<img>')
		.attr('src', 'images/btn2.png');
	const skipParagraph = $('<p>')
		.html('スキップ');
	const selectSkipBtnDiv = $('<div>')
		.addClass('artifact-select-skip-btn')
		.append(btnImage)
		.append(skipParagraph)
		.click((e) => {
			updateResultContentDom();
			$('.artifact-select').removeClass('active');
			$('.result-modal-body').removeClass('hidden');
		});
	$('.artifact-select-skip').append(selectSkipBtnDiv);
	$('.result-modal-body').addClass('hidden');
	$('.artifact-select').addClass('active');
}

/*******************************************************/
/* renderCardPanel：指定したカード一覧を定義順に描画する
/*******************************************************/
function renderCardPanel(selector, cards){
	const panel = $(selector);
	panel.html('');
	Object.values(cards).forEach((card) => {
		panel.append(createCardDom(card).addClass('show-card'));
	});
}

/*******************************************************/
/* showDefeatDom：戦場を暗くし、敗北演出から戦績とタイトルへの導線を表示する
/*******************************************************/
function showDefeatDom(){
	const dialog = $('.defeat-dialog')[0];
	if(dialog.open){
		return;
	}
	const locationOnMap = getLocalStorage(keyContinueCurrentMap) ?? currentMap;
	const character = getLocalStorage(keySelectChara);
	$('body').addClass('battle-lost');
	updateHPDom();
	showFallenPlayerDom(character);
	$('.defeat-floor').text(Number.isInteger(locationOnMap.row) ? `${(getLocalStorage(keyContinueMap)?.length ?? initialMap.row) - locationOnMap.row}階` : '―');
	$('.defeat-battles').text(`${battleCount}回`);
	$('.defeat-cards').text(`${myOriginalDeck.length}枚`);
	$('.defeat-artifacts').text(`${myArtifacts.length}個`);
	$('.defeat-gold').text(playerStatus.money.toLocaleString('ja-JP'));

	// Escで戦闘に戻れないようにし、戦績を表示した後の操作だけでタイトルへ戻す。
	dialog.addEventListener('cancel', (event) => event.preventDefault());
	$('.defeat-next').one('click', (event) => {
		$(dialog).addClass('show-record');
		$('.defeat-record').prop('hidden', false);
		$(event.currentTarget).text('タイトルへ').one('click', () => {
			window.location.replace('index.html');
		});
	});
	dialog.showModal();
}

/*******************************************************/
/* showFallenPlayerDom：主人公に合わせた敗北時のGIFを戦場に表示する
/*******************************************************/
function showFallenPlayerDom(character){
	const imagePath = character === selectCharacter.gran.name
		? 'images/gifs/gran_down.gif'
		: 'images/gifs/djeeta_down.gif';
	// 通常の立ち絵が更新されても再生を保つため、戦場に独立した画像を置く。
	const sprite = $('<img>')
		.attr('src', imagePath)
		.attr('alt', `力尽きた${character}`);
	$('<div>').addClass('fallen-player').append(sprite).appendTo('.battle-area');
}

/*******************************************************/
/* createPotionIconDom：用意済みの画像を優先し、未設定の種類と空き枠には従来の瓶を表示する
/*******************************************************/
function createPotionIconDom(key){
	const icon = $('<span>').addClass('potion-icon').attr('aria-hidden', 'true');
	if(key){
		const item = potionList[key];
		if(item.image){
			const image = $('<img>').attr({src: item.image, alt: ''});
			return icon.addClass('potion-image').append(image);
		}
		const hue = (Object.keys(potionList).indexOf(key) * 137 + 350) % 360;
		icon.css('--liquid', `hsl(${hue} 78% 44%)`).text(item.name[0]);
	}
	return icon;
}

/*******************************************************/
/* getPotionText：図鑑は基本値、戦闘画面は倍率を反映した効果を表示する
/*******************************************************/
function getPotionText(key, base = false){
	const item = potionList[key];
	return item.effect.replace('{n}', base ? item.amount : getPotionAmount(key));
}

/*******************************************************/
/* openPotionDom：ポーションの一覧や選択を最前面で開き、背後の操作を防ぐ
/*******************************************************/
function openPotionDom(title){
	const dialog = $('.potion-dialog').empty();
	dialog.append($('<h2>').text(title));
	if(!dialog[0].open){
		dialog[0].showModal();
	}
	return dialog;
}

/*******************************************************/
/* closePotionDom：選択を確定する前に閉じた場合は何も消費しない
/*******************************************************/
function closePotionDom(){
	$('.potion-dialog')[0].close();
}

/*******************************************************/
/* potionButton：ポーション選択用のボタンを生成する
/*******************************************************/
function potionButton(text, action){
	return $('<button type="button">').text(text).on('click', action);
}

/*******************************************************/
/* updatePotionDom：ヘッダーの空き枠と所持品を更新する
/*******************************************************/
function updatePotionDom(){
	const bar = $('.potion-bar').empty();
	potionSlots.forEach((key, i) => {
		const title = key ? potionList[key].name + '　' + getPotionText(key) : '空き枠';
		potionButton('', () => showPotionDom(i)).attr({title, 'aria-label': title})
			.prop('disabled', !key).append(createPotionIconDom(key)).appendTo(bar);
	});
}

/*******************************************************/
/* showPotionDom：所持ポーションの使用可否を示し、廃棄は確認を挟む
/*******************************************************/
function showPotionDom(i){
	const key = potionSlots[i];
	const item = potionList[key];
	const dialog = openPotionDom(item.name);
	const actions = $('<div class="potion-actions">');
	dialog.append(createPotionIconDom(key), $('<p>').text(getPotionText(key)), actions);
	const use = potionButton('使う', () => {
		if(item.mode === 'target'){
			const targets = openPotionDom('対象を選択');
			currentEnemies.forEach((enemy, index) => {
				if(enemy.currentStatus.remainHP > 0){
					targets.append(potionButton(`${index + 1}. ${enemy.name}　HP ${enemy.currentStatus.remainHP}`, () => {
						closePotionDom();
						usePotion(i, key, enemy);
					}));
				}
			});
			targets.append(potionButton('戻る', () => showPotionDom(i)));
		} else if(item.mode === 'discover' || item.mode === 'select'){
			selectPotionCardsDom(i, key);
		} else {
			closePotionDom();
			usePotion(i, key);
			$('.room-event').trigger('potionchange');
		}
	});
	if(!canUsePotion(key)){
		use.prop('disabled', true).text(item.mode === 'auto' ? '自動発動' : '使用不可');
	}
	actions.append(use, potionButton('捨てる', () => {
		openPotionDom(item.name + 'を捨てますか？').append(
			potionButton('捨てる', () => {
				potionSlots[i] = null;
				delete potionChoices[i];
				savePotions();
				closePotionDom();
				$('.room-event').trigger('potionchange');
			}), potionButton('戻る', () => showPotionDom(i))
		);
	}), potionButton('閉じる', closePotionDom));
}

/*******************************************************/
/* selectPotionCardsDom：ランダムな候補は枠ごとに保存し、キャンセルや再読み込みによる引き直しを防ぐ
/*******************************************************/
function selectPotionCardsDom(i, key){
	const discover = potionList[key].mode === 'discover';
	const memory = key === 'memory';
	let cards = memory ? myTrash : myHand;
	if(discover){
		const character = getLocalStorage(keySelectChara);
		const pool = key === 'colorless' ? commonCardList :
			(character === selectCharacter.gran.name ? granCardList : djeetaCardList);
		const candidates = Object.values(pool).filter(card => card.rarity !== rarity.starter &&
			(key === 'colorless' || card.type === type[key]));
		potionChoices[i] ??= shuffleArray(candidates).slice(0, 3);
		cards = potionChoices[i];
		savePotions();
	}
	const limit = memory ? Math.min(getPotionAmount(key), maxHandCardNum - myHand.length) : cards.length;
	const selected = new Set();
	const dialog = openPotionDom(potionList[key].name);
	const list = $('<div class="potion-cards">');
	const confirm = potionButton('決定', () => {
		closePotionDom();
		usePotion(i, key, [...selected]);
	}).prop('disabled', true);
	dialog.append($('<p>').text(getPotionText(key)), list);
	cards.forEach((card, index) => {
		const button = potionButton('', () => {
			if(discover){
				closePotionDom();
				usePotion(i, key, card);
				return;
			}
			if(selected.has(index)){
				selected.delete(index);
			} else if(selected.size < limit){
				selected.add(index);
			}
			button.toggleClass('picked', selected.has(index));
			confirm.prop('disabled', !selected.size).text(`決定（${selected.size}枚）`);
		});
		list.append(button.append(createCardDom(card)));
	});
	if(!discover){
		dialog.append(confirm);
	}
	dialog.append(potionButton('戻る', () => showPotionDom(i)));
}

/*******************************************************/
/* choosePotionSlotDom：調合などの候補から選んだポーションの受け取り先を確認する
/*******************************************************/
function choosePotionSlotDom(key, accept, cancel = closePotionDom){
	const dialog = openPotionDom(potionList[key].name);
	dialog.append(createPotionIconDom(key), $('<p>').text(getPotionText(key)));
	if(ownedArtifact('energyNoPotion')){
		dialog.append($('<p>').text('炎金環のため入手できません。'));
	} else if(potionSlots.includes(null)){
		dialog.append(potionButton('受け取る', () => {
			closePotionDom();
			accept(potionSlots.indexOf(null));
		}));
	} else {
		dialog.append($('<p>').text('枠がいっぱいです。捨てて入れ替えるポーションを選んでください。'));
		potionSlots.forEach((held, i) => {
			dialog.append(potionButton(potionList[held].name + 'と交換', () => {
				closePotionDom();
				accept(i);
			}).attr('title', getPotionText(held)));
		});
	}
	dialog.append(potionButton('戻る', cancel));
}

/*******************************************************/
/* showPotionOffersDom：調合した候補から残すポーションを選ぶ
/*******************************************************/
function showPotionOffersDom(){
	const dialog = openPotionDom('ポーションを選択');
	dialog.append($('<p>').text('所持中　' + potionSlots.map(key => key ? potionList[key].name : '空き').join(' / ')));
	potionOffers.forEach((key, index) => {
		dialog.append(potionButton(potionList[key].name, () => {
			choosePotionSlotDom(key, slot => {
				potionOffers.splice(index, 1);
				takePotion(key, slot);
				if(potionOffers.length){
					showPotionOffersDom();
				}
			}, showPotionOffersDom);
		}).attr('title', getPotionText(key)));
	});
	dialog.append(potionButton('残りを見送る', () => {
		potionOffers = [];
		savePotions();
		closePotionDom();
	}));
}

/*******************************************************/
/* showPotionWarningDom：戦闘報酬とショップでポーションを入手できない理由を表示する
/*******************************************************/
function showPotionWarningDom(){
	const message = ownedArtifact('energyNoPotion') ? '炎金環のため入手できません。' : 'ポーションがいっぱいです。';
	openPotionDom(message).append(potionButton('閉じる', closePotionDom));
}

/*******************************************************/
/* potionRewardDom：戦闘報酬のポーションを受領後に一覧から除く
/*******************************************************/
function potionRewardDom(reward){
	const key = reward.amount;
	const item = potionList[key];
	const rewardImage = $('<img>').attr({src: item.image, alt: ''});
	const rewardParagraph = $('<p>').text(item.name);
	const button = potionButton('', () => {
		if(!reward.getFlag){
			return;
		}
		// 最初の空き枠に直接入れる。入手できなければ所持品と報酬をそのまま残す。
		if(!takePotion(key)){
			showPotionWarningDom();
			return;
		}
		reward.getFlag = false;
		setLocalStorage(keyContinueReward, rewards);
		updateResultContentDom();
	});
	button.addClass('reward potion-reward')
		.attr('title', getPotionText(key))
		.append(rewardImage, rewardParagraph);
	$('.result-content').append(button);
}

/*******************************************************/
/* showShopPotionsDom：ショップ下段の3枠に、現在の割引を反映した価格を表示する
/*******************************************************/
function showShopPotionsDom(lineup, wrapper){
	lineup.potions.forEach((item, i) => {
		if(!item.stock){
			return;
		}
		const key = item.key;
		const price = Math.floor(item.originPrice * (ownedArtifact('newArrival') ? 0.8 : 1) * (ownedArtifact('card') ? 0.5 : 1));
		const name = potionList[key].name;
		const effect = getPotionText(key);
		const shortage = price > playerStatus.money;
		const button = potionButton('', () => {
			if(!item.stock || playerStatus.money < price){
				return;
			}
			// 空き枠への追加に成功したときだけ、支払いと在庫の更新を行う。
			if(!takePotion(key)){
				showPotionWarningDom();
				return;
			}
			item.stock = false;
			payMoney(price);
			setLocalStorage(keyContinuePlayerStatus, playerStatus);
			setLocalStorage(keyContinueShopLineup, lineup);
			updateMoneyDom();
			shopCardList();
		}).attr('aria-label', `${name}　${effect}　${price}ゴールド`)
			.prop('disabled', shortage || !!ownedArtifact('energyNoPotion'));

		// 購入できない場合も詳細を確認できるように、説明はボタンの外側に置く。
		const detail = $('<div>').addClass('artifact-modal').append($('<p>').text(name), effect);
		const tooltip = $('<div>').addClass('artifact-modals').append(detail);
		const priceDom = createCardPrice(price, false).toggleClass('shop-shortage', shortage);
		button.addClass('shop-potion').append(createPotionIconDom(key), priceDom);
		wrapper.append($('<div>').addClass('shop-potion-slot')
			.css({gridRow: 2, gridColumn: i + 1}).append(button, tooltip));
	});
}

/*******************************************************/
/* showPotionCollectionDom：タイトル画面で全種類の基本効果と専用キャラクターを確認する
/*******************************************************/
function showPotionCollectionDom(){
	const items = Object.entries(potionList).map(([key, item]) => ({
		...item,
		dedicated: item.owner,
		effect: getPotionText(key, true),
	}));
	showItemCollectionDom('ポーション一覧', potionLabels, items);
}

/*******************************************************/
/* showItemCollectionDom：ポーションとアーティファクトを分類し、見出しと移動ボタンを作成する
/*******************************************************/
function showItemCollectionDom(title, labels, items){
	const dialog = openPotionDom(title).attr('aria-label', title);
	const header = $('<div>').addClass('catalog-header');
	header.append(dialog.children('h2'), potionButton('閉じる', closePotionDom));
	const navigation = $('<nav>').addClass('catalog-navigation').attr('aria-label', 'レアリティ');
	const list = $('<div>').addClass('item-catalog');
	dialog.append(header, navigation, list);

	// 定義順にかかわらず、見出しと移動ボタンは同じ順序で並べる。
	for(const [rarityKey, label] of Object.entries(labels)){
		const group = items.filter(item => item.rarity === rarityKey);
		if(!group.length){
			continue;
		}
		const section = $('<section>').appendTo(list);
		section.append($('<h3>').text(`${label}（${group.length}）`));
		const grid = $('<div>').addClass('catalog-grid').appendTo(section);
		group.forEach(item => grid.append(createCollectionItemDom(item)));
		navigation.append(potionButton(label, () => {
			list.scrollTop(section[0].offsetTop);
		}));
	}
}

/*******************************************************/
/* createCollectionItemDom：図鑑の画像、対象キャラクター、名前、基本効果を共通形式で表示する
/*******************************************************/
function createCollectionItemDom(item){
	const owner = selectCharacter[item.dedicated];
	const icon = $('<img>').attr({src: item.image, alt: ''});
	const heading = $('<div>').append(
		$('<small>').text(owner ? owner.name + '専用' : '共通'),
		$('<h4>').text(item.name)
	);
	return $('<article>').append(icon, heading, $('<p>').text(item.effect));
}

/*******************************************************/
/* showRoomCryDom：狂信者の仮面の雄叫びを戦闘開始時だけ表示する
/*******************************************************/
function showRoomCryDom(){
	const cry = $('<strong class="room-cry">カァー！</strong>').appendTo('.stage-area');
	cry.delay(1300).fadeOut(300, () => cry.remove());
}

/*******************************************************/
/* showRoomCodexDom：コーデックスの選択中はターンを止め、決定かスキップで一度だけ進める
/*******************************************************/
function showRoomCodexDom(cards, resume){
	if($('.room-codex').length){
		return;
	}
	const overlay = $('<div class="room-codex">').appendTo('body');
	const panel = $('<div class="room-panel">').appendTo(overlay);
	const finish = () => {
		overlay.remove();
		resume();
	};
	selectRoomCardsDom(panel, cards, 1, selected => {
		insertAbnormalCard(deepCopyCard(selected[0]));
		setLocalStorage(keyContinueDeck, myDeck);
		finish();
	}, finish, 'スキップ');
}

/*******************************************************/
/* renderRoomEventDom：イベントの状況と選択肢を表示し、再描画時は古いボタンごと破棄する
/*******************************************************/
function renderRoomEventDom(event, options){
	hiddenStageArea();
	$('.room-event').remove();
	const area = $('<section class="room-event">').appendTo('.stage-area');
	// 所持品や最大HPが変わったら、保存済みの抽選結果を使って選択肢を更新する。
	// カードを選択中の場合は選択を維持し、戻る時に再計算する。
	area.on('potionchange', () => {
		if(!event.done && !panel.hasClass('room-picker')){
			showRoomEvent(event);
		}
	});
	const scene = roomEvents[event.key];
	const landscape = new URL(battleArea['stage' + event.tower] ?? battleArea.stage1, document.baseURI);
	area.css('--room-landscape', 'url("' + landscape.href + '")');
	const panel = $('<div class="room-panel">').appendTo(area);
	const art = $('<div class="room-art">').appendTo(panel);
	$('<h2>').text(scene.name).appendTo(art);
	$('<div class="room-portrait">').append($('<img alt="">').attr('src', scene.image)).appendTo(art);
	const story = $('<div class="room-story">').appendTo(panel);
	$('<small>').text('第' + event.tower + '階層　／　' + event.floor + '階').appendTo(story);
	if(!event.done && !event.step){
		$('<p>').text(scene.text).appendTo(story);
	}
	if(event.log.length && (event.done || event.key !== 'match')){
		$('<p>').text(event.log.slice(-3).join('　›　')).appendTo(story);
	}
	if(event.done){
		$('<button>').text('塔へ上る').one('click', leaveRoomEvent).appendTo(story);
		return;
	}
	const match = event.key === 'match';
	if(match){
		$('<p>').text('同じ2枚を揃えると入手　残り' + (5 - event.step) + '回').appendTo(story);
	}
	const list = $('<div class="room-actions">').toggleClass('room-board', match).appendTo(story);
	for(const choice of options){
		const button = $('<button>').prop('disabled', !choice.enabled);
		// 全角空白で区切られた行動名と効果を読み分けやすくする。
		const [action, ...details] = choice.label.split('　');
		if(!match && details.length){
			$('<strong>').text('［' + action + '］').appendTo(button);
			$('<span>').text(details.join('　')).appendTo(button);
		} else {
			button.text(choice.label);
		}
		button.one('click', () => {
			if(choice.cards){
				selectRoomCardsDom(panel, choice.cards, choice.count, selected => resolveRoomChoice(event, choice, selected),
					() => showRoomEvent(event));
			} else {
				resolveRoomChoice(event, choice);
			}
		}).appendTo(list);
	}
}

/*******************************************************/
/* selectRoomCardsDom：既存のカード表示を使い、必要枚数が揃うまでは確定させない
/*******************************************************/
function selectRoomCardsDom(panel, cards, count, confirm, cancel, back = '戻る'){
	const selected = new Set();
	panel.empty().addClass('room-picker');
	const accept = $('<button>').text(count + '枚選んで決定').prop('disabled', true).one('click', () => confirm([...selected]));
	$('<div>').append($('<button>').text(back).one('click', cancel), accept).appendTo(panel);
	const list = $('<div class="room-cards">').appendTo(panel);
	for(const item of cards){
		const button = $('<button>').append(createCardDom(item).addClass('show-card')).appendTo(list);
		button.on('click', () => {
			if(selected.has(item)){
				selected.delete(item);
			} else if(selected.size < count){
				selected.add(item);
			}
			button.toggleClass('selected', selected.has(item));
			accept.prop('disabled', selected.size !== count);
		});
	}
}
