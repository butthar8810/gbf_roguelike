// 休憩、ショップ、宝箱の進行と報酬処理

// イベントの出現階層。履歴には表示名ではなく識別子を保存する。
const roomEvents = {
	wall: {image: 'images/enemy/tall/Golem_RockGolem.png', name: '生きている壁', towers: [1], text: '壁の奥から鼓動が聞こえる。手を当てると、三つの扉が浮かび上がった。'},
	goop: {image: 'images/artifact/OminousGoblet.png', name: '一面の堆積物', towers: [1], text: '足元の泥に金貨が光る。引き返すにも、腰の袋が泥に沈みかけている。'},
	idol: {image: 'images/artifact/GoddessFigurine.png', name: '黄金の偶像', towers: [1], text: '石台に金色の像が置かれている。床には細い溝が走っている。'},
	wing: {image: 'images/enemy/small/AngelQueen.png', name: '黄金の翼', towers: [1], text: '翼を広げた石像の足元に、金貨が埋め込まれている。'},
	light: {image: 'images/artifact/Dawn.png', name: '輝く光', towers: [1], text: '光の柱に武器を近づけると、刃と一緒に指先まで熱くなった。'},
	serpent: {image: 'images/enemy/middle/Lamia.png', name: 'サ・サ・サ・サ・サーペント', towers: [1], text: '大蛇が金貨の山にとぐろを巻き、契約書を差し出した。'},
	scrap: {image: 'images/enemy/small/mimic.png', name: 'スクラップスライム', towers: [1], text: 'スライムの中に何かが見える。手を伸ばすたびに酸が濃くなっていく。'},
	cleric: {image: 'images/enemy/small/GoblinCleric.png', name: '聖職者', towers: [1], text: '旅の聖職者が薬と祈りを用意して待っている。'},
	fish: {image: 'images/enemy/tall/Albacore.png', name: 'ビッグフィッシュ', towers: [1], text: '巨大な魚の口に三つの品が並ぶ。取れるのは一つだけだ。'},
	corpse: {image: 'images/enemy/small/Skeleton_Skeleton.png', name: '冒険者の屍', towers: [1], text: '倒れた騎空士の傍らに荷物が散らばっている。遠くで足音がした。'},
	fungi: {image: 'images/enemy/small/Sleepyhead.png', name: 'マッシュルーム', towers: [1], text: '足元のキノコが一斉に傘を開く。甘い香りが漂ってきた。'},
	vampires: {image: 'images/enemy/small/CaveBat.png', name: '吸血鬼（？）', towers: [2], text: '夜の住人たちが血の契約に誘っている。'},
	basics: {image: 'images/artifact/Sutra.png', name: '古代の筆跡', towers: [2], text: '古い石板には剣の振り方と盾の構えが刻まれている。'},
	skull: {image: 'images/enemy/small/Skeleton_Purgatorian.png', name: 'しゃれこうべ', towers: [2], text: 'しゃれこうべが願いを聞いてくれる。別れの言葉にも代価が要る。'},
	vagrant: {image: 'images/enemy/small/Goblin.png', name: 'すがりつくホームレス', towers: [2], text: '旅人が古びた包みを抱えている。中身を譲ってくれるらしい。'},
	beggar: {image: 'images/enemy/middle/GoblinMagi.png', name: '年老いた物乞い', towers: [2], text: '老人は金貨と引き換えに、忘れたい記憶を一つ消せるという。'},
	library: {image: 'images/artifact/Codex.png', name: '図書館', towers: [2], text: '静かな書庫に明かりがともる。奥には寝心地のよさそうな椅子もある。'},
	nloth: {image: 'images/enemy/middle/Trold.png', name: 'ヌロス', towers: [2], text: 'ヌロスは鞄の中の品を指さした。差し出せば贈り物をくれるようだ。'},
	book: {image: 'images/artifact/CurseAmulet.png', name: '呪われた本', towers: [2], text: '黒い本がひとりでに開いた。文字を追うたびに指先から血が滴る。'},
	bandits: {image: 'images/enemy/middle/GoblinGuardian.png', name: '覆面の盗賊', towers: [2], text: '三人の盗賊が退路を塞いだ。狙いは所持金の全額だ。'},
	augment: {image: 'images/artifact/MysticalGolemKiln.png', name: '増強因子', towers: [2], text: 'ガラス瓶の中で薬液が泡立つ。研究者は三つの処置を提案した。'},
	ghosts: {image: 'images/enemy/middle/BlackMist.png', name: '幽霊議会', towers: [2], text: '半透明の騎士たちが、肉体の重みを手放すよう誘いかける。'},
	tomb: {image: 'images/events/treasure_perple.png', name: '霊廟', towers: [2], text: '石棺の隙間から、冷たい風とともに金属の音が漏れてくる。'},
	altar: {image: 'images/artifact/EmblemOfDivinity.png', name: '忘れられた祭壇', towers: [2], text: '祭壇に刻まれた窪みは、見覚えのある像の形をしている。'},
	arena: {image: 'images/enemy/middle/Minotaur.png', name: 'コロシアム', towers: [2], text: '歓声の向こうで鉄格子が開く。闘技場の砂が舞い上がった。'},
	nest: {image: 'images/artifact/SwordRelic.png', name: '巣窟', towers: [2], text: '無人の祭壇に赤い短剣が刺さっている。足元には金庫がある。'},
	joust: {image: 'images/enemy/tall/RedHare.png', name: '馬上槍', towers: [2], text: '二人の騎士が槍を構えた。観客の間を賭けの札が回っている。'},
	faces: {image: 'images/artifact/JinyaoMianju.png', name: 'フェイストレーダー', towers: [1, 2], text: '仮面の商人が、顔を取り替えてみないかと囁いた。'},
	designer: {image: 'images/events/Sierokarte.png', name: 'デザイナー　イン・スパイア', towers: [2, 3], text: '仕立屋が装備を品定めしている。壁に今日の料金表が掛かっている。'},
	mask: {image: 'images/artifact/EmblemOfDevilry.png', name: '紅の覆面王の墓石', towers: [3], text: '墓石には赤い仮面の彫刻と、供物を入れる穴がある。'},
	sphere: {image: 'images/enemy/middle/Hellhound.png', name: '神秘の球体', towers: [3], text: '金属の球体に細い亀裂が走り、中から二つの唸り声が聞こえる。'},
	sensory: {image: 'images/artifact/Crystal.png', name: 'センサリーストーン', towers: [3], text: '石に触れると、誰かの記憶が鮮やかによみがえる。'},
	portal: {image: 'images/artifact/Sealed.png', name: '秘密のポータル', towers: [3], text: '裂け目の向こうに塔の頂上が見える。戻る道はなさそうだ。'},
	bloom: {image: 'images/artifact/StarFragment.png', name: 'マインドブルーム', towers: [3], text: '夢の中に三つの未来が咲いた。どの未来を選ぶか。'},
	maze: {image: 'images/enemy/tall/NecrosisBeacon.png', name: '曲がりくねった穴', towers: [3], text: '暗い穴はどこまでも続く。遠くから自分の声が聞こえてくる。'},
	moai: {image: 'images/enemy/middle/ClayGolem.png', name: 'モアイ', towers: [3], text: '石の巨人が口を開く。奥には澄んだ水が湧いている。'},
	falling: {image: 'images/enemy/tall/Griffin.png', name: '落下', towers: [3], text: '床が崩れた。身を軽くするために一つだけ手放そう。'},
	blue: {image: 'images/events/Sierokarte.png', name: '青い服の女', towers: [1, 2, 3], text: '青い外套の商人が小瓶を並べている。'},
	change: {image: 'images/artifact/Mirror.png', name: '一変', towers: [1, 2, 3], text: '鏡の中で武器が別の姿に変わっている。'},
	temple: {image: 'images/events/treasure_gold.png', name: '黄金寺院', towers: [1, 2, 3], text: '祭壇の金貨に手を伸ばすと警告の鐘が鳴った。'},
	remove: {image: 'images/enemy/small/WaterElemental.png', name: '清め', towers: [1, 2, 3], text: '泉に手を浸すと、不要な記憶が水面に浮かんだ。'},
	lab: {image: 'images/artifact/ProofOfAlchemist.png', name: '研究室', towers: [1, 2, 3], text: '研究室の棚に使えそうな小瓶が残っている。'},
	upgrade: {image: 'images/artifact/SilverSword.png', name: '向上の聖堂', towers: [1, 2, 3], text: '祈りを捧げた武器に光が宿るという。'},
	match: {image: 'images/artifact/Death.png', name: '神経衰弱！', towers: [1, 2, 3], text: '裏返された札が並ぶ。揃えた札は呪いでも受け取ることになる。'},
	fountain: {image: 'images/artifact/Water.png', name: '聖なる泉', towers: [1, 2, 3], text: '泉の底から湧き上がる光が呪いをほどいていく。'},
	fire: {image: 'images/enemy/small/FireElemental.png', name: 'たき火の精霊', towers: [1, 2, 3], text: '炎の中から小さな精霊が顔を出した。何か捧げてみよう。'},
	copy: {image: 'images/artifact/LineageRing.png', name: 'デュプリケーター', towers: [1, 2, 3], text: '台座に置いたものが二つに増える装置だ。'},
	forge: {image: 'images/enemy/tall/Golem_MagmaGolem.png', name: '不吉な鍛冶場', towers: [1, 2, 3], text: 'まだ熱を残す炉のそばに奇妙なトングがある。'},
	wheel: {image: 'images/artifact/ScaleOfOrder.png', name: '変化のルーレット', towers: [1, 2, 3], text: '道化師が六つに区切られた車輪を回すよう促している。'},
	trade: {image: 'images/events/Sierokarte.png', name: 'また会ったな!', towers: [1, 2, 3], text: '旅の商人が珍しい品を見せた。今回は物々交換もできるらしい。'},
	note: {image: 'images/artifact/Reminder.png', name: '自分に向けたメモ', towers: [1, 2, 3], text: '古い手紙に自分の筆跡がある。次の旅に一枚残しておこう。'},
};
const roomRates = {normal: 10, gift: 2, shop: 3};
const eventFights = {
	fungi: ['Sleepyhead', 'Sleepyhead', 'Sleepyhead'],
	bandits: ['BanditBear', 'BanditPoint', 'BanditRomeo'],
	arena: ['Skeleton', 'Purgatorian'],
	finals: ['Celeste', 'GoblinMonster'],
	sphere: ['Hellhound', 'Hellhound'],
};

/*****************************************************************************************/
/* ランダムイベント
/*****************************************************************************************/
/*******************************************************/
/* getRoomHistory：現在の周回だけで共有する抽選履歴を取得する
/*******************************************************/
function getRoomHistory(){
	return getLocalStorage(keyRoomHistory) ?? {seen: [], rates: {...roomRates}, started: Date.now()};
}

/*******************************************************/
/* drawRoomEvent：未出現のイベントから階層・所持品・残りHPの条件を満たすものを抽選する
/*******************************************************/
function drawRoomEvent(history, tower, floor){
	const money = playerStatus.money;
	const conditions = {
		corpse: floor >= 7,
		fungi: floor >= 7,
		cleric: money >= 35,
		skull: playerStatus.remainHP >= 12,
		beggar: money >= 75,
		nloth: myArtifacts.length >= 2,
		joust: money >= 50,
		arena: floor > 8,
		blue: money >= 20,
		designer: money >= 75,
		portal: Date.now() - history.started >= 800000,
		fountain: myOriginalDeck.some(card => card.type === type.curse && canRemoveDeckCard(card)),
		falling: myOriginalDeck.filter(canRemoveDeckCard).length >= 3,
	};
	const candidates = Object.keys(roomEvents).filter(key =>
		roomEvents[key].towers.includes(tower) && conditions[key] !== false
	);
	const unseen = candidates.filter(key => !history.seen.includes(key));
	return shuffleArray(unseen.length ? unseen : candidates)[0];
}

/*******************************************************/
/* startRandomEvent：封印櫃による確定宝箱以外では、外れた種類の次回確率だけを増やす
/*******************************************************/
function startRandomEvent(){
	const history = getRoomHistory();
	history.rates ??= {...roomRates};
	const tower = (getLocalStorage(keyContinueClearedTowers) ?? 0) + 1;
	const floor = map.length - currentMap.row;
	const room = Object.keys(roomRates).find(key => probability(history.rates[key]));
	for(const key of Object.keys(roomRates)){
		history.rates[key] = room === key ? roomRates[key] : history.rates[key] + roomRates[key];
	}
	if(room){
		setLocalStorage(keyRoomHistory, history);
		admissionStage(stages[room]);
		return;
	}
	const key = drawRoomEvent(history, tower, floor);
	history.seen.push(key);
	setLocalStorage(keyRoomHistory, history);
	const event = {key, tower, floor, step: 0, log: [], rolls: {}};
	setLocalStorage(keyContinueFlag, continueFlag.eventArea);
	showRoomEvent(event);
}

/*******************************************************/
/* roomRoll：抽選結果を保存し、再読み込みやカード選択のキャンセルで候補を変えない
/*******************************************************/
function roomRoll(event, key, draw){
	event.rolls[key] ??= draw();
	return event.rolls[key];
}

/*******************************************************/
/* roomCardPool：無色または使用中のキャラクターから、通常の報酬候補を抽出する
/*******************************************************/
function roomCardPool(colorless = false){
	const gran = getLocalStorage(keySelectChara) === selectCharacter.gran.name;
	const pool = colorless ? commonCardList : (gran ? granCardList : djeetaCardList);
	return Object.values(pool).filter(card => card.rarity !== rarity.starter && !card.amount.eventOnly);
}

/*******************************************************/
/* saveRoomEvent：交換や削除で変わった所持品を保存し、再開時は確定した場面から再表示する
/*******************************************************/
function saveRoomEvent(event){
	setLocalStorage(keyContinuePlayerStatus, playerStatus);
	setLocalStorage(keyContinueArtifact, myArtifacts);
	setLocalStorage(keyContinueOriginalDeck, myOriginalDeck);
	setLocalStorage(keyContinueEvent, event);
	savePotions();
	updateHPDom();
	updateMoneyDom();
	updateArtifactDom();
	setupOriginalDeckBtnDom();
}

/*******************************************************/
/* leaveRoomEvent：イベントを終了し、カード一覧を通常の閲覧用に戻す
/*******************************************************/
function leaveRoomEvent(){
	removeLocalStorage(keyContinueEvent);
	$('.room-event').remove();
	climbTowerContinue();
}

/*******************************************************/
/* showRoomEvent：次の選択肢または確定済みの結果を表示する
/*******************************************************/
function showRoomEvent(event){
	if(!event){
		leaveRoomEvent();
		return;
	}
	const options = event.done ? [] : getRoomOptions(event);
	saveRoomEvent(event);
	renderRoomEventDom(event, options);
}

/*******************************************************/
/* drawRoomArtifact：レアリティを指定した場合は同じレアリティを優先し、獲得済みを除外する
/*******************************************************/
function drawRoomArtifact(rank){
	const pool = filteringNormalArtifact().filter(item =>
		!rewards.some(reward => reward.type === rewardType.artifact && reward.amount?.name === item.name)
	);
	return shuffleArray(pool.filter(item => item.rarity === rank))[0] ?? shuffleArray(pool)[0];
}

/*******************************************************/
/* getRoomEnemies：イベント専用の戦闘編成を返す。ボス再戦では現在の塔のボス抽選を変更しない
/*******************************************************/
function getRoomEnemies(event){
	if(event.fight === 'bloom'){
		return createBossParty(event.boss);
	}
	// 屍のそばではイケロスが既に目覚めているため、初手から弱体化を使う。
	if(event.fight === 'corpse' && event.enemies[0] === 'Ikelos'){
		const [enemy] = deepCopyEnemies([enemyList.Ikelos]);
		enemy.actionFirst = '';
		enemy.currentStatus.actionCount.attackCount = 2;
		return [enemy];
	}
	const keys = event.fight === 'corpse' ? event.enemies : eventFights[event.fight];
	return keys.map(key => enemyList[key]);
}

/*******************************************************/
/* startRoomFight：戦闘に移る前に分岐を確定し、途中再開でもイベント報酬を識別できるようにする
/*******************************************************/
function startRoomFight(event, fight){
	event.fight = fight;
	let stage = stages.normal;
	if(fight === 'bloom'){
		event.boss = shuffleArray([...defaultBossKeys])[0];
		stage = stages.boss;
	} else if(fight === 'finals'){
		stage = stages.special;
	}
	saveRoomEvent(event);
	$('.room-event').remove();
	admissionStage(stage);
}

/*******************************************************/
/* prepareRoomRewards：固定報酬の戦いでは通常の報酬を入れ替え、二戦目は初戦に勝った場合だけ解禁する
/*******************************************************/
function prepareRoomRewards(event){
	const fight = event.fight;
	const money = value => ({
		type: rewardType.money,
		amount: ownedArtifact('roomIdol') ? Math.floor(value * 1.25) : value,
		getFlag: !ownedArtifact('energyNoGold'),
	});
	const artifact = amount => {
		if(amount){
			rewards.push({type: rewardType.artifact, amount, getFlag: true});
		}
	};
	if(fight === 'arena'){
		rewards = [];
		event.won = true;
		setLocalStorage(keyContinueEvent, event);
	} else if(fight === 'finals'){
		rewards = [money(100)];
		artifact(drawRoomArtifact(artifactRarity.rare));
		artifact(drawRoomArtifact(artifactRarity.uncommon));
	} else if(fight === 'bloom' || fight === 'sphere'){
		rewards = [money(fight === 'bloom' ? 50 : 45)];
		artifact(drawRoomArtifact(artifactRarity.rare));
	} else if(fight === 'corpse'){
		rewards = rewards.filter(item => item.type !== rewardType.artifact);
		if(!event.loot.includes('artifact')){
			artifact(drawRoomArtifact());
		}
		if(!event.loot.includes('gold')){
			rewards.push(money(30));
		}
	} else if(fight === 'fungi' || fight === 'bandits'){
		artifact(fight === 'fungi' ? normalArtifact.roomMushroom : normalArtifact.roomMask);
	}
}

/*******************************************************/
/* finishRoomFight：白煙弾で撤退した場合は初戦勝利の印がないため、そのままマップに戻る
/*******************************************************/
function finishRoomFight(event){
	if(event.fight === 'arena' && event.won){
		delete event.fight;
		event.step = 1;
		event.done = false;
		setLocalStorage(keyContinueFlag, continueFlag.eventArea);
		showRoomEvent(event);
	} else {
		leaveRoomEvent();
	}
}


/*******************************************************/
/* getRoomOptions：交換対象を先に固定し、各選択肢の利用可否と確定時の処理を同じ場所で定義する
/*******************************************************/
function getRoomOptions(event){
	const {key, step, tower, floor, log} = event;
	const choices = [];
	const roll = (name, draw) => roomRoll(event, name, draw);
	const pick = list => shuffleArray([...list])[0];
	const amount = percent => Math.max(1, Math.floor(playerStatus.maxHP * percent / 100));
	const money = playerStatus.money;
	const deck = myOriginalDeck.filter(canRemoveDeckCard);
	const upgrades = deck.filter(card => getReadyUpgrade(card));
	const changes = deck.filter(card => card.type !== type.curse);
	const add = (label, run, enabled = true) => choices.push({label, run, enabled});
	const leave = () => add('立ち去る', () => {
		event.exit = true;
	});
	const pay = cost => payMoney(cost);
	const gold = value => log.push(getMoney(value) ? '＋' + value + 'ゴールド' : 'ゴールドを獲得できなかった');
	const lose = value => {
		damageHP(value);
		return !isDefeated;
	};
	const heal = value => recoveryHP(value);
	const max = value => {
		playerStatus.maxHP = Math.max(1, playerStatus.maxHP + value);
		playerStatus.remainHP = Math.min(playerStatus.maxHP, playerStatus.remainHP);
		if(value > 0){
			heal(value);
		}
	};
	const curse = id => log.push(getCurseToOriginalDeck(id) ? '呪い「' + curseCardList[id].name + '」を受けた' : '呪いを防いだ');
	const card = (item, count = 1) => {
		if(item.type === type.curse){
			const id = Object.keys(curseCardList).find(key => curseCardList[key].No === item.No);
			curse(id);
			return;
		}
		addCardToOriginalDeck(item, count);
		log.push('入手　' + roomCardName(item) + ' ×' + count);
	};
	const relic = item => {
		if(item && getArtifact(item)){
			log.push(item.name + '　' + item.effect);
		} else {
			gold(50);
		}
	};
	const give = item => {
		const index = myArtifacts.findIndex(owned => owned.name === item.name);
		if(index >= 0){
			myArtifacts.splice(index, 1);
			// 本を手放した時だけ、通常の削除では選べない付属の呪いも消える。
			if(item.name === normalArtifact.roomNecro.name){
				myOriginalDeck = renumberCards(myOriginalDeck.filter(entry => entry.No !== curseCardList.Necro.No));
			}
		}
	};
	const randomRelic = () => relic(drawRoomArtifact());
	const enhance = count => {
		const cards = shuffleArray(myOriginalDeck.filter(item => getReadyUpgrade(item))).slice(0, count);
		log.push('強化　' + (cards.map(roomCardName).join('、') || '該当なし'));
		changeReadyDeck('upgrade', cards);
	};
	const select = (label, action, cost = 0, count = 1, after = null, pool = null) => {
		const cards = pool ?? (action === 'upgrade' ? upgrades : action === 'change' ? changes : deck);
		choices.push({
			label, cards, count, enabled: cards.length >= count && money >= cost,
			run: selected => {
				pay(cost);
				log.push(selected.map(roomCardName).join('、'));
				if(action === 'copy'){
					card(selected[0]);
				} else if(action !== 'pick'){
					changeReadyDeck(action, selected);
				}
				if(after){
					after(selected[0]);
				}
			},
		});
	};
	const next = () => {
		event.step++;
		event.done = false;
	};
	const fight = id => startRoomFight(event, id);
	const idol = ownedArtifact('roomIdol');
	const mask = ownedArtifact('roomMask');
	const strike = item => item.type === type.attack && item.name.includes('ワイドブレード');
	const potions = count => {
		grantPotions(count);
		log.push(potionOffers.length ? 'ポーション' + count + '個を提示' : 'ポーション ×' + count);
	};

	switch(key){
		case 'wall':
			select('忘却　1枚削除', 'remove');
			select('変容　1枚変化', 'change');
			select('成長　1枚強化', 'upgrade');
			break;
		case 'goop': {
			const loss = roll('loss', () => Math.min(money, 20 + Math.floor(Math.random() * 31)));
			add('回収　HP−11 ／ 75ゴールド獲得', () => lose(11) && gold(75));
			add('離れる　' + loss + 'ゴールド失う', () => pay(loss));
			break;
		}
		case 'idol':
			if(!step){
				add('黄金の偶像を取る　罠が作動する', () => {
					relic(normalArtifact.roomIdol);
					next();
				});
				leave();
			} else {
				add('逃げる　呪い「怪我」', () => curse('Injury'));
				add('突き破る　HP−' + amount(25), () => lose(amount(25)));
				add('身を隠す　最大HP−' + amount(8), () => max(-amount(8)));
			}
			break;
		case 'wing':
			select('祈る　1枚削除 ／ HP−7', 'remove', 0, 1, () => lose(7));
			add('砕く　50〜80ゴールド（攻撃力10以上のカードが必要）', () => gold(50 + Math.floor(Math.random() * 31)),
				myOriginalDeck.some(item => item.type === type.attack && item.amount.attack >= 10));
			leave();
			break;
		case 'light':
			add('光に触れる　ランダムに2枚強化 ／ HP−' + amount(20), () => lose(amount(20)) && enhance(2), upgrades.length > 0);
			leave();
			break;
		case 'serpent':
			add('契約する　175ゴールド ／ 呪い「疑念」', () => {
				gold(175);
				curse('Doubt');
			});
			leave();
			break;
		case 'scrap': {
			const rate = Math.min(100, 25 + step * 10);
			add('探る　HP−' + (3 + step) + ' ／ 発見率' + rate + '%', () => {
				if(lose(3 + step)){
					if(probability(rate)){
						randomRelic();
					} else {
						log.push('何も見つからなかった');
						next();
					}
				}
			});
			leave();
			break;
		}
		case 'cleric':
			add('治療　35ゴールド ／ HPを' + amount(25) + '回復', () => {
				pay(35);
				heal(amount(25));
			}, money >= 35);
			select('浄化　50ゴールド ／ 1枚削除', 'remove', 50);
			leave();
			break;
		case 'fish':
			add('バナナ　HPを' + amount(100 / 3) + '回復', () => heal(amount(100 / 3)));
			add('ドーナツ　最大HP＋5', () => max(5));
			add('箱　アーティファクト ／ 呪い「後悔」', () => {
				randomRelic();
				curse('Regret');
			});
			break;
		case 'corpse':
			event.loot ??= [];
			event.enemies ??= pick([['GoblinMonster'], ['Ikelos'], ['Despair', 'Grief', 'Despair']]);
			add('探索　' + enemyList[event.enemies[0]].name + 'と遭遇する確率' + (step + 1) * 25 + '%', () => {
				if(probability((step + 1) * 25)){
					fight('corpse');
					return;
				}
				const found = pick(['artifact', 'gold', 'empty'].filter(id => !event.loot.includes(id)));
				event.loot.push(found);
				if(found === 'gold'){
					gold(30);
				} else if(found === 'artifact'){
					randomRelic();
				} else {
					log.push('空振りだった');
				}
				if(step < 2){
					next();
				}
			});
			leave();
			break;
		case 'fungi':
			add('踏み込む　スリーピィ3体と戦い、おかしなマッシュルームを得る', () => fight(key));
			add('食べる　HPを' + amount(25) + '回復 ／ 呪い「寄生」', () => {
				heal(amount(25));
				curse('Parasite');
			});
			break;
		case 'vampires': {
			const vial = ownedArtifact('firstRecovery');
			const accept = () => {
				myOriginalDeck = renumberCards(myOriginalDeck.filter(item => !strike(item)));
				card(commonCardList.CaveBat, 5);
			};
			add('ワイドブレードを全てケイブ・バット5枚と交換 ／ 最大HP−' + amount(30), () => {
				max(-amount(30));
				accept();
			});
			if(vial){
				add(vial.name + 'を渡して最大HPを失わずに交換', () => {
					give(vial);
					accept();
				});
			}
			leave();
			break;
		}
		case 'basics': {
			const basics = upgrades.filter(item => strike(item) || item.key === 'Defense');
			select('1枚削除', 'remove');
			add('ワイドブレードと防御を全て強化', () => changeReadyDeck('upgrade', basics), basics.length > 0);
			break;
		}
		case 'skull': {
			// 同じ報酬を選ぶたびにその代償だけを増やし、再開後も回数を引き継ぐ。
			event.skullCounts ??= {};
			const ask = (id, title, reward, allowed = true) => {
				const cost = Math.max(6, amount(10)) + (event.skullCounts[id] ?? 0);
				add(title + ' ／ HP−' + cost, () => {
					if(lose(cost) && reward){
						event.skullCounts[id] = (event.skullCounts[id] ?? 0) + 1;
						reward();
						next();
					}
				}, allowed);
			};
			ask('potion', 'ポーションを1個得る', () => potions(1), !ownedArtifact('energyNoPotion'));
			ask('gold', '90ゴールドを得る', () => gold(90));
			ask('card', '無色のスーパーレアカードを1枚得る', () => card(pick(roomCardPool(true).filter(item => item.rarity === rarity.uncommon))));
			ask('leave', '立ち去る');
			break;
		}
		case 'vagrant':
			add('85ゴールドでアーティファクトを受け取る', () => {
				pay(85);
				randomRelic();
			}, money >= 85);
			add('奪う　アーティファクト ／ 呪い「羞恥」', () => {
				randomRelic();
				curse('Shame');
			});
			leave();
			break;
		case 'beggar':
			select('75ゴールドで1枚削除', 'remove', 75);
			leave();
			break;
		case 'library':
			select('20冊から1枚選んで入手', 'pick', 0, 1, item => card(item), roll('books', () => shuffleArray(roomCardPool()).slice(0, 20)));
			add('眠る　HPを' + amount(100 / 3) + '回復', () => heal(amount(100 / 3)));
			break;
		case 'nloth':
			for(const item of roll('items', () => shuffleArray([...myArtifacts]).slice(0, 2))){
				add(item.name + 'をヌロスの贈り物と交換', () => {
					give(item);
					relic(normalArtifact.roomGift);
				});
			}
			leave();
			break;
		case 'book':
			if(step < 3){
				add('読み進める　HP−' + (step + 1), () => lose(step + 1) && next());
				if(!step){
					leave();
				}
			} else {
				add('本を持ち帰る　HP−10', () => {
					if(lose(10)){
						const book = pick(['roomPower', 'roomNecro', 'roomCodex']);
						relic(normalArtifact[book]);
						if(book === 'roomNecro'){
							curse('Necro');
						}
					}
				});
				add('本を閉じる　HP−3', () => lose(3));
			}
			break;
		case 'bandits':
			add('所持金を全て渡す（' + money + 'ゴールド）', () => pay(money));
			add('盗賊3人と戦う　レッドマスクを獲得', () => fight(key));
			break;
		case 'augment':
			add('薬を試す　ドーピングを1枚入手', () => card(commonCardList.Doping));
			select('実験　2枚変化', 'change', 0, 2);
			add('突然変異性筋肥大を入手', () => relic(normalArtifact.roomMuscle));
			break;
		case 'ghosts':
			add('スピリットを5枚得る ／ 最大HP−' + amount(50), () => {
				max(-amount(50));
				card(commonCardList.Ghost, 5);
			});
			leave();
			break;
		case 'tomb':
			add('石棺を開く　アーティファクト ／ 50%で呪い「苦悩」', () => {
				randomRelic();
				if(probability(50)){
					curse('Writhe');
				}
			});
			leave();
			break;
		case 'altar':
			add('黄金の偶像を血塗られた偶像と交換', () => {
				give(idol);
				relic(normalArtifact.roomBlood);
			}, !!idol);
			add('犠牲　最大HP＋5 ／ HP−' + amount(25), () => {
				const loss = amount(25);
				max(5);
				lose(loss);
			});
			add('冒涜　呪い「腐敗」', () => curse('Decay'));
			break;
		case 'arena':
			if(!step){
				add('闘技場に入る　2体と戦闘（初戦の報酬なし）', () => fight('arena'));
			} else {
				add('決勝に挑む　100ゴールドとアーティファクト2個', () => fight('finals'));
				leave();
			}
			break;
		case 'nest':
			add('金庫を開ける　99ゴールド', () => gold(99));
			add('儀式の短剣を得る ／ HP−6', () => lose(6) && card(roomDagger));
			break;
		case 'joust': {
			const victory = () => roll('victory', () => probability(70));
			for(const [rate, prize] of [[70, 100], [30, 250]]){
				add('50ゴールド賭ける　' + rate + '%で' + prize + 'ゴールド', () => {
					pay(50);
					if(victory() === (rate === 70)){
						gold(prize);
					} else {
						log.push('賭けに負けた');
					}
				}, money >= 50);
			}
			leave();
			break;
		}
		case 'faces':
			add('触れる　HP−' + amount(10) + ' ／ 75ゴールド', () => lose(amount(10)) && gold(75));
			add('顔を交換　効果は受け取るまで不明', () => relic(normalArtifact[pick(['roomCleric', 'roomSerpent', 'roomHungry', 'roomGremlin', 'roomCult'])]));
			leave();
			break;
		case 'designer':
			if(roll('fit', () => probability(50))){
				select('40ゴールドで1枚強化', 'upgrade', 40);
			} else {
				add('40ゴールドでランダムに2枚強化', () => {
					pay(40);
					enhance(2);
				}, money >= 40 && upgrades.length > 0);
			}
			if(roll('clean', () => probability(50))){
				select('60ゴールドで1枚削除', 'remove', 60);
			} else {
				select('60ゴールドで2枚変化', 'change', 60, 2);
			}
			select('90ゴールドで1枚削除し、ランダムに1枚強化', 'remove', 90, 1, () => enhance(1));
			add('殴る　HP−3', () => lose(3));
			break;
		case 'mask':
			if(mask){
				add('レッドマスクをかぶる　222ゴールド', () => gold(222));
			} else {
				add('所持金を全て捧げてレッドマスクを得る', () => {
					pay(money);
					relic(normalArtifact.roomMask);
				});
			}
			leave();
			break;
		case 'sphere':
			add('球体を開く　ヘルハウンド2体と戦い、レアアーティファクトを得る', () => fight(key));
			leave();
			break;
		case 'sensory':
			if(!step){
				for(const count of [1, 2, 3]){
					const loss = (count - 1) * 5;
					add('思い起こす　無色カード' + count + '枚 ／ HP−' + loss, () => {
						if(!loss || lose(loss)){
							event.picks = count;
							next();
						}
					});
				}
			} else {
				const advance = () => {
					if(step < event.picks){
						next();
					}
				};
				select('無色カードを選ぶ　' + step + ' / ' + event.picks, 'pick', 0, 1, item => {
					card(item);
					advance();
				}, roll('cards' + step, () => shuffleArray(roomCardPool(true)).slice(0, 3)));
				add('この1枚を見送る', advance);
			}
			break;
		case 'portal':
			add('ポータルに入る　最上階のボスと戦う', () => {
				const location = getLocalStorage(keyContinueCurrentMap);
				location.row = 0;
				location.column = getLocalStorage(keyContinueMap)[0].findIndex(Boolean);
				location.history[0] = location.column;
				setLocalStorage(keyContinueCurrentMap, location);
				removeLocalStorage(keyContinueEvent);
				$('.room-event').remove();
				event.fight = 'portal';
				admissionStage(stages.boss);
			});
			leave();
			break;
		case 'bloom':
			add('闘争　第1階層のボスと戦い、レアアーティファクトを得る', () => fight(key));
			add('覚醒　全カードを強化 ／ 以降HP回復不可', () => {
				enhance(upgrades.length);
				relic(normalArtifact.roomBloom);
			});
			if(floor <= 6){
				add('富　999ゴールド ／ 呪い「凡庸」2枚', () => {
					gold(999);
					curse('Normality');
					curse('Normality');
				});
			} else {
				add('健康　HP全回復 ／ 呪い「疑念」', () => {
					heal(playerStatus.maxHP);
					curse('Doubt');
				});
			}
			break;
		case 'maze':
			add('火焔羽の化石を2枚得る ／ HP−' + amount(12.5), () => lose(amount(12.5)) && card(commonCardList.Fireplime, 2));
			add('集中　HPを' + amount(25) + '回復 ／ 呪い「苦悩」', () => {
				heal(amount(25));
				curse('Writhe');
			});
			add('引き返す　最大HP−' + amount(5), () => max(-amount(5)));
			break;
		case 'moai':
			add('飛び込む　最大HP−' + amount(12.5) + ' ／ HP全回復', () => {
				max(-amount(12.5));
				heal(playerStatus.maxHP);
			});
			add('黄金の偶像を捧げる　333ゴールド', () => {
				give(idol);
				gold(333);
			}, !!idol);
			leave();
			break;
		case 'falling':
			for(const kind of [type.skill, type.power, type.attack]){
				const id = roll(kind, () => pick(deck.filter(item => item.type === kind))?.id);
				const lost = deck.find(item => item.id === id);
				if(lost){
					add(kind + 'を失う　' + roomCardName(lost), () => changeReadyDeck('remove', [lost]));
				}
			}
			break;
		case 'blue':
			for(const count of [1, 2, 3]){
				const price = 10 * (1 + count);
				add(price + 'ゴールドでポーション' + count + '個', () => {
					pay(price);
					potions(count);
				}, money >= price && !ownedArtifact('energyNoPotion'));
			}
			add('立ち去る　HP−4', () => lose(4));
			break;
		case 'change':
		case 'remove':
		case 'upgrade':
			select({change: '1枚変化', remove: '1枚削除', upgrade: '1枚強化'}[key], key);
			leave();
			break;
		case 'temple':
			add('祈る　100ゴールド', () => gold(100));
			add('冒涜　275ゴールド ／ 呪い「後悔」', () => {
				gold(275);
				curse('Regret');
			});
			leave();
			break;
		case 'lab':
			if(ownedArtifact('energyNoPotion')){
				add('探索', () => log.push(normalArtifact.energyNoPotion.name + 'の効果でポーションを獲得できなかった'));
			} else {
				add('探索　ポーション3個', () => potions(3));
			}
			break;
		case 'match': {
			// 配置と公開中の2枚を保存し、リロードでも試行回数が戻らないようにする。
			const pairs = roll('pairs', () => {
				const starter = getLocalStorage(keySelectChara) === selectCharacter.gran.name ? granCardList.PowerSwing : djeetaCardList.Assassin;
				const pool = roomCardPool().filter(item => item.No !== starter.No);
				event.curse = pick(['Doubt', 'Shame', 'Pain', 'Injury', 'Decay', 'Regret', 'Writhe', 'Normality']);
				return [
					starter,
					...[rarity.common, rarity.uncommon, rarity.rare].map(rank => pick(pool.filter(item => item.rarity === rank))),
					pick(roomCardPool(true).filter(item => item.rarity === rarity.uncommon)),
					curseCardList[event.curse],
				];
			});
			const board = roll('board', () => shuffleArray([0, 1, 2, 3, 4, 5, 0, 1, 2, 3, 4, 5]));
			event.paired ??= [];
			board.forEach((pair, index) => {
				const visible = event.first === index || event.second === index || event.paired.includes(pair);
				add(visible ? roomCardName(pairs[pair]) : '？', () => {
					event.done = false;
					if(event.first == null){
						event.first = index;
					} else {
						event.second = index;
						if(board[event.first] === pair){
							event.paired.push(pair);
							if(pairs[pair].type === type.curse){
								curse(event.curse);
							} else {
								card(pairs[pair]);
							}
						}
					}
				}, !visible && event.second == null);
			});
			if(event.second != null){
				add(step === 4 ? '終了' : '次へ', () => {
					delete event.first;
					delete event.second;
					if(step < 4){
						next();
					}
				});
			}
			break;
		}
		case 'fountain':
			add('泉の水を飲む　削除可能な呪いを全て浄化', () => changeReadyDeck('remove', deck.filter(item => item.type === type.curse)));
			break;
		case 'fire':
			select('1枚捧げる　希少度に応じて回復、呪いなら特別な品', 'remove', 0, 1, item => {
				if(item.type === type.curse){
					relic(normalArtifact.roomPoop);
				} else if(item.rarity === rarity.common){
					heal(5);
				} else if(item.rarity !== rarity.starter){
					if(item.rarity === rarity.rare){
						max(10);
					}
					heal(playerStatus.maxHP);
				}
			});
			break;
		case 'copy':
			select('1枚複製', 'copy', 0, 1, null, myOriginalDeck);
			leave();
			break;
		case 'forge':
			select('1枚強化', 'upgrade');
			add('捻じれたトングを得る ／ 呪い「痛み」', () => {
				relic(normalArtifact.roomTongs);
				curse('Pain');
			});
			leave();
			break;
		case 'wheel':
			if(step){
				select('1枚削除', 'remove');
			} else {
				add('ルーレットを回す', () => {
					const result = pick(['金貨', '宝物', '全回復', '呪い', '削除', '負傷']);
					log.push(result);
					const outcomes = {
						金貨: () => gold(100 * tower),
						宝物: randomRelic,
						全回復: () => heal(playerStatus.maxHP),
						呪い: () => curse('Decay'),
						削除: next,
						負傷: () => lose(amount(10)),
					};
					outcomes[result]();
				});
			}
			break;
		case 'trade': {
			const potion = roll('potion', () => pick(potionSlots.filter(Boolean)));
			const cost = roll('cost', () => Math.min(money, 50 + Math.floor(Math.random() * 101)));
			const offered = roll('offered', () => pick(changes.filter(item => item.rarity !== rarity.starter)));
			if(potion){
				add(potionList[potion].name + 'をアーティファクトと交換', () => {
					const slot = potionSlots.indexOf(potion);
					delete potionChoices[slot];
					potionSlots[slot] = null;
					randomRelic();
				}, potionSlots.includes(potion));
				choices[choices.length - 1].requiredPotion = potion;
			}
			add(cost + 'ゴールドをアーティファクトと交換', () => {
				pay(cost);
				randomRelic();
			}, cost >= 50 && money >= cost);
			if(offered){
				add(roomCardName(offered) + 'をアーティファクトと交換', () => {
					changeReadyDeck('remove', [offered]);
					randomRelic();
				});
			}
			leave();
			break;
		}
		case 'note': {
			const stored = getLocalStorage(keyRoomNote) ?? granCardList.Swing;
			select('1枚預けて「' + roomCardName(stored) + '」を受け取る', 'remove', 0, 1, item => {
				setLocalStorage(keyRoomNote, item);
				card(stored);
			});
			leave();
			break;
		}
	}
	if(!choices.some(item => item.enabled)){
		leave();
	}
	return choices;
}

/*******************************************************/
/* roomCardName：カード名から強化表示用のタグを除く
/*******************************************************/
function roomCardName(card){
	return card.name.replace(/<[^>]+>/g, '');
}

/*******************************************************/
/* resolveRoomChoice：選択を確定してから次の画面を構築し、戦闘開始と敗北時はイベントを再表示しない
/*******************************************************/
function resolveRoomChoice(event, choice, selected = []){
	if(!choice.enabled || event.done || isDefeated){
		return;
	}
	// 表示後に交換対象が使用・破棄されていたら、履歴や報酬を確定しない。
	if(choice.requiredPotion && !potionSlots.includes(choice.requiredPotion)){
		showRoomEvent(event);
		return;
	}
	event.done = true;
	if(event.key !== 'match'){
		event.log.push(choice.label);
	}
	choice.run(selected);
	if(isDefeated){
		$('.room-event').remove();
		removeLocalStorage(keyContinueEvent);
	} else if(event.exit){
		leaveRoomEvent();
	} else if(!event.fight){
		showRoomEvent(event);
	}
}

/*****************************************************************************************/
/* 休憩イベント
/*****************************************************************************************/
/*******************************************************/
/* startRestEvent：休憩イベント開始
/*******************************************************/
function startRestEvent(){
	// レストエリアとトークエリアを開放
	displayRestEventArea();
	setLocalStorage(keyContinueFlag, continueFlag.restArea);
	// 「ハンサムゴリラTA」のフラグ回収
	const restEnergy = ownedArtifact('restEnergy');
	if(restEnergy){
		restEnergy.amount.flag = true;
	}
	const btn = appendTalkingBtn('一息つく');
	btn.click((e) => {
		deleteTalkingBtn();
		selectRestAction();
	});
}

/*******************************************************/
/* selectRestAction：休憩イベント
/*******************************************************/
function selectRestAction(){
	let selectFlag = true;
	// アーティファクトの効果を発動
	triggerArtifactEffects('restFunc');
	const keys = getLocalStorage(keyContinueKeys) ?? {};
	if(!keys.ruby && (getLocalStorage(keyContinueClearedTowers) ?? 0) < 3){
		appendTalkingBtn('回想する（ルビーの鍵を入手）').one('click', () => {
			deleteTalkingBtn();
			setLocalStorage(keyContinueKeys, {...keys, ruby: true});
			setLocalStorage(keyContinuePlayerStatus, playerStatus);
			setLocalStorage(keyContinueArtifact, myArtifacts);
			climbTowerContinue();
		});
		selectFlag = false;
	}
	const energyNoBreak = ownedArtifact('energyNoBreak');
	if(!energyNoBreak){
		const recoveryCount = Math.floor(playerStatus.maxHP * 0.3);
		const firstBtn = appendTalkingBtn(`休憩する（HP30%[${recoveryCount}]回復）`);
		firstBtn.click((e) => {
			deleteTalkingBtn();
			recoveryHP(recoveryCount);
			animateRestHeal();
			updateHPDom();
			const btn = appendTalkingBtn('塔へ上る');
			btn.click((e) => {
				setLocalStorage(keyContinuePlayerStatus, playerStatus);
				setLocalStorage(keyContinueOriginalDeck, myOriginalDeck);
				setLocalStorage(keyContinueArtifact, myArtifacts);
				removeLocalStorage(keyContinueArtifactReward);
				climbTowerContinue();
			});
			// アーティファクトの効果を発動
			triggerArtifactEffects('breakFunc');
		});
		selectFlag = false;
	}
	const energyNoBlackSmithing = ownedArtifact('energyNoBlackSmithing');
	if(!energyNoBlackSmithing){
		const secondBtn = appendTalkingBtn('鍛冶（武器を強化する）');
		secondBtn.click((e) => {
			deleteTalkingBtn();
			$('.black-back-area').addClass('active');
			$('.enhance-area').addClass('active');
			$('.enhance-content').html('');
			updateEnhanceTitleDom('強化する武器を選んでください');
			// 強化前のカード一覧表示
			myOriginalDeck.forEach((card) => {
				if(!('key' in card) || card.key === undefined){
					// 強化済みのカードは除外
					console.log(card);
					return;
				}
				const enhanceCardDiv = createCardDom(card);
				enhanceCardDiv
					.addClass('show-card')
					.click(card, () => {
						decideEnhanceCardDom(card);
					});
				$('.enhance-content').append(enhanceCardDiv);
			});
		});
		selectFlag = false;
	}
	const restAttackUp = ownedArtifact('restAttackUp');
	if(restAttackUp && restAttackUp.amount.Count < restAttackUp.amount.max){
		const thirdBtn = appendTalkingBtn(`鍛錬する(${buffStatus.attackUp.name}:${restAttackUp.amount.Count}/${restAttackUp.amount.max})`);
		thirdBtn.click((e) => {
			deleteTalkingBtn();
			restAttackUp.amount.Count++;
			updateArtifactDom();
			const btn = appendTalkingBtn('塔へ上る');
			btn.click((e) => {
				setLocalStorage(keyContinuePlayerStatus, playerStatus);
				setLocalStorage(keyContinueOriginalDeck, myOriginalDeck);
				setLocalStorage(keyContinueArtifact, myArtifacts);
				removeLocalStorage(keyContinueReward);
				climbTowerContinue();
			});
		});
		selectFlag = false;
	}
	const restRemove = ownedArtifact('restRemove');
	if(restRemove && myOriginalDeck.some(canRemoveDeckCard)){
		const fourthBtn = appendTalkingBtn('武器を解体する');
		fourthBtn.click((e) => {
			$('.black-back-area').addClass('active');
			$('.delete-area').addClass('active');
			$('.delete-modal-body').html('');
			myOriginalDeck.filter(canRemoveDeckCard).forEach((card) => {
				const deleteCardDiv = createCardDom(card);
				deleteCardDiv
					.attr('id', `shop-card${card.id}`)
					.addClass('shop-card')
					.click(() => {
						const index = findIndexTemporaryArea('id', card.id);
						if(index === -1){
							if(tmpArea.length < 1){
								pushTemporaryArea(card);
								deleteCardDiv.addClass('select');
							} else {
								const cancelCard = shiftTemporaryArea();
								$(`#shop-card${cancelCard.id}`).removeClass('select');
								pushTemporaryArea(card);
								deleteCardDiv.addClass('select');
							}
						} else {
							spliceTemporaryArea(index);
							deleteCardDiv.removeClass('select');
						}
					});
				$('.delete-modal-body').append(deleteCardDiv);
			});
			$('.delete-cancel-btn').off();
			$('.delete-cancel-btn')
				.click(() => {
					deleteAllTemporaryArea();
					setLocalStorage(keyContinueTemporary, tmpArea);
					$('.black-back-area').removeClass('active');
					$('.delete-area').removeClass('active');
					$('.delete-modal-body').html('');
				});
			$('.delete-btn').off();
			$('.delete-btn')
				.click(() => {
					if(!deleteCardInRest()){
						return;
					}
					deleteTalkingBtn();
					const btn = appendTalkingBtn('塔へ上る');
					btn.click((e) => {
						setLocalStorage(keyContinuePlayerStatus, playerStatus);
						setLocalStorage(keyContinueOriginalDeck, myOriginalDeck);
						setLocalStorage(keyContinueArtifact, myArtifacts);
						removeLocalStorage(keyContinueReward);
						climbTowerContinue();
					});
				});
		});
		selectFlag = false;
	}
	if(selectFlag){
		const btn = appendTalkingBtn('塔へ上る');
		btn.click((e) => {
			setLocalStorage(keyContinuePlayerStatus, playerStatus);
			setLocalStorage(keyContinueOriginalDeck, myOriginalDeck);
			setLocalStorage(keyContinueArtifact, myArtifacts);
			removeLocalStorage(keyContinueReward);
			climbTowerContinue();
		});
	}
}

/*******************************************************/
/* exchangeEnhancedCard：鍛冶イベント（決定後）
/*******************************************************/
function exchangeEnhancedCard(card, enhancedCard){
	const index = myOriginalDeck.findIndex(deckCard => card.amount.ritualId ?
		deckCard.amount.ritualId === card.amount.ritualId : deckCard.name === card.name);
	const enhancedOriginCard = deepCopyCard(enhancedCard);
	spliceOriginalDeck(index);
	pushOriginalDeck(enhancedOriginCard);
	setupOriginalDeckBtnDom();
	$('.before').addClass('hidden');
	$('.arrow-icon').addClass('hidden');
	setTimeout(() => {
		setLocalStorage(keyContinuePlayerStatus, playerStatus);
		setLocalStorage(keyContinueOriginalDeck, myOriginalDeck);
		setLocalStorage(keyContinueArtifact, myArtifacts);
		$('.black-back-area').removeClass('active');
		$('.enhance-area').removeClass('active');
		$('.enhance-content').html('');
		$('.enhance-content').removeClass('hidden');
		$('.enhance-decide-content').addClass('hidden');
		$('.arrow-icon').removeClass('hidden');
		$('.before').removeClass('hidden');
		climbTowerContinue();
	}, 1000);
}

/*******************************************************/
/* deleteCardInRest：削除イベント（決定後）
/*******************************************************/
function deleteCardInRest(){
	if(!removeSelectedDeckCards(1)){
		return false;
	}
	setupOriginalDeckBtnDom();

	$('.black-back-area').removeClass('active');
	$('.delete-area').removeClass('active');
	$('.delete-modal-body').html('');
	return true;
}

/*****************************************************************************************/
/* ショップイベント
/*****************************************************************************************/
/*******************************************************/
/* startShopEvent：ショップイベント開始
/*******************************************************/
function startShopEvent(){
	// ショップエリアとトークエリアを開放
	displayShopEventArea();
	// アーティファクトの効果を発動
	triggerArtifactEffects('shopFunc');
	setLocalStorage(keyContinueFlag, continueFlag.shopArea);
	const shopBtn = appendTalkingBtn('商品を見る');
	shopBtn.click((e) => {
		$('.black-back-area').addClass('active');
		$('.shop-buy-area').addClass('active');
		shopCardList();
	});
	const returnBtn = appendTalkingBtn('立ち去る');
	returnBtn.click((e) => {
		setLocalStorage(keyContinuePlayerStatus, playerStatus);
		removeLocalStorage(keyContinueShopLineup);
		climbTowerContinue();
	});
}

/*******************************************************/
/* shopCardList：ショップUI表示
/*******************************************************/
function shopCardList(){
	// ラインナップの選定
	let selectCardsInfo = {};
	// 再読み込みで品ぞろえや購入済みの状態が変わらないように、保存した在庫を優先する。
	const lastSelectCardsInfo = getLocalStorage(keyContinueShopLineup);
	if(lastSelectCardsInfo){
		selectCardsInfo = lastSelectCardsInfo;
	} else {
		// 専用カードのラインナップ
		const selectCards = decideShopExclusiveCardLineup();
		// 共通（無色）カードのラインナップ
		const selectCommonCards = decideShopCommonCardLineup();
		// アーティファクトのラインナップ
		const selectArtifacts = decideArtifactLineup();
		// カード削除サービスのラインナップ
		const deletePrice = 75 + (25 * playerStatus.Count.deleteServiceCount);
		const deleteService = {
			stock: true,
			originPrice: deletePrice,
			price: deletePrice,
		};
		selectCardsInfo = {
			exclusive: selectCards,
			common: selectCommonCards,
			artifacts: selectArtifacts,
			delete: deleteService
		};
		setLocalStorage(keyContinueShopLineup, selectCardsInfo);
	}
	// 商品を保存して再入店時の再抽選を防ぐ。再入荷の対象は売れた枠だけ。
	selectCardsInfo.potions ??= Array.from({length: 3}, () => createPotionStock());
	if(ownedArtifact('newArrival')){
		selectCardsInfo.potions = selectCardsInfo.potions.map(item => item.stock ? item : createPotionStock());
	}
	setLocalStorage(keyContinueShopLineup, selectCardsInfo);
	// 再入荷する（アーティファクトがある場合）
	const newArrival = ownedArtifact('newArrival');
	if(newArrival){
		// 専用カードの再入荷
		restockShopExclusiveCardLineup(selectCardsInfo.exclusive);
		// 無色カードの再入荷
		restockShopCommonCardLineup(selectCardsInfo.common);
		// アーティファクトの再入荷
		restockArtifactLineup(selectCardsInfo.artifacts);
	}
	console.log(selectCardsInfo);
	// 値段を更新する
	updateShopPrice(selectCardsInfo);
	$('.shop-modal-body').html('');
	// 戻るボタン
	$('.shop-cancel-btn')
		.off()
		.click(() => {
			$('.black-back-area').removeClass('active');
			$('.shop-buy-area').removeClass('active');
		});

	// 専用カードのラインナップ
	selectCardsInfo.exclusive.forEach((selectInfo) => {
		if(selectInfo.stock){
			const selectCardDiv = createCardDom(selectInfo.card);
			selectCardDiv
				.addClass('shop-card')
				.click(() => {
					buyCard(selectInfo, selectCardWrapperDiv);
					setLocalStorage(keyContinueShopLineup, selectCardsInfo);
					shopCardList();
				});
			const priceDiv = createCardPrice(selectInfo.price, selectInfo.discount);
			if(selectInfo.price > playerStatus.money){
				priceDiv.addClass('shop-shortage');
			}
			const selectCardWrapperDiv = $('<div>')
				.addClass('card-lineup')
				.addClass('top-row')
				.append(selectCardDiv)
				.append(priceDiv);
			$('.shop-modal-body').append(selectCardWrapperDiv);
		}
	});

	// 共通カードのラインナップ
	selectCardsInfo.common.forEach((selectInfo) => {
		if(selectInfo.stock){
			const selectCardDiv = createCardDom(selectInfo.card);
			selectCardDiv
				.addClass('shop-card')
				.click(() => {
					buyCard(selectInfo, selectCardWrapperDiv);
					setLocalStorage(keyContinueShopLineup, selectCardsInfo);
					shopCardList();
				});
			const priceDiv = createCardPrice(selectInfo.price, selectInfo.discount);
			if(selectInfo.price > playerStatus.money){
				priceDiv.addClass('shop-shortage');
			}
			const selectCardWrapperDiv = $('<div>')
				.addClass('card-lineup')
				.addClass('bottom-row')
				.append(selectCardDiv)
				.append(priceDiv);
			$('.shop-modal-body').append(selectCardWrapperDiv);
		}
	});

	// アーティファクトのラインナップ
	const artifactWrapperDiv = $('<div>')
		.addClass('artifact-wrapper');
	const selectArtifactDiv = $('<div>')
		.addClass('artifact-position')
		.append(artifactWrapperDiv);
	$('.shop-modal-body').append(selectArtifactDiv);
	selectCardsInfo.artifacts.forEach((selectInfo) => {
		if(selectInfo.stock){
			const artifactDiv = createArtifactDom(selectInfo.artifact);
			artifactDiv
				.addClass('shop-artifact')
				.click(() => {
					buyArtifact(selectInfo, selectArtifactsWrapperDiv);
					setLocalStorage(keyContinueShopLineup, selectCardsInfo);
					shopCardList();
				});
			const priceDiv = createCardPrice(selectInfo.price, false);
			if(selectInfo.price > playerStatus.money){
				priceDiv.addClass('shop-shortage');
			}
			const selectArtifactsWrapperDiv = $('<div>')
				.append(artifactDiv)
				.append(priceDiv);
			artifactWrapperDiv.append(selectArtifactsWrapperDiv);
		}

	});

	showShopPotionsDom(selectCardsInfo, artifactWrapperDiv);

	// カード削除のラインナップ
	const hukidashiImage = $('<img>')
		.addClass('delete-hukidashi')
		.attr('src', 'images/events/Hukidashi.png');
	const hukidashiText = $('<p>')
		.addClass('delete-hukidashi-text');
	const deleteImage = $('<img>')
		.addClass('delete-image')
		.attr('src', 'images/events/Delete.png');

	const selectDeleteWrapperDiv = $('<div>')
		.addClass('delete-position')
		.append(hukidashiImage)
		.append(hukidashiText)
		.append(deleteImage);
	if(selectCardsInfo.delete.stock){
		let selectedCard = null;
		hukidashiText.html('カード削除サービス');
		const deletePriceDiv = createCardPrice(selectCardsInfo.delete.price, false);
		if(selectCardsInfo.delete.price > playerStatus.money){
			deletePriceDiv.addClass('shop-shortage');
		}
		selectDeleteWrapperDiv
			.append(deletePriceDiv)
			.click(() => {
				// 購入処理
				if(selectCardsInfo.delete.price > playerStatus.money){
					alert('お金が足りません');
					return;
				}
				$('.delete-area').addClass('active');
				$('.delete-modal-body').html('');
				myOriginalDeck.filter(canRemoveDeckCard).forEach((card) => {
					const deleteCardDiv = createCardDom(card);
					deleteCardDiv
						.attr('id', `shop-card${card.id}`)
						.addClass('shop-card')
						.click(() => {
							selectedCard = selectedCard === card ? null : card;
							$('.delete-modal-body .select').removeClass('select');
							if(selectedCard){
								deleteCardDiv.addClass('select');
							}
						});
					$('.delete-modal-body').append(deleteCardDiv);
				});
			});
		$('.delete-cancel-btn').off();
		$('.delete-cancel-btn')
			.click(() => {
				selectedCard = null;
				$('.delete-area').removeClass('active');
				$('.delete-modal-body').html('');
			});
		$('.delete-btn').off();
		$('.delete-btn')
			.click(() => {
				if(!buyDeleteService(selectCardsInfo.delete, selectedCard)){
					return;
				}
				setLocalStorage(keyContinueShopLineup, selectCardsInfo);
				shopCardList();
			});
	} else {
		hukidashiText.html('売り切れ！');
	}
	$('.shop-modal-body').append(selectDeleteWrapperDiv);
}

/*******************************************************/
/* updateShopPrice：値段更新関数
/*******************************************************/
function updateShopPrice(selectCardsInfo){
	// 元の値段を設定
	selectCardsInfo.exclusive.forEach((exclusive) => {
		exclusive.price = exclusive.originPrice;
	});
	selectCardsInfo.common.forEach((common) => {
		common.price = common.originPrice;
	});
	selectCardsInfo.artifacts.forEach((artifact) => {
		artifact.price = artifact.originPrice;
	});
	selectCardsInfo.delete.price = selectCardsInfo.delete.originPrice;
	// 価格は20％割引される。
	const newArrival = ownedArtifact('newArrival');
	if(newArrival){
		selectCardsInfo.exclusive.forEach((exclusive) => {
			exclusive.price =
				Math.floor(exclusive.price * 0.8);
		});
		selectCardsInfo.common.forEach((common) => {
			common.price =
				Math.floor(common.price * 0.8);
		});
		selectCardsInfo.artifacts.forEach((artifact) => {
			artifact.price =
				Math.floor(artifact.price * 0.8);
		});
		selectCardsInfo.delete.price =
			Math.floor(selectCardsInfo.delete.price * 0.8);
	}
	// 全商品50％割引！
	const card = ownedArtifact('card');
	if(card){
		selectCardsInfo.exclusive.forEach((exclusive) => {
			exclusive.price =
				Math.floor(exclusive.price * 0.5);
		});
		selectCardsInfo.common.forEach((common) => {
			common.price =
				Math.floor(common.price * 0.5);
		});
		selectCardsInfo.artifacts.forEach((artifact) => {
			artifact.price =
				Math.floor(artifact.price * 0.5);
		});
		selectCardsInfo.delete.price =
			Math.floor(selectCardsInfo.delete.originPrice * 0.5);
	}
	// 商人のカード削除サービスの費用が50ゴールドに固定される。
	const shopService = ownedArtifact('shopService');
	if(shopService){
		selectCardsInfo.delete.price = 50;
	}
	console.log(selectCardsInfo);
}

/*******************************************************/
/* buyCard：カード購入関数
/*******************************************************/
function buyCard(selectInfo, selectCardWrapperDiv){
	console.log(selectInfo);
	// 購入処理
	if(selectInfo.price > playerStatus.money){
		alert('お金が足りません');
		return;
	}
	selectInfo.stock = false;
	// 支払い
	payMoney(selectInfo.price);
	updateMoneyDom();
	// 購入カードのデッキ挿入
	addCardToOriginalDeck(selectInfo.card);
	// 購入済み
	selectCardWrapperDiv.addClass('purchased');
	setupOriginalDeckBtnDom();
	setLocalStorage(keyContinueOriginalDeck, myOriginalDeck);
	setLocalStorage(keyContinuePlayerStatus, playerStatus);
	return;
}

/*******************************************************/
/* buyArtifact：アーティファクト購入関数
/*******************************************************/
function buyArtifact(selectInfo, selectArtifactWrapperDiv){
	console.log(selectInfo);
	// 購入処理
	if(selectInfo.price > playerStatus.money){
		alert('お金が足りません');
		return;
	}
	selectInfo.stock = false;
	// 支払い
	payMoney(selectInfo.price);
	updateMoneyDom();
	// 購入アーティファクトのデッキ挿入
	getArtifact(selectInfo.artifact);
	updateArtifactDom();
	// 購入済み
	selectArtifactWrapperDiv.addClass('purchased');
	setLocalStorage(keyContinueArtifact, myArtifacts);
	setLocalStorage(keyContinuePlayerStatus, playerStatus);
	return;
}

/*******************************************************/
/* buyDeleteService：カード削除サービス購入関数
/*******************************************************/
function buyDeleteService(deleteInfo, selectedCard){
	const index = myOriginalDeck.indexOf(selectedCard);
	if(!deleteInfo.stock || !canRemoveDeckCard(myOriginalDeck[index]) || deleteInfo.price > playerStatus.money){
		return false;
	}
	spliceOriginalDeck(index);
	payMoney(deleteInfo.price);
	updateMoneyDom();
	setupOriginalDeckBtnDom();
	deleteInfo.stock = false;
	playerStatus.Count.deleteServiceCount++;
	setLocalStorage(keyContinueOriginalDeck, myOriginalDeck);
	setLocalStorage(keyContinuePlayerStatus, playerStatus);
	$('.delete-area').removeClass('active');
	$('.delete-modal-body').html('');
	return true;
}

/*****************************************************************************************/
/* 宝箱イベント
/*****************************************************************************************/
/*******************************************************/
/* showEmptyRoomChest：飢えた顔で空になった宝箱を再開後も同じ状態で表示する
/*******************************************************/
function showEmptyRoomChest(){
	appendTalkingBtn('宝箱は空だった　塔へ上る').one('click', () => {
		removeLocalStorage(keyContinueTreasure);
		climbTowerContinue();
	});
}

/*******************************************************/
/* startGiftEvent：宝箱イベントを開始し、開封済みなら報酬を再表示する
/*******************************************************/
function startGiftEvent(){
	// ショップエリアとトークエリアを開放
	displayGiftEventArea();
	setLocalStorage(keyContinueFlag, continueFlag.giftArea);
	if(getLocalStorage(keyContinueTreasure)?.empty){
		showEmptyRoomChest();
		return;
	}
	if(getLocalStorage(keyContinueTreasure)?.opened){
		rewards = getLocalStorage(keyContinueReward) || [];
		showTreasureRewards();
		return;
	}
	const hungry = ownedArtifact('roomHungry');
	if(hungry?.amount.Count){
		hungry.amount.Count = 0;
		setLocalStorage(keyContinueArtifact, myArtifacts);
		setLocalStorage(keyContinueTreasure, {empty: true});
		updateArtifactDom();
		showEmptyRoomChest();
		return;
	}
	const mimicBtn = appendTalkingBtn('ミミックを倒す');
	mimicBtn.click((e) => {
		deleteTalkingBtn();
		knockDownMimicEvent();
	});
}

/*******************************************************/
/* knockDownMimicEvent：宝箱の種類と中身を抽選または復元し、開封操作を受け付ける
/*******************************************************/
function knockDownMimicEvent(){
	const treasuresInfo = {
		Red: {
			weight: 50,
			image: 'images/events/treasure_red.png',
			artifactInfo: {
				common: {weight: 75, rarity: artifactRarity.common},
				uncommon: {weight: 25, rarity: artifactRarity.uncommon},
				rare: {weight: 0, rarity: artifactRarity.rare},
			},
			moneyInfo: {
				weight: 50,
				minMoney: 23,
				maxMoney: 27,
			}
		},
		Blue: {
			weight: 33,
			image: 'images/events/treasure_blue.png',
			artifactInfo: {
				common: {weight: 35, rarity: artifactRarity.common},
				uncommon: {weight: 50, rarity: artifactRarity.uncommon},
				rare: {weight: 15, rarity: artifactRarity.rare},
			},
			moneyInfo: {
				weight: 35,
				minMoney: 45,
				maxMoney: 55,
			}
		},
		Gold: {
			weight: 17,
			image: 'images/events/treasure_gold.png',
			artifactInfo: {
				common: {weight: 0, rarity: artifactRarity.common},
				uncommon: {weight: 75, rarity: artifactRarity.uncommon},
				rare: {weight: 25, rarity: artifactRarity.rare},
			},
			moneyInfo: {
				weight: 50,
				minMoney: 68,
				maxMoney: 82,
			}
		},
	};
	let treasureBox = {};
	const bonusInfo = {
		common: {weight: 75, rarity: artifactRarity.common},
		uncommon: {weight: 25, rarity: artifactRarity.uncommon},
		rare: {weight: 0, rarity: artifactRarity.rare},
	};
	// 箱と報酬は同じ抽選結果を使う。再開時に中身だけを引き直さない。
	const lastTreasureInfo = getLocalStorage(keyContinueTreasure);
	const lastReward = getLocalStorage(keyContinueReward);
	if(lastTreasureInfo && lastReward){
		treasureBox = lastTreasureInfo;
		rewards = lastReward;
	} else {
		let selectInfo = {};
		let selectRarity;
		const selectRarityInfo = {};
		let moneyGetFlag = false;
		let bonusGetFlag = false;
		rewards = [];
		// 宝箱の種類抽選
		const totalWeight = Object.values(treasuresInfo).reduce((sum, item) => sum + item.weight, 0);
		let treasureRandom = Math.floor(Math.random() * totalWeight);
		for(const treasureBox of Object.values(treasuresInfo)){
			if(treasureRandom < treasureBox.weight){
				selectInfo = treasureBox;
				break;
			}
			treasureRandom -= treasureBox.weight;
		}
		treasureBox = selectInfo.image;
		// アーティファクトのレアリティ抽選
		const totalRarityWeight = Object.values(selectInfo.artifactInfo).reduce((sum, item) => sum + item.weight, 0);
		let rarityRandom = Math.floor(Math.random() * totalRarityWeight);
		for(const rarity of Object.values(selectInfo.artifactInfo)){
			if(rarityRandom < rarity.weight){
				selectRarity = rarity.rarity;
				break;
			}
			rarityRandom -= rarity.weight;
		}
		// アーティファクトの抽選
		const filteringArtifact = filteringNormalArtifact().filter(item => item.rarity === selectRarity);
		const treasureArtifact = shuffleArray(filteringArtifact).shift();
		// ゴールドの封入抽選
		let moneyAmount = 0;
		const moneyRandom = Math.floor(Math.random() * 100);
		if(moneyRandom < selectInfo.moneyInfo.weight){
			moneyAmount = Math.floor(
				Math.random() * (selectInfo.moneyInfo.maxMoney - selectInfo.moneyInfo.minMoney) + selectInfo.moneyInfo.minMoney
			);
			moneyGetFlag = true;
		}
		rewards.push({type: rewardType.money, getFlag: moneyGetFlag, amount: moneyAmount});
		rewards.push({type: rewardType.artifact, getFlag: true, amount: treasureArtifact, keyChoice: true});
		// アーティファクトによる追加報酬
		const bonusRelic = ownedArtifact('bonusRelic');
		if(bonusRelic && bonusRelic.amount.Count > 0){
			// アーティファクトのレアリティ抽選
			let selectBonusRarity = {};
			const bonusWeight = Object.values(bonusInfo).reduce((sum, item) => sum + item.weight, 0);
			let bonusRandom = Math.floor(Math.random() * bonusWeight);
			for(const bonus of Object.values(bonusInfo)){
				if(bonusRandom < bonus.weight){
					selectBonusRarity = bonus.rarity;
					break;
				}
				bonusRandom -= bonus.weight;
			}
			// アーティファクトの抽選
			const filteringBonusArtifact = filteringNormalArtifact()
				.filter(item => item.rarity === selectBonusRarity && item.name !== treasureArtifact.name);
			const bonusArtifact = shuffleArray(filteringBonusArtifact).shift();
			bonusGetFlag = true;
			rewards.push({type: rewardType.artifact, getFlag: bonusGetFlag, amount: bonusArtifact});
			bonusRelic.amount.Count--;
		}
		setLocalStorage(keyContinueTreasure, treasureBox);
		setLocalStorage(keyContinueReward, rewards);
	}
	console.log(rewards);
	const mimicPromise = animateKnockDownMimic();
	$.when(mimicPromise).done(() => {
		$('.enemies-area').html('');
		const treasure = $('<img>')
			.addClass('treasure-box')
			.attr('src', treasureBox);
		$('.enemies-area').append(treasure);
		const treasurePromise = treasure.animate({
			opacity: 1
		}, 1000);
		$.when(treasurePromise).done(() => {
			const mimicBtn = appendTalkingBtn('宝箱を拾う');
			mimicBtn.click((e) => {
				deleteTalkingBtn();
				getItemEvent();
			});
		});
	});
}

/*******************************************************/
/* getItemEvent：宝箱獲得イベント
/*******************************************************/
function getItemEvent(){
	// 再開時にテネブライ・ラピスの呪いを二重に受けないよう、開封済みか確認する。
	const treasure = getLocalStorage(keyContinueTreasure);
	if(treasure?.opened){
		return;
	}
	if(ownedArtifact('energyCurse')){
		getCurseToOriginalDeck('Wings');
	}
	setLocalStorage(keyContinueTreasure, {opened: true});
	// 宝箱オープン
	const treasurePromise = openTreasure();
	$.when(treasurePromise).done(showTreasureRewards);
}

/*******************************************************/
/* showTreasureRewards：宝箱の報酬を表示し、退出時に開封状態と報酬を消去してマップへ戻る
/*******************************************************/
function showTreasureRewards(){
	updateResultContentDom();
	$('.result-modal').addClass('active');
	// 戦闘報酬と共用するボタンなので、宝箱用の終了処理に切り替える。
	$('.skip-btn').off('click').click((e) => {
		rewards = [];
		removeLocalStorage(keyContinueTreasure);
		removeLocalStorage(keyContinueReward);
		hiddenBattleArea();
		climbTowerContinue();
	});
}
