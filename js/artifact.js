// アーティファクトの定義、抽選、獲得と効果の処理

/*****************************************************************************/
/* アーティファクト情報
/*****************************************************************************/
const artifactRarity = {starter: 'starter', common: 'common', uncommon: 'uncommon', rare: 'rare', boss: 'boss', shop: 'shop', event: 'event'};
const artifactdedicated = {common: 'common', gran: 'gran', djeeta: 'djeeta'};

const starterTest = {
	test: {
		name: 'TestArtifact',
		rarity: artifactRarity.starter,
		effect: `戦闘開始時、${buffStatus.attackUp.name}3。`,
		image: 'images/artifact/Amber.png',
		firstFunc: 'effectBuff',
		amount: {
			buffType: 'attackUp',
			buff: 1,
		}
	},
};

const normalArtifact = {
	/********************************* 初期 *************************************/
	recovery: {
		name: '剣の銀片',
		rarity: artifactRarity.starter,
		dedicated: artifactdedicated.gran,
		effect: '戦闘終了時、HP6回復。',
		image: 'images/artifact/SilverSword.png',
		endFunc: 'effectRecovery',
		amount: {
			recovery: 6,
		}
	},
	startDraw: {
		name: '杖の銀片',
		rarity: artifactRarity.starter,
		dedicated: artifactdedicated.djeeta,
		effect: '戦闘開始時、カード2枚を追加で引く。',
		image: 'images/artifact/SilverCane.png',
		firstFunc: 'effectDraw',
		amount: {
			draw: 2,
		}
	},
	/*********************************コモン*************************************/
	hitPoint7: {
		name: '栄華の指輪',
		rarity: artifactRarity.common,
		dedicated: artifactdedicated.common,
		effect: '最大HPが増加:7',
		image: 'images/artifact/CoronationRing.png',
		getFunc: 'effectGetMaxHP',
		amount: {
			maxHP: 7,
		}
	},
	attackUpGrade: {
		name: 'ギガス鋼',
		rarity: artifactRarity.common,
		dedicated: artifactdedicated.common,
		effect: '獲得時に、ランダムな2枚の「アタック」をアップグレードする。',
		image: 'images/artifact/Gigas.png',
		getFunc: 'effectRandomUpgrade',
		amount: {
			type: type.attack,
			count: 2,
		}
	},
	skillUpGrade: {
		name: '玉鋼',
		rarity: artifactRarity.common,
		dedicated: artifactdedicated.common,
		effect: '獲得時に、ランダムな2枚の「スキル」をアップグレードする。',
		image: 'images/artifact/Tamahagane.png',
		getFunc: 'effectRandomUpgrade',
		amount: {
			type: type.skill,
			count: 2,
		}
	},
	firstAttack: {
		name: '剣闘士の証',
		rarity: artifactRarity.common,
		dedicated: artifactdedicated.common,
		effect: '戦闘中最初のアタックは追加で8ダメージを与える。',
		image: 'images/artifact/ProofOfGladiator.png',
		firstFunc: 'effectBuff',
		amount: {
			buffType: 'firstAttackUp',
			buff: 8,
		}
	},
	noBlock: {
		name: '守護騎士の証',
		rarity: artifactRarity.common,
		dedicated: artifactdedicated.common,
		effect: 'ブロック無しでターン終了した時、6ブロックを得る',
		image: 'images/artifact/ProofOfDefender.png',
		turnEndFunc: 'effectDefenseForNoBlock',
		amount: {
			block: 6,
		}
	},
	shopRecovery: {
		name: '聖職者の証',
		rarity: artifactRarity.common,
		dedicated: artifactdedicated.common,
		effect: 'ショップに来店するたび、HPを15回復。',
		image: 'images/artifact/ProofOfClergyman.png',
		shopFunc: 'effectRecovery',
		amount: {
			recovery: 6,
		}
	},
	allWeak: {
		name: '魔導士の証',
		rarity: artifactRarity.common,
		dedicated: artifactdedicated.common,
		effect: `戦闘開始時、敵全体に${buffStatus.weak.name}1を与える。`,
		image: 'images/artifact/ProofOfMage.png',
		firstFunc: 'effectAllDebuff',
		amount: {
			debuff: 1,
			debuffType: 'weak',
		}
	},
	firstEnergy: {
		name: '盗賊の証',
		rarity: artifactRarity.common,
		dedicated: artifactdedicated.common,
		effect: '戦闘開始時、1エナジーを得る。',
		image: 'images/artifact/ProofOfBandit.png',
		firstFunc: 'effectGetEnergy',
		amount: {
			energy: 1,
		}
	},
	firstDraw: {
		name: '魔剣士の証',
		rarity: artifactRarity.common,
		dedicated: artifactdedicated.common,
		effect: '戦闘開始時、カード2枚を追加で引く。',
		image: 'images/artifact/ProofOfSwordsman.png',
		firstFunc: 'effectDraw',
		amount: {
			draw: 2,
		}
	},
	firstStrength: {
		name: '格闘士の証',
		rarity: artifactRarity.common,
		dedicated: artifactdedicated.common,
		effect: `戦闘開始時、${buffStatus.attackUp.name}1獲得。`,
		image: 'images/artifact/ProofOfCombat.png',
		firstFunc: 'effectBuff',
		amount: {
			buffType: 'attackUp',
			buff: 1,
		}
	},
	firstAgility: {
		name: '射手の証',
		rarity: artifactRarity.common,
		dedicated: artifactdedicated.common,
		effect: `戦闘開始時、${buffStatus.dexterity.name}1を得る。`,
		image: 'images/artifact/ProofOfArcher.png',
		firstFunc: 'effectBuff',
		amount: {
			buffType: 'dexterity',
			buff: 1,
		}
	},
	firstRecovery: {
		name: '吟遊詩人の証',
		rarity: artifactRarity.common,
		dedicated: artifactdedicated.common,
		effect: '戦闘開始時、HP2回復。',
		image: 'images/artifact/ProofOfBard.png',
		firstFunc: 'effectRecovery',
		amount: {
			recovery: 2,
		}
	},
	everyTrunEnergy: {
		name: '槍騎兵の証',
		rarity: artifactRarity.common,
		dedicated: artifactdedicated.common,
		effect: '3ターンごとに、1エナジーを得る。',
		image: 'images/artifact/ProofOfLancer.png',
		firstFunc: 'effectGetEnergyEvery',
		turnFunc: 'effectGetEnergyEvery',
		amount: {
			Count: 0,
			every: 3,
			energy: 1,
		}
	},
	twice: {
		name: '双剣士の証',
		rarity: artifactRarity.common,
		dedicated: artifactdedicated.common,
		effect: 'アタックの使用10回ごとにダメージが2倍になる。',
		image: 'images/artifact/ProofOfTwinSwordsman.png',
		attackFunc: 'effectAttaclTwiceEvery',
		amount: {
			Count: 0,
			every: 10,
		}
	},
	tenAttackEnergy: {
		name: '森人の証',
		rarity: artifactRarity.common,
		dedicated: artifactdedicated.common,
		effect: 'アタックを10枚プレイするたび、1エナジーを得る。',
		image: 'images/artifact/ProofOfDweller.png',
		attackFunc: 'effectGetEnergyEvery',
		amount: {
			Count: 0,
			every: 10,
			energy: 1,
		}
	},
	Counter: {
		name: '重竜騎兵の証',
		rarity: artifactRarity.common,
		dedicated: artifactdedicated.common,
		effect: 'ダメージを受けるたび、敵に3の反撃ダメージを与える。',
		image: 'images/artifact/ProofOfDragoon.png',
		amount: {
			damage: 3,
		}
	},
	noAttackEnergy: {
		name: '僧兵の証',
		rarity: artifactRarity.common,
		dedicated: artifactdedicated.common,
		effect: 'このターン、「アタック」を1枚もプレイしなかった場合、次のターン開始時、1エナジーを得る。',
		image: 'images/artifact/ProofOfMonk.png',
		turnFunc: 'effectGetEnergyNoAttack',
		amount: {
			energy: 1,
		}
	},
	damageBuff: {
		name: '義弓の証',
		rarity: artifactRarity.common,
		dedicated: artifactdedicated.common,
		effect: '自分がアタックで与える、ブロックされなかった4以下のダメージを5ダメージに増加する。',
		image: 'images/artifact/ProofOfRobinHood.png',
	},
	eliteHpDown: {
		name: '契約者の証',
		rarity: artifactRarity.common,
		dedicated: artifactdedicated.common,
		effect: 'エリート部屋にいる敵のHPが25%低下する。',
		image: 'images/artifact/ProofOfContractHolder.png',
	},
	takenDraw: {
		name: '尊命の証',
		rarity: artifactRarity.common,
		dedicated: artifactdedicated.common,
		effect: '戦闘中初めてHPを失うと、カードを3枚引く。',
		image: 'images/artifact/ProofOfOrder.png',
		lossHPFunc: 'effectDrawLossHP',
		amount: {
			draw: 3,
		}
	},
	firstBlock: {
		name: '盾騎士の証',
		rarity: artifactRarity.common,
		dedicated: artifactdedicated.common,
		effect: '戦闘開始時に10ブロックを得る。',
		image: 'images/artifact/ProofOfShielder.png',
		firstFunc: 'effectDefense',
		amount: {
			block: 10,
		}
	},
	restDraw: {
		name: 'コーデックス',
		rarity: artifactRarity.common,
		dedicated: artifactdedicated.common,
		effect: '休憩時にカードを1枚獲得する。',
		image: 'images/artifact/Codex.png',
		breakFunc: 'effectChooseCards',
	},
	restRecovery: {
		name: 'キャンプセット',
		rarity: artifactRarity.common,
		dedicated: artifactdedicated.common,
		effect: '休憩時に追加で15HPが回復する。',
		image: 'images/artifact/Camp.png',
		breakFunc: 'effectRecovery',
		amount: {
			recovery: 15,
		}
	},
	restEnergy: {
		name: 'シロップ',
		rarity: artifactRarity.common,
		dedicated: artifactdedicated.common,
		effect: '休憩場所を通過した次の戦闘において、2エナジーを得た状態でスタートする。',
		image: 'images/artifact/Syrup.png',
		firstFunc: 'effectGetEnergyFlag',
		amount: {
			flag: false,
			energy: 2,
		}
	},
	shopService: {
		name: '金露果',
		rarity: artifactRarity.common,
		dedicated: artifactdedicated.common,
		effect: '商人のカード削除サービスの費用が50ゴールドに固定される。',
		image: 'images/artifact/Apple.png',
	},
	insertDeckMoney: {
		name: '聖性の経典',
		rarity: artifactRarity.common,
		dedicated: artifactdedicated.common,
		effect: 'デッキにカードを追加するたび、9ゴールドを得る。',
		image: 'images/artifact/Sutra.png',
		amount: {
			money: 9,
		}
	},
	curseMount: {
		name: '八寒の護符',
		rarity: artifactRarity.common,
		dedicated: artifactdedicated.common,
		effect: '次に受ける「呪い」を2回まで無効にする。',
		image: 'images/artifact/CurseAmulet.png',
		amount: {
			Count: 2,
		},
	},
	randomRoom: {
		name: '封印櫃',
		rarity: artifactRarity.common,
		dedicated: artifactdedicated.common,
		effect: 'ランダム部屋4部屋毎に財宝部屋が出現する。',
		image: 'images/artifact/Sealed.png',
		amount: {Count: 0},
	},
	potionBelt: {
		name: 'ポーションベルト',
		rarity: artifactRarity.common,
		dedicated: artifactdedicated.common,
		effect: '獲得時、ポーションスロットを2つ得る。',
		image: 'images/artifact/PotionBelt.svg',
		getFunc: 'effectPotionBelt',
	},
	potionRecovery: {
		name: '海神の扇尾',
		rarity: artifactRarity.common,
		dedicated: artifactdedicated.common,
		effect: 'ポーションを使用するたび、HP5回復。',
		image: 'images/artifact/FanTail.png',
	},
	halfAttackUp: {
		name: '渦琥珀',
		rarity: artifactRarity.common,
		dedicated: artifactdedicated.gran,
		effect: `HPが50％以下になると、${buffStatus.attackUp.name}3を得る。グラン専用`,
		image: 'images/artifact/Amber.png',
	},
	AdditionalPoison: {
		name: 'アルナスルの矢じり',
		rarity: artifactRarity.common,
		dedicated: artifactdedicated.djeeta,
		effect: `敵に${buffStatus.poison.name}を与えるたび、追加で${buffStatus.poison.name}1を与える。ジータ専用`,
		image: 'images/artifact/Arrowhead.png',
	},
	/*********************************アンコモン*************************************/
	hitPoint10: {
		name: '覇業の指輪',
		rarity: artifactRarity.uncommon,
		dedicated: artifactdedicated.common,
		effect: '最大HPが増加:10',
		image: 'images/artifact/LineageRing.png',
		getFunc: 'effectGetMaxHP',
		amount: {
			maxHP: 10,
		}
	},
	attackUpgrade: {
		name: '極到の暁',
		rarity: artifactRarity.uncommon,
		dedicated: artifactdedicated.common,
		effect: '「アタック」を獲得するたび、それをアップグレードする。',
		image: 'images/artifact/Dawn.png',
	},
	skillUpgrade: {
		name: '極到の雫',
		rarity: artifactRarity.uncommon,
		dedicated: artifactdedicated.common,
		effect: '「スキル」を獲得するたび、それをアップグレードする。',
		image: 'images/artifact/Drop.png',
	},
	powerUpgrade: {
		name: '極到の星',
		rarity: artifactRarity.uncommon,
		dedicated: artifactdedicated.common,
		effect: '「パワー」を獲得するたび、それを「アップグレード」する。',
		image: 'images/artifact/Star.png',
	},
	potionDrop: {
		name: '錬金術師の証',
		rarity: artifactRarity.uncommon,
		dedicated: artifactdedicated.common,
		effect: '戦闘終了後に必ずポーションをドロップする。',
		image: 'images/artifact/ProofOfAlchemist.png',
	},
	everyAllDamage: {
		name: '侍の証',
		rarity: artifactRarity.uncommon,
		dedicated: artifactdedicated.common,
		effect: 'ターン開始時、敵全体に3ダメージを与える。',
		image: 'images/artifact/ProofOfSamurai.png',
		turnFunc: 'effectAllAttack',
		amount: {
			attack: 3,
		}
	},
	threeSkillAllD: {
		name: '忍の証',
		rarity: artifactRarity.uncommon,
		dedicated: artifactdedicated.common,
		effect: '1ターンの間に「スキル」を3枚プレイするたび、敵全体に5ダメージを与える。',
		image: 'images/artifact/ProofOfNinja.png',
		skillFunc: 'effectAttackEveryskill',
		amount: {
			attack: 5,
		}
	},
	threeAttackPower: {
		name: '剣聖の証',
		rarity: artifactRarity.uncommon,
		dedicated: artifactdedicated.common,
		effect: `1ターンに3枚の「アタック」をプレイするたび、${buffStatus.attackUp.name}1を得る。`,
		image: 'images/artifact/ProofOfSwordSaint.png',
		attackFunc: 'effectBuffEveryAttack',
		amount: {
			buff: 1,
			buffType: 'attackUp',
		}
	},
	threeAttackDexterity: {
		name: '撃手の証',
		rarity: artifactRarity.uncommon,
		dedicated: artifactdedicated.common,
		effect: `1ターンに3枚の「アタック」をプレイするたび、${buffStatus.dexterity.name}1を得る。`,
		image: 'images/artifact/ProofOfShooter.png',
		attackFunc: 'effectBuffEveryAttack',
		amount: {
			buff: 1,
			buffType: 'dexterity',
		}
	},
	secondTurnBlock: {
		name: '賢者の証',
		rarity: artifactRarity.uncommon,
		dedicated: artifactdedicated.common,
		effect: '2ターン目開始時、14ブロックを得る。',
		image: 'images/artifact/ProofOfSage.png',
		turnFunc: 'effectDefenseTurn',
		amount: {
			turn: 2,
			block: 14,
		}
	},
	bossRecovery: {
		name: '暗殺者の証',
		rarity: artifactRarity.uncommon,
		dedicated: artifactdedicated.common,
		effect: 'ボスとの戦闘開始時、HP25回復。',
		image: 'images/artifact/ProofOfAssassin.png',
		firstFunc: 'effectRecoveryBoss',
		amount: {
			recovery: 25,
		}

	},
	threeAttackBlock: {
		name: '楽師の証',
		rarity: artifactRarity.uncommon,
		dedicated: artifactdedicated.common,
		effect: '1ターンに3枚の「アタック」をプレイするたび、4のブロックを得る。',
		image: 'images/artifact/ProofOfMusician.png',
		attackFunc: 'effectDefenseEveryAttack',
		amount: {
			block: 4,
		}
	},
	shuffleEnergy: {
		name: '踊手の証',
		rarity: artifactRarity.uncommon,
		dedicated: artifactdedicated.common,
		effect: 'デッキを3回シャッフルするたび、2エナジーを得る。',
		image: 'images/artifact/ProofOfDancer.png',
		shuffleFunc: 'effectGetEnergyEvery',
		amount: {
			Count: 0,
			every: 3,
			energy: 2,
		}
	},
	knockEnergyAndDraw: {
		name: 'オミナス・アミュレット',
		rarity: artifactRarity.uncommon,
		dedicated: artifactdedicated.common,
		effect: '敵を倒すと、1エナジーを得て、カードを1枚引く。',
		image: 'images/artifact/OminousAmulet.png',
		amount: {
			draw: 1,
			energy: 1,
		}
	},
	tenPlayDraw: {
		name: 'オミナス・フィアン',
		rarity: artifactRarity.uncommon,
		dedicated: artifactdedicated.common,
		effect: 'カードを10枚プレイするたび、カードを1枚引く。',
		image: 'images/artifact/OminousFian.png',
		playFunc: 'effectDrawEvery',
		amount: {
			Count: 0,
			every: 10,
			draw: 1,
		}
	},
	dyingRecovery: {
		name: 'オミナス・ゴブレット',
		rarity: artifactRarity.uncommon,
		dedicated: artifactdedicated.common,
		effect: '戦闘終了時のHPが50％以下の場合、HP12回復',
		image: 'images/artifact/OminousGoblet.png',
		endFunc: 'effectRecoveryIfHalfLife',
		amount: {
			recovery: 12,
		}
	},
	skipBonus: {
		name: 'オミナス・ホーン',
		rarity: artifactRarity.uncommon,
		dedicated: artifactdedicated.common,
		effect: 'カード報酬をスキップするたびに最大HPが+2',
		image: 'images/artifact/OminousHorn.png',
	},
	everyDeckRecovery: {
		name: 'オミナス・ペンダント',
		rarity: artifactRarity.uncommon,
		dedicated: artifactdedicated.common,
		effect: 'デッキのカード5枚ごとに、HP3回復。(休憩場所入室時に発動)',
		image: 'images/artifact/OminousPendant.png',
		restFunc: 'effectRecoveryEveryDeck',
		amount: {
			recovery: 3,
		}
	},
	getcurseHP: {
		name: 'オミナス・リング',
		rarity: artifactRarity.uncommon,
		dedicated: artifactdedicated.common,
		effect: '呪いを獲得するたび、最大HPが増加:6.',
		image: 'images/artifact/OminousRing.png',
	},
	everyPowerCostDown: {
		name: 'オミナス・ストーン',
		rarity: artifactRarity.uncommon,
		dedicated: artifactdedicated.common,
		effect: '「パワー」をプレイ時、このターンの間手札のランダムなカード1枚のコストが0になる。',
		image: 'images/artifact/OminousStone.png',
		powerFunc: 'effectRandomCostDown',
	},
	playCurse: {
		name: 'オミナス・ホイッスル',
		rarity: artifactRarity.uncommon,
		dedicated: artifactdedicated.common,
		effect: '使用不可の呪いがプレイできるようになる。呪いをプレイすると、HP1を失い、廃棄する。',
		image: 'images/artifact/OminousWhistle.png',
	},
	bonusRelic: {
		name: '虚ろなる鍵',
		rarity: artifactRarity.uncommon,
		dedicated: artifactdedicated.common,
		effect: '次に開封する2つ目の宝箱まで、2つのレリックが入っている。(ボスの宝箱を除く)',
		image: 'images/artifact/Key.png',
		amount: {
			Count: 2,
		}
	},
	fourChoice: {
		name: 'ラジエルの書',
		rarity: artifactRarity.uncommon,
		dedicated: artifactdedicated.common,
		effect: '報酬のカード選択画面で、3枚ではなく4枚のカードから選択できるようになる。',
		image: 'images/artifact/Raziel.png',
	},
	newArrival: {
		name: 'プレミアムエビフライ',
		rarity: artifactRarity.uncommon,
		dedicated: artifactdedicated.common,
		effect: '商人が販売するカード、レリック、ポーションは売り切れにならず、価格は20％割引される。',
		image: 'images/artifact/Shrimp.png',
	},
	powerfulDefenseDown: {
		name: '拍動の心臓',
		rarity: artifactRarity.uncommon,
		dedicated: artifactdedicated.gran,
		effect: `${buffStatus.defenseDown.name}を持つ敵へのダメージが50％ではなく、75％増加する。グラン専用`,
		image: 'images/artifact/Heart.png',
	},
	HPDownBlock: {
		name: '光輝の神鏡',
		rarity: artifactRarity.uncommon,
		dedicated: artifactdedicated.gran,
		effect: 'HPが失われるたび、次のターン開始時に、3ブロックを得る。グラン専用',
		image: 'images/artifact/Mirror.png',
		lossHPFunc: 'effectCount',
		amount: {
			flag: false,
			Count: 0,
			block: 3,
		}
	},
	threeknives: {
		name: '漆黒の棘翅',
		rarity: artifactRarity.uncommon,
		dedicated: artifactdedicated.djeeta,
		effect: '戦闘開始時に3枚のナイフを手札に加える。ジータ専用',
		image: 'images/artifact/Thorn.png',
		firstFunc: 'effectAddCommonCard',
		amount: {
			commonCard: 'Knife',
			count: 3,
		}
	},
	powerfulWeak: {
		name: '信仰の神代木',
		rarity: artifactRarity.uncommon,
		dedicated: artifactdedicated.djeeta,
		effect: `${buffStatus.weak.name}による敵のアタックダメージ減少率が25%から40%になる。ジータ専用`,
		image: 'images/artifact/SacredTree.png',
	},
	/*********************************レア*************************************/
	hitPoint14: {
		name: '至極の指輪',
		rarity: artifactRarity.rare,
		dedicated: artifactdedicated.common,
		effect: '最大HPが増加:14',
		image: 'images/artifact/IntricacyRing.png',
		getFunc: 'effectGetMaxHP',
		amount: {
			maxHP: 14,
		}
	},
	invalidWeak: {
		name: '豪傑の証',
		rarity: artifactRarity.rare,
		dedicated: artifactdedicated.common,
		effect: `${buffStatus.weak.name}を受けない。`,
		image: 'images/artifact/ProofOfMightyman.png',
	},
	mitigation: {
		name: '聖騎士の証',
		rarity: artifactRarity.rare,
		dedicated: artifactdedicated.common,
		effect: 'ブロックできなかった5以下のダメージを1に軽減する。',
		image: 'images/artifact/ProofOfPaladin.png',
	},
	Reraise: {
		name: '波動の証',
		rarity: artifactRarity.rare,
		dedicated: artifactdedicated.common,
		effect: '戦闘不能になりそうになると最大HPの50%を回復する(一度きり)',
		image: 'images/artifact/ProofOfWaves.png',
		amount: {
			Count: 1,
		}
	},
	thirdTurnBlock: {
		name: '使役者の証',
		rarity: artifactRarity.rare,
		dedicated: artifactdedicated.common,
		effect: '3ターン目開始時、18ブロックを得る。',
		image: 'images/artifact/ProofOfSummoner.png',
		turnFunc: 'effectDefenseTurn',
		amount: {
			turn: 3,
			block: 18,
		}
	},
	redraw: {
		name: '大立者の証',
		rarity: artifactRarity.rare,
		dedicated: artifactdedicated.common,
		effect: '戦闘開始時、好きなカードを捨てて同じ枚数のカードを引く。',
		image: 'images/artifact/ProofOfKing.png',
		firstFunc: 'effectRedraw',
		amount: {
			count: 3,
		}
	},
	noCardDraw: {
		name: '陰陽の証',
		rarity: artifactRarity.rare,
		dedicated: artifactdedicated.common,
		effect: '手札にカードが1枚もない時に、カードを1枚引く。',
		image: 'images/artifact/ProofOfCosmicForces.png',
	},
	invalidFrail: {
		name: '古豪の証',
		rarity: artifactRarity.rare,
		dedicated: artifactdedicated.common,
		effect: `${buffStatus.frail.name}にならない。`,
		image: 'images/artifact/ProofOfPowerhouse.png',
	},
	everyDamageCut: {
		name: '復讐者の証',
		rarity: artifactRarity.rare,
		dedicated: artifactdedicated.common,
		effect: `6ターン毎に、${buffStatus.damageCut.name}1を得る。`,
		image: 'images/artifact/ProofOfAvenger.png',
		firstFunc: 'effectBuffEvery',
		turnFunc: 'effectBuffEvery',
		amount: {
			Count: 0,
			every: 6,
			buff: 1,
			buffType: 'damageCut',
		}
	},
	everyPowerRecovery: {
		name: '奏者の証',
		rarity: artifactRarity.rare,
		dedicated: artifactdedicated.common,
		effect: '「パワー」をプレイするたび、HP2回復。',
		image: 'images/artifact/ProofOfPlayer.png',
		powerFunc: 'effectRecovery',
		amount: {
			recovery: 2,
		}
	},
	AccumulationEnergy: {
		name: 'テルマ',
		rarity: artifactRarity.rare,
		dedicated: artifactdedicated.common,
		effect: '使用しなかったエナジーが蓄積されていく。',
		image: 'images/artifact/Thelma.png',
	},
	firstArmor: {
		name: 'オメガの器',
		rarity: artifactRarity.rare,
		dedicated: artifactdedicated.common,
		effect: `戦闘開始時、${buffStatus.armor.name}4を得る。`,
		image: 'images/artifact/Omega.png',
		firstFunc: 'effectBuff',
		amount: {
			buff: 4,
			buffType: 'armor',
		}
	},
	retentionBlock: {
		name: 'ガフスキー',
		rarity: artifactRarity.rare,
		dedicated: artifactdedicated.common,
		effect: 'ターン開始時、すべてのブロックを失うのではなく、15ブロックを失う。(残ったブロックは保持される)',
		image: 'images/artifact/Gavsky.png',
	},
	starFragment: {
		name: '星の欠片',
		rarity: artifactRarity.rare,
		dedicated: artifactdedicated.common,
		effect: '7ターン目の終了時、すべての敵に52ダメージを与える。',
		image: 'images/artifact/StarFragment.png',
		turnEndFunc: 'effectAttackTurn',
		amount: {
			turn: 7,
			attack: 52,
		}
	},
	restAttackUp: {
		name: '幻麗の犀牙',
		rarity: artifactRarity.rare,
		dedicated: artifactdedicated.common,
		effect: `休憩場所で${buffStatus.attackUp.name}1を獲得。(最大3回)`,
		image: 'images/artifact/FantosmikFenftooth.png',
		firstFunc: 'effectBuffWithCount',
		amount: {
			Count: 0,
			max: 3,
			buffType: 'attackUp',
		}
	},
	AdditionalRemuneration: {
		name: '幻麗の小槌',
		rarity: artifactRarity.rare,
		dedicated: artifactdedicated.common,
		effect: '通常の敵が追加でカードをドロップするようになる。',
		image: 'images/artifact/FantosmikMaylet.png',
	},
	firstDisable: {
		name: '幻麗の玉石',
		rarity: artifactRarity.rare,
		dedicated: artifactdedicated.common,
		effect: '戦闘中、最初のHPの損失を無効化する。',
		image: 'images/artifact/FantosmikGemme.png',
		firstFunc: 'effectBuff',
		amount: {
			buff: 1,
			buffType: 'illusion',
		}
	},
	restRemove: {
		name: '幻麗の明鉱',
		rarity: artifactRarity.rare,
		dedicated: artifactdedicated.common,
		effect: '休憩場所でカードの削除ができるようになる。',
		image: 'images/artifact/FantosmikLanterne.png',
		firstFunc: '',
		amount: {
			draw: 2,
		}
	},
	cursePower: {
		name: '幻麗の紋章',
		rarity: artifactRarity.rare,
		dedicated: artifactdedicated.common,
		effect: `戦闘開始時、デッキの呪い1枚につき、${buffStatus.attackUp.name}1を得る。`,
		image: 'images/artifact/FantosmikCreste.png',
		firstFunc: 'effectCursePower'
	},
	HPMitigation: {
		name: '金華面具',
		rarity: artifactRarity.rare,
		dedicated: artifactdedicated.common,
		effect: 'HP喪失時、その値を1軽減する。',
		image: 'images/artifact/JinyaoMianju.png',
		firstFunc: '',
		amount: {
			draw: 2,
		}
	},
	goldCoin: {
		name: '金華名鏡',
		rarity: artifactRarity.rare,
		dedicated: artifactdedicated.common,
		effect: '金貨300獲得。',
		image: 'images/artifact/JinyaoMingjing.png',
		getFunc: 'effectGetMoney',
		amount: {
			money: 300,
		}
	},
	discardDraw: {
		name: '金華革帯',
		rarity: artifactRarity.rare,
		dedicated: artifactdedicated.common,
		effect: 'カードを廃棄するたび、手札にランダムなカードを加える。',
		image: 'images/artifact/JinyaoYaodai.png',
		discardFunc: 'effectAddRandomCard',
		amount: {
			count: 1,
		}
	},
	fewPlayDraw: {
		name: '金華旗幟',
		rarity: artifactRarity.rare,
		dedicated: artifactdedicated.common,
		effect: 'あなたが1ターンにプレイしたカードの枚数が3枚以下だったとき、次のターン開始時、カードを追加で3枚引く。',
		image: 'images/artifact/JinyaoQizhi.png',
		turnFunc: 'effectDrawBelowThreePlay',
		amount: {
			draw: 3,
		}
	},
	flying: {
		name: '金華羽飾',
		rarity: artifactRarity.rare,
		dedicated: artifactdedicated.common,
		effect: '次の部屋を選択する時、あなたは3回まで道を無視して飛ぶことが出来る。',
		image: 'images/artifact/JinyaoYushi.png',
		amount: {Count: 3}
	},
	everyDiscardAllAttack: {
		name: '金華銅鑼',
		rarity: artifactRarity.rare,
		dedicated: artifactdedicated.gran,
		effect: 'カードを廃棄するたび、敵全体に3ダメージを与える。グラン専用',
		image: 'images/artifact/JinyaoTongluo.png',
		discardFunc: 'effectAllAttack',
		amount: {
			attack: 3,
		}
	},
	defenseDownAndWeak: {
		name: '金華覆装',
		rarity: artifactRarity.rare,
		dedicated: artifactdedicated.gran,
		effect: `敵に${buffStatus.defenseDown.name}を与えると${buffStatus.weak.name}1も与える。グラン専用`,
		image: 'images/artifact/JinyaoMianzhao.png',
	},
	powerfulRecovery: {
		name: '冷氷の葉',
		rarity: artifactRarity.rare,
		dedicated: artifactdedicated.gran,
		effect: '戦闘中の回復を50％増加。グラン専用',
		image: 'images/artifact/FrozenFoliole.png',
	},
	everyTrashRandomAttack: {
		name: '降引の像',
		rarity: artifactRarity.rare,
		dedicated: artifactdedicated.djeeta,
		effect: 'ターン中にカードを1枚捨てるたび、ランダムな敵に3ダメージを与える。ジータ専用',
		image: 'images/artifact/GoddessFigurine.png',
		trashFunc: 'effectRandomAttack',
		amount: {
			attack: 3,
		}
	},
	everyTrashBlock: {
		name: '降呼の楔',
		rarity: artifactRarity.rare,
		dedicated: artifactdedicated.djeeta,
		effect: 'ターン中にカードを1枚捨てるたび、3ブロックを得る。ジータ専用',
		image: 'images/artifact/HailingCusp.png',
		trashFunc: 'effectDefense',
		amount: {
			block: 3,
		}
	},
	poisonInfection: {
		name: 'ローズクリスタル',
		rarity: artifactRarity.rare,
		dedicated: artifactdedicated.djeeta,
		effect: `倒した敵に蓄積していた${buffStatus.poison.name}をランダムな敵に付与する。ジータ専用`,
		image: 'images/artifact/Rose.png',
	},
	/*********************************BOSS*************************************/
	energyNoGold: {
		name: '灼滅の焔角',
		rarity: artifactRarity.boss,
		dedicated: artifactdedicated.common,
		effect: 'ターン開始時に、1エナジーを得る。ゴールドを入手できなくなる。',
		image: 'images/artifact/Annihilation.png',
		firstFunc: 'effectGetEnergy',
		turnFunc: 'effectGetEnergy',
		amount: {
			energy: 1,
		}
	},
	energySixPlay: {
		name: '氷獄の結晶',
		rarity: artifactRarity.boss,
		dedicated: artifactdedicated.common,
		effect: 'ターン開始時に、1エナジーを得る。1ターンの間に、6枚までしかカードを使えなくなる。',
		image: 'images/artifact/Prison.png',
		firstFunc: 'effectGetEnergy',
		turnFunc: 'effectGetEnergy',
		amount: {
			energy: 1,
		}
	},
	energyEnemyPower: {
		name: '裁考の水晶',
		rarity: artifactRarity.boss,
		dedicated: artifactdedicated.common,
		effect: `ターン開始時に、1エナジーを得る。戦闘開始時、すべての敵は${buffStatus.attackUp.name}1を得る。`,
		image: 'images/artifact/Judgment.png',
		firstFunc: 'effectGetEnergyAndEnemyBuff',
		turnFunc: 'effectGetEnergy',
		amount: {
			energy: 1,
			buff: 1,
			buffType: 'attackUp',
		}
	},
	energyChooseOne: {
		name: '人馬の円盤',
		rarity: artifactRarity.boss,
		dedicated: artifactdedicated.common,
		effect: 'ターン開始時に、1エナジーを得る。報酬のカード選択画面で、選択できるカードが2枚減る。',
		image: 'images/artifact/Horse.png',
		firstFunc: 'effectGetEnergy',
		turnFunc: 'effectGetEnergy',
		amount: {
			energy: 1,
		}
	},
	energyNotOmen: {
		name: '妃光の水晶',
		rarity: artifactRarity.boss,
		dedicated: artifactdedicated.common,
		effect: 'ターン開始時に、1エナジーを得る。敵の行動予測がわからなくなる。',
		image: 'images/artifact/Crystal.png',
		firstFunc: 'effectGetEnergy',
		turnFunc: 'effectGetEnergy',
		amount: {
			energy: 1,
		}
	},
	energyNoBreak: {
		name: '幻魔の破片',
		rarity: artifactRarity.boss,
		dedicated: artifactdedicated.common,
		effect: 'ターン開始時に、1エナジーを得る。休憩場所で休息ができなくなる。',
		image: 'images/artifact/Genma.png',
		firstFunc: 'effectGetEnergy',
		turnFunc: 'effectGetEnergy',
		amount: {
			energy: 1,
		}
	},
	energyNoPotion: {
		name: '炎金環',
		rarity: artifactRarity.boss,
		dedicated: artifactdedicated.common,
		effect: 'ターン開始時に、1エナジーを得る。ポーションを入手できなくなる。',
		image: 'images/artifact/SmolderingHoop.png',
		firstFunc: 'effectGetEnergy',
		turnFunc: 'effectGetEnergy',
		amount: {
			energy: 1,
		}
	},
	energyCurse: {
		name: 'テネブライ・ラピス',
		rarity: artifactRarity.boss,
		dedicated: artifactdedicated.common,
		effect: 'ターン開始時に、1エナジーを得る。宝箱を開けるたびに呪いを獲得。(ボスの宝箱は除く。)',
		image: 'images/artifact/TenebraeLapis.png',
		firstFunc: 'effectGetEnergy',
		turnFunc: 'effectGetEnergy',
		amount: {
			energy: 1,
		}
	},
	energyNoBlackSmithing: {
		name: 'プロミネンストーチ',
		rarity: artifactRarity.boss,
		dedicated: artifactdedicated.common,
		effect: 'ターン開始時、1エナジーを得る。休憩場所で鍛冶ができなくなる。',
		image: 'images/artifact/Prominence.png',
		firstFunc: 'effectGetEnergy',
		turnFunc: 'effectGetEnergy',
		amount: {
			energy: 1,
		}
	},
	energyBoss: {
		name: '灼滅の金剛杵',
		rarity: artifactRarity.boss,
		dedicated: artifactdedicated.common,
		effect: 'ボスとエリートとの戦闘において、ターン開始時に、1エナジーを得る。',
		image: 'images/artifact/InfernalVajra.png',
		firstFunc: 'effectGetEnergyIfBossAndSpecial',
		turnFunc: 'effectGetEnergyIfBossAndSpecial',
		amount: {
			energy: 1,
		}
	},
	eliteAdditionalRemuneration: {
		name: '蒼の羽根',
		rarity: artifactRarity.boss,
		dedicated: artifactdedicated.common,
		effect: 'エリートを倒すと2個のレリックをドロップするようになる。',
		image: 'images/artifact/Blue.png',
		firstFunc: '',
		amount: {
			draw: 2,
		}
	},
	twoRemove: {
		name: 'ナーヴマテリアル',
		rarity: artifactRarity.boss,
		dedicated: artifactdedicated.common,
		effect: '獲得時、2枚のカードをデッキから削除する。',
		image: 'images/artifact/NarveMaterial.png',
		getFunc: 'effectSelectRemove',
		amount: {
			count: 2,
		}
	},
	changeAndUpgrade: {
		name: '祖なる欠片',
		rarity: artifactRarity.boss,
		dedicated: artifactdedicated.common,
		effect: '獲得時、3枚のカードを選択して変化させ、それらをアップグレードする。',
		image: 'images/artifact/LineageFragment.png',
		getFunc: 'effectSelectChangeAndUpgrade',
		amount: {
			count: 3,
		}
	},
	drawAndConfusion: {
		name: 'イグナイトラブル',
		rarity: artifactRarity.boss,
		dedicated: artifactdedicated.common,
		effect: `ターン開始時、2枚カードを追加で引く。戦闘開始時に${buffStatus.confusion.name}。`,
		image: 'images/artifact/SmolderingRubble.png',
		// 混乱は初手を引く前に適用するため、開始時のキューでは追加ドローだけ行う。
		firstFunc: 'effectDraw',
		turnFunc: 'effectDraw',
		amount: {
			draw: 2,
		}
	},
	NoTrash: {
		name: '機神の基板',
		rarity: artifactRarity.boss,
		dedicated: artifactdedicated.common,
		effect: 'ターン終了時に、手札を捨てなくなる。',
		image: 'images/artifact/AutomagodPlating.png',
	},
	getCurseAndRelic: {
		name: '終末の暗晶',
		rarity: artifactRarity.boss,
		dedicated: artifactdedicated.common,
		effect: '特異な呪いとレリックx3を獲得する。',
		image: 'images/artifact/TearsOfApocalypse.png',
		getFunc: 'effectGetCurseAndGetArtifact',
		amount: {
			curse: 'Wings',
			count: 1,
		}
	},
	House: {
		name: 'アルテマメモリ',
		rarity: artifactRarity.boss,
		dedicated: artifactdedicated.common,
		effect: 'ポーションを1個獲得する。ゴールド50獲得。カードを1枚獲得する。ランダムなカードを1枚アップグレードする。',
		image: 'images/artifact/UltimateMemory.png',
		getFunc: 'effectUltimateMemory',
	},
	twicePotion: {
		name: '紺碧の怪水',
		rarity: artifactRarity.boss,
		dedicated: artifactdedicated.common,
		effect: 'ポーションの効果を2倍にする。',
		image: 'images/artifact/Water.png',
	},
	recovery2: {
		name: '銀の依代の剣',
		rarity: artifactRarity.boss,
		dedicated: artifactdedicated.gran,
		replace: 'recovery',
		effect: '「剣の銀片」と置き換える。戦闘終了時、HP12回復。グラン専用',
		image: 'images/artifact/SwordRelic.png',
		endFunc: 'effectRecovery',
		amount: {
			recovery: 12,
		}
	},
	HpDownDraw: {
		name: '壊祖の紋装甲',
		rarity: artifactRarity.boss,
		dedicated: artifactdedicated.gran,
		effect: 'HPを失うたび、カードを1枚引く。グラン専用',
		image: 'images/artifact/Reminder.png',
		lossHPFunc: 'effectDraw',
		amount: {
			draw: 1,
		}
	},
	energyAbnormalCard: {
		name: '終炎の滅弾',
		rarity: artifactRarity.boss,
		dedicated: artifactdedicated.gran,
		effect: 'ターン開始時に、1エナジーを得る。戦闘開始時に負傷を2枚山札に加える。グラン専用',
		image: 'images/artifact/Extinction.png',
		firstFunc: 'effectGetEnergyAndAbnormal',
		turnFunc: 'effectGetEnergy',
		amount: {
			energy: 1,
			abnormal: 'Injury',
			count: 2,
		}
	},
	costZeroAttack: {
		name: '星海の刃屑',
		rarity: artifactRarity.boss,
		dedicated: artifactdedicated.djeeta,
		effect: 'コストが0の「アタック」が4の追加ダメージを与える。ジータ専用',
		image: 'images/artifact/Remnants.png',
	},
	turnDraw: {
		name: '銀の依代の杖',
		rarity: artifactRarity.boss,
		dedicated: artifactdedicated.djeeta,
		replace: 'startDraw',
		effect: '「杖の銀片」と置き換える。ターン開始時、追加でカードを1枚引く。ジータ専用',
		image: 'images/artifact/StaffRelic.png',
		firstFunc: 'effectDraw',
		turnFunc: 'effectDraw',
		amount: {
			draw: 1,
		}
	},
	firstTrashEnergy: {
		name: '荒天の封石',
		rarity: artifactRarity.boss,
		dedicated: artifactdedicated.djeeta,
		effect: '毎ターン、最初にカードを捨てたとき、1エナジーを得る。ジータ専用',
		image: 'images/artifact/SealedTempest.png',
		trashFunc: 'effectGetEnergyFirstTrash',
		amount: {
			energy: 1,
		}
	},
	/*********************************Shop*************************************/
	hitPoint7AndRecovery: {
		name: '殊越の指輪',
		rarity: artifactRarity.shop,
		dedicated: artifactdedicated.common,
		effect: '最大HPが増加:7。HPが全回復。',
		image: 'images/artifact/SublimityRing.png',
		getFunc: 'effectGetMaxHPAndRecovery',
		amount: {
			maxHP: 7,
		}
	},
	card: {
		name: 'スーパーセール・チケット',
		rarity: artifactRarity.shop,
		dedicated: artifactdedicated.common,
		effect: '全商品50％割引！',
		image: 'images/artifact/SuperSale.png',
	},
	eliteAttackUp: {
		name: '英勇のエンブレム',
		rarity: artifactRarity.shop,
		dedicated: artifactdedicated.common,
		effect: `エリートとの戦闘開始時、${buffStatus.attackUp.name}2を得る。`,
		image: 'images/artifact/EmblemOfHumanity.png',
		firstFunc: 'effectBuffElite',
		amount: {
			buff: 2,
			buffType: 'attackUp',
		}
	},
	XPlus: {
		name: '天聖のエンブレム',
		rarity: artifactRarity.shop,
		dedicated: artifactdedicated.common,
		effect: '消費エナジーがXのカードをプレイしたとき、その効果はX+2',
		image: 'images/artifact/EmblemOfDivinity.png',
	},
	reproduction: {
		name: '魔獄のエンブレム',
		rarity: artifactRarity.shop,
		dedicated: artifactdedicated.common,
		effect: '獲得時、あなたのデッキのカード1枚を複製する。',
		image: 'images/artifact/EmblemOfDevilry.png',
		getFunc: 'effectSelectReproduction',
		amount: {
			count: 1,
		}
	},
	shuffleBlock: {
		name: '銀鎧甲のゴージット',
		rarity: artifactRarity.shop,
		dedicated: artifactdedicated.common,
		effect: 'デッキをシャッフルするたび、6ブロックを得る。',
		image: 'images/artifact/SilverGorget.png',
		shuffleFunc: 'effectDefense',
		amount: {
			block: 6,
		}
	},
	prism: {
		name: '秩序の天秤',
		rarity: artifactRarity.shop,
		dedicated: artifactdedicated.common,
		effect: '戦闘後の報酬に、無色と他の色のカードが提示されるようになる。',
		image: 'images/artifact/ScaleOfOrder.png',
	},
	insertDeck: {
		name: '古代ゴーレムの魔力炉',
		rarity: artifactRarity.shop,
		dedicated: artifactdedicated.common,
		effect: 'カードを5枚選んでデッキに追加する。',
		image: 'images/artifact/MysticalGolemKiln.png',
		getFunc: 'effectChoosefiveCards',
	},
	playAbnormal: {
		name: '翆玉の耳飾り',
		rarity: artifactRarity.shop,
		dedicated: artifactdedicated.common,
		effect: '使用不可の「状態異常」がプレイできるようになる。「状態異常」はプレイすると廃棄する。',
		image: 'images/artifact/JadePiercing.png',
	},
	mount: {
		name: 'シュヴァリエの矜持',
		rarity: artifactRarity.shop,
		dedicated: artifactdedicated.common,
		effect: `戦闘開始時、${buffStatus.mount.name}1を得る。`,
		image: 'images/artifact/PrideOfLuminiera.png',
		firstFunc: 'effectBuff',
		amount: {
			buffType: 'mount',
			buff: 1,
		}
	},
	clear: {
		name: 'ユグドラシルの碧葉',
		rarity: artifactRarity.shop,
		dedicated: artifactdedicated.common,
		effect: '同じターン内で「パワー」「アタック」「スキル」を1枚ずつプレイした時、自分にかかっているすべてのデバフを取り除く。',
		image: 'images/artifact/LeafOfYggdrasil.png',
		amount: {
			flag: true,
		}
	},
	eye: {
		name: '嵐竜の琥珀眼',
		rarity: artifactRarity.shop,
		dedicated: artifactdedicated.common,
		effect: '山札を見た時、カードの並び順通りに表示される。',
		image: 'images/artifact/Eye.png',
	},
	probabilityTrash: {
		name: '古代布',
		rarity: artifactRarity.shop,
		effect: 'カードを廃棄した時、50％の確率で廃棄ではなく捨て札にする。',
		image: 'images/artifact/Cloth.png',
	},
	randomCommonCard: {
		name: 'オーゲン',
		rarity: artifactRarity.shop,
		dedicated: artifactdedicated.common,
		effect: '戦闘開始時、3枚のランダムな無色のカードから1枚選び、手札に加える。',
		image: 'images/artifact/Ogen.png',
		firstFunc: 'effectGetRandomCommonCard',
	},
	breakBlockWeak: {
		name: '漆黒の大槌',
		rarity: artifactRarity.shop,
		dedicated: artifactdedicated.common,
		effect: `敵のブロックを破るたび、${buffStatus.defenseDown.name}2を与える。`,
		image: 'images/artifact/Maul.png',
		amount: {
			debuff: 2,
			debuffType: 'defenseDown',
		}
	},
	fivePotion: {
		name: 'ヘルメスの実験器具',
		rarity: artifactRarity.shop,
		dedicated: artifactdedicated.common,
		effect: '獲得時にポーションx5を調合する。',
		getFunc: 'effectMixPotions',
		image: 'images/artifact/Helmuth.png',
	},
	AllAttackUp: {
		name: '鉄巨人の刃金',
		rarity: artifactRarity.shop,
		dedicated: artifactdedicated.gran,
		effect: `ターン開始時、自分は${buffStatus.attackUp.name}2を得て、すべての敵は${buffStatus.attackUp.name}1を得る。グラン専用`,
		image: 'images/artifact/SteelOfTheIronGiant.png',
		firstFunc: 'effectBuffAndEnemyBuff',
		turnFunc: 'effectBuffAndEnemyBuff',
		amount: {
			buff1: 2,
			buffType1: 'attackUp',
			buff2: 1,
			buffType2: 'attackUp',
		}
	},
	firstPoison: {
		name: '粘っこい茸',
		rarity: artifactRarity.shop,
		dedicated: artifactdedicated.djeeta,
		effect: `戦闘開始時、すべての敵に${buffStatus.poison.name}4を与える。ジータ専用`,
		image: 'images/artifact/SlimyShroom.png',
		firstFunc: 'effectAllDebuff',
		amount: {
			debuff: 4,
			debuffType: 'poison',
		}
	},
	/*******************************イベント***************************************/
	roomIdol: {
		name: '黄金の偶像',
		rarity: artifactRarity.event,
		dedicated: artifactdedicated.common,
		effect: '戦闘報酬のゴールドが25%増える。',
		image: 'images/artifact/Amber.png',
		amount: {},
	},
	roomBlood: {
		name: '血塗られた偶像',
		rarity: artifactRarity.event,
		dedicated: artifactdedicated.common,
		effect: 'ゴールドを得るたびHPを5回復。',
		image: 'images/artifact/Drop.png',
		amount: {},
	},
	roomMask: {
		name: 'レッドマスク',
		rarity: artifactRarity.event,
		dedicated: artifactdedicated.common,
		effect: `戦闘開始時、敵全体に${buffStatus.weak.name}1を付与。`,
		image: 'images/artifact/EmblemOfDevilry.png',
		amount: {},
	},
	roomMushroom: {
		name: 'おかしなマッシュルーム',
		rarity: artifactRarity.event,
		dedicated: artifactdedicated.common,
		effect: `${buffStatus.defenseDown.name}による被ダメージ増加を25%に抑える。`,
		image: 'images/artifact/FanTail.png',
		amount: {},
	},
	roomMuscle: {
		name: '突然変異性筋肥大',
		rarity: artifactRarity.event,
		dedicated: artifactdedicated.common,
		effect: `戦闘開始時、そのターンだけ${buffStatus.attackUp.name}3を得る。`,
		image: 'images/artifact/Crystal.png',
		amount: {},
	},
	roomTongs: {
		name: '捻じれたトング',
		rarity: artifactRarity.event,
		dedicated: artifactdedicated.common,
		effect: 'ターン開始時、手札の1枚を戦闘中強化。',
		image: 'images/artifact/Arrowhead.png',
		amount: {},
	},
	roomPower: {
		name: '教えの書',
		rarity: artifactRarity.event,
		dedicated: artifactdedicated.common,
		effect: '戦闘開始時、ランダムなパワー1枚を手札に加える。そのターンはコスト0。',
		image: 'images/artifact/Dawn.png',
		amount: {},
	},
	roomGift: {
		name: 'ヌロスの贈り物',
		rarity: artifactRarity.event,
		dedicated: artifactdedicated.common,
		effect: '戦闘報酬のSSレアカードの抽選重みが3倍。',
		image: 'images/artifact/CoronationRing.png',
		amount: {},
	},
	roomNecro: {
		name: 'ネクロノミコン',
		rarity: artifactRarity.event,
		dedicated: artifactdedicated.common,
		effect: '各ターン最初にエナジー2以上を消費したアタックを2回発動。獲得時に呪われる。',
		image: 'images/artifact/CurseAmulet.png',
		amount: {Count: 0},
	},
	roomCodex: {
		name: 'ニルリーのコーデックス',
		rarity: artifactRarity.event,
		dedicated: artifactdedicated.common,
		effect: 'ターン終了時、3枚から1枚選び山札に加えられる。',
		image: 'images/artifact/Codex.png',
		amount: {},
	},
	roomBloom: {
		name: '花の印',
		rarity: artifactRarity.event,
		dedicated: artifactdedicated.common,
		effect: 'HPを回復できない。復活も無効。',
		image: 'images/artifact/Annihilation.png',
		amount: {},
	},
	roomCleric: {
		name: '聖職者の顔',
		rarity: artifactRarity.event,
		dedicated: artifactdedicated.common,
		effect: '戦闘終了時、最大HPが1増える。',
		image: 'images/artifact/EmblemOfDivinity.png',
		amount: {},
	},
	roomSerpent: {
		name: 'サーペントの頭',
		rarity: artifactRarity.event,
		dedicated: artifactdedicated.common,
		effect: '？マスに入るたび50ゴールドを得る。',
		image: 'images/artifact/Eye.png',
		amount: {},
	},
	roomHungry: {
		name: 'ヌロスの飢えた顔',
		rarity: artifactRarity.event,
		dedicated: artifactdedicated.common,
		effect: '次の宝箱が空になる。',
		image: 'images/artifact/Apple.png',
		amount: {Count: 1},
	},
	roomGremlin: {
		name: 'グレムリンの顔',
		rarity: artifactRarity.event,
		dedicated: artifactdedicated.common,
		effect: `戦闘開始時、${buffStatus.weak.name}1を受ける。`,
		image: 'images/artifact/EmblemOfHumanity.png',
		amount: {},
	},
	roomCult: {
		name: '狂信者の仮面',
		rarity: artifactRarity.event,
		dedicated: artifactdedicated.common,
		effect: '戦闘開始時に雄叫びを上げる。',
		image: 'images/artifact/Cloth.png',
		amount: {},
	},
	roomPoop: {
		name: '精霊のふん',
		rarity: artifactRarity.event,
		dedicated: artifactdedicated.common,
		effect: '精霊が残したお礼の品。',
		image: 'images/artifact/Camp.png',
		amount: {},
	},
	deathCard: {
		name: 'デスが描かれたカード',
		rarity: artifactRarity.event,
		dedicated: artifactdedicated.common,
		effect: '最初の3回の戦闘で、敵のHPを1にする。',
		image: 'images/artifact/Death.png',
		enemySetupFunc: 'effectDeathCard',
		amount: {
			Count: 3,
		}
	},
};
/*******************************************************/
/* ショップのアーティファクト価格帯
/*******************************************************/
const artifactLineupPrice = {
	common: {minPrice: 149, maxPrice: 201},
	uncommon: {minPrice: 191, maxPrice: 259},
	rare: {minPrice: 234, maxPrice: 316},
	shop: {minPrice: 170, maxPrice: 230},
	boss: {minPrice: 9999, maxPrice: 9999},
};

/*******************************************************/
/* setupArtifact：初期アーティファクトを配る
/*******************************************************/
function setupArtifact(){
	const continued = getLocalStorage(keyContinueFlag);
	const selectChara = getLocalStorage(keySelectChara);
	const lastArtifact = getLocalStorage(keyContinueArtifact);

	if(lastArtifact && continued){
		// 続きからの場合
		myArtifacts = lastArtifact;
	} else {
		// 選択したキャラクターの初期アーティファクトを配る
		if(selectChara === selectCharacter.gran.name){
			getArtifact(normalArtifact.recovery);
		} else if(selectChara === selectCharacter.djeeta.name){
			getArtifact(normalArtifact.startDraw);
		}
		setLocalStorage(keyContinueArtifact, myArtifacts);
	}
	updateArtifactDom();
}

/*******************************************************/
/* getArtifact：アーティファクト獲得関数
/*******************************************************/
function getArtifact(artifact, applyGetEffect = true){
	// 所持品の残り回数を抽選元の定義と共有しない。
	if(artifact.amount?.Count != null || artifact === normalArtifact.roomCodex){
		artifact = {...artifact, amount: {...artifact.amount}};
	}
	if('replace' in artifact){
		const index = myArtifacts.findIndex((testArtifact) =>
			testArtifact.name === normalArtifact[artifact.replace].name
		);
		if(index === -1){
			return false;
		}
		const target = myArtifacts.splice(index, 1)[0];
		console.log(target);
	}
	// 獲得時効果発動
	// 初期ボーナスでカード選択を済ませた場合は、獲得時効果を二重に実行しない。
	if(applyGetEffect && 'getFunc' in artifact){
		if(artifact.getFunc !== ''){
			const storedFunc = globalThis[artifact.getFunc];
			if(typeof storedFunc === 'function'){
				storedFunc(artifact.amount);
			}
		}
	}
	myArtifacts.push(artifact);
	return true;
}

/*******************************************************/
/* continueArtifactPhase：アーティファクトフェイズの再開
/*******************************************************/
function continueArtifactPhase(){
	const lastRewardPhase = getLocalStorage(keyContinueArtifactPhase);
	console.log(`continueArtifactPhase:${lastRewardPhase}`);
	switch(lastRewardPhase){
		case artifactPhase.twoRemove:
			effectSelectRemove(normalArtifact.twoRemove.amount);
			break;
		case artifactPhase.changeAndUpgrade:
			effectSelectChangeAndUpgrade(normalArtifact.changeAndUpgrade.amount);
			break;
		case artifactPhase.reproduction:
			effectSelectReproduction(normalArtifact.reproduction.amount);
			break;
		default:
			break;
	}
}

/*******************************************************/
/* decideArtifactLineup：通常枠とショップ限定枠のアーティファクトと価格を決める
/*******************************************************/
function decideArtifactLineup(){
	const selectChara = getLocalStorage(keySelectChara);
	const selectArtifacts = [];
	let index = 0;
	// ラインナップ抽選
	// 通常アーティファクトのフィルタリング
	const filteringArtifact = filteringNormalArtifact();
	const lineupArtifact = shuffleArray(filteringArtifact).splice(0, 2);
	// ショップアーティファクトのフィルタリング
	const shopArtifact = filteringShopArtifact();
	lineupArtifact.push(shuffleArray(shopArtifact).splice(0, 1)[0]);
	// レア度別に値段を決める
	lineupArtifact.forEach((artifact) => {
		const price = artifactLineupPrice[artifact.rarity];
		const randomPrice = Math.floor(
			Math.random() * (price.maxPrice - price.minPrice) + price.minPrice
		);
		selectArtifacts.push({
			id: index,
			stock: true,
			artifact: artifact,
			originPrice: randomPrice,
			price: randomPrice,
		});
		index++;
	});
	return selectArtifacts;
}

/*******************************************************/
/* restockArtifactLineup：ショップラインナップ再入荷関数
/*******************************************************/
function restockArtifactLineup(artifactsInfo){
	const selectChara = getLocalStorage(keySelectChara);
	const selectArtifacts = [];
	// 通常アーティファクトのフィルタリング
	const filteringArtifact = filteringNormalArtifact();
	// ショップアーティファクトのフィルタリング
	const shopArtifact = filteringShopArtifact();
	const artifactLineup = [
		filteringArtifact, filteringArtifact, shopArtifact
	];
	artifactsInfo.forEach((artifactInfo) => {
		if(!artifactInfo.stock){
			const selectArtifact = shuffleArray(artifactLineup[artifactInfo.id]).shift();
			if(selectArtifact !== undefined){
				const price = artifactLineupPrice[selectArtifact.rarity];
				const randomPrice = Math.floor(
					Math.random() * (price.maxPrice - price.minPrice) + price.minPrice
				);
				artifactInfo.stock = true;
				artifactInfo.artifact = selectArtifact;
				artifactInfo.originPrice = randomPrice;
				artifactInfo.price = randomPrice;
			}
		}
	});
}

/*******************************************************/
/* filteringNormalArtifact：通常アーティファクトのフィルタリング
/*******************************************************/
function filteringNormalArtifact(){
	const selectChara = getLocalStorage(keySelectChara);
	let filteringArtifact = Object.values(normalArtifact).filter((artifact) =>
		artifact.rarity === artifactRarity.common ||
		artifact.rarity === artifactRarity.uncommon ||
		artifact.rarity === artifactRarity.rare
	);
	filteringArtifact = filteringArtifact.filter((artifact) => {
		return !myArtifacts.find((myArtifact) => myArtifact.name === artifact.name);
	});
	// キャラ別専用カードのフィルタリング
	if(selectChara === selectCharacter.gran.name){
		filteringArtifact = filteringArtifact.filter((artifact) =>
			artifact.dedicated === artifactdedicated.common ||
			artifact.dedicated === artifactdedicated.gran
		);
	} else if(selectChara === selectCharacter.djeeta.name){
		filteringArtifact = filteringArtifact.filter((artifact) =>
			artifact.dedicated === artifactdedicated.common ||
			artifact.dedicated === artifactdedicated.djeeta
		);
	}
	return filteringArtifact;
}

/*******************************************************/
/* filteringShopArtifact：ショップアーティファクトのフィルタリング
/*******************************************************/
function filteringShopArtifact(){
	const selectChara = getLocalStorage(keySelectChara);
	let shopArtifact = Object.values(normalArtifact).filter((artifact) =>
		artifact.rarity === artifactRarity.shop
	).filter((artifact) => {
		return !myArtifacts.find((myArtifact) => myArtifact.name === artifact.name);
	});
	// キャラ別専用カードのフィルタリング
	if(selectChara === selectCharacter.gran.name){
		shopArtifact = shopArtifact.filter((artifact) =>
			artifact.dedicated === artifactdedicated.common ||
			artifact.dedicated === artifactdedicated.gran
		);
	} else if(selectChara === selectCharacter.djeeta.name){
		shopArtifact = shopArtifact.filter((artifact) =>
			artifact.dedicated === artifactdedicated.common ||
			artifact.dedicated === artifactdedicated.djeeta
		);
	}
	return shopArtifact;
}

/*******************************************************/
/* decideArtifactsReward：報酬用アーティファクト決定関数
/*******************************************************/
function decideArtifactsReward(){
	const selectChara = getLocalStorage(keySelectChara);
	const rewardsInfo = [];
	let selectRarity = {};
	let selectArtifact = {};
	const artifactReward = {
		common: {weight: 50, rarity: artifactRarity.common},
		uncommon: {weight: 33, rarity: artifactRarity.uncommon},
		rare: {weight: 17, rarity: artifactRarity.rare},
	};
	const totalWeight = Object.values(artifactReward).reduce((sum, item) => sum + item.weight, 0);
	let index = 0;
	let rewardNum = 1;
	// エリートを倒すと2個のレリックをドロップするようになる。
	const eliteAdditionalRemuneration = ownedArtifact('eliteAdditionalRemuneration');
	if(eliteAdditionalRemuneration){
		rewardNum = 2;
	}
	while(index < rewardNum){
		let random = Math.floor(Math.random() * totalWeight);
		for(const rarity of Object.values(artifactReward)){
			if(random < rarity.weight){
				selectRarity = rarity.rarity;
				break;
			}
			random -= rarity.weight;
		}
		let filteringArtifact = Object.values(normalArtifact)
			.filter((artifact) => artifact.rarity === selectRarity)
			.filter((artifact) => {
				return !myArtifacts.find((myArtifact) => myArtifact.name === artifact.name);
			})
			.filter((artifact) => {
				return !rewardsInfo.find((rewardInfo) => rewardInfo.amount.name === artifact.name);
			});
		if(selectChara === selectCharacter.gran.name){
			filteringArtifact = filteringArtifact.filter((artifact) =>
				artifact.dedicated === artifactdedicated.common ||
				artifact.dedicated === artifactdedicated.gran
			);
		} else if(selectChara === selectCharacter.djeeta.name){
			filteringArtifact = filteringArtifact.filter((artifact) =>
				artifact.dedicated === artifactdedicated.common ||
				artifact.dedicated === artifactdedicated.djeeta
			);
		}
		console.log(filteringArtifact);
		selectArtifact = shuffleArray(filteringArtifact).shift();
		rewardsInfo.push({type: rewardType.artifact, getFlag: true, amount: selectArtifact});
		index++;
	}
	return rewardsInfo;
}

/*******************************************************/
/* decideBossArtifactReward：報酬用ボスアーティファクト決定関数
/*******************************************************/
function decideBossArtifactReward(){
	const filteringArtifact = filteringBossArtifact();
	console.log(filteringArtifact);
	const selectArtifacts = shuffleArray(filteringArtifact).slice(0, 3);
	return {type: rewardType.boss, getFlag: true, amount: selectArtifacts};
}

/*******************************************************/
/* filteringBossArtifact：キャラ・所持品・置換条件に合うボスAFを返す
/*******************************************************/
function filteringBossArtifact(){
	const selectChara = getLocalStorage(keySelectChara);
	let filteringArtifact = Object.values(normalArtifact)
		.filter((artifact) => artifact.rarity === artifactRarity.boss)
		.filter((artifact) => {
			if('replace' in artifact){
				return myArtifacts.some((myArtifact) =>
					myArtifact.name === normalArtifact[artifact.replace].name
				);
			} else {
				return true;
			}
		})
		.filter((artifact) => {
			return !myArtifacts.find((myArtifact) => myArtifact.name === artifact.name);
		});
	if(selectChara === selectCharacter.gran.name){
		filteringArtifact = filteringArtifact.filter((artifact) =>
			artifact.dedicated === artifactdedicated.common ||
			artifact.dedicated === artifactdedicated.gran
		);
	} else if(selectChara === selectCharacter.djeeta.name){
		filteringArtifact = filteringArtifact.filter((artifact) =>
			artifact.dedicated === artifactdedicated.common ||
			artifact.dedicated === artifactdedicated.djeeta
		);
	}
	return filteringArtifact;
}

/*******************************************************/
/* ownedArtifact：定義キーから所持中のアーティファクトを検索する
/*******************************************************/
function ownedArtifact(key){
	return myArtifacts.find(item => item.name === normalArtifact[key].name);
}

/*****************************************************************************/
/* アーティファクト効果
/*****************************************************************************/
/*******************************************************/
/* effectDeathCard：デスが描かれたカードで新規戦闘の敵全員の現在HPを1にする
/*******************************************************/
function effectDeathCard(amount){
	if(amount.Count <= 0 || currentEnemies.length === 0){
		return;
	}
	// 敵の数に関係なく1戦で1回だけ消費し、戦闘の再開前に残り回数を保存する。
	currentEnemies.forEach(enemy => {
		enemy.currentStatus.remainHP = 1;
	});
	amount.Count--;
	setLocalStorage(keyContinueArtifact, myArtifacts);
}

/*******************************************************/
/* effectCount：カウントを増やす
/*******************************************************/
function effectCount(amount){
	console.log('effectCount');
	if('Count' in amount){
		amount.Count++;
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectGetMoney：金貨を得る
/*******************************************************/
function effectGetMoney(amount){
	console.log('effectGetMoney');
	if('money' in amount){
		getMoney(amount.money);
	}
	updateMoneyDom();
	endAction();
	return true;
}

/*******************************************************/
/* effectBuffWithCount：記録された回数に応じて強化効果を付与する
/*******************************************************/
function effectBuffWithCount(amount){
	// 防御力ダウン{D}を与える。
	console.log('effectBuffWithCount');
	if('Count' in amount && 'buffType' in amount){
		actionStatusBuf(buffStatus[amount.buffType], amount.Count);
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectBuffElite：エリートとの戦闘開始時、攻撃力アップ2を得る。
/*******************************************************/
function effectBuffElite(amount){
	console.log('effectBuffElite');
	if('buff' in amount && 'buffType' in amount && currentLevel === stageLevel.special){
		actionStatusBuf(buffStatus[amount.buffType], amount.buff);
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectBuffAndEnemyBuff：ターン開始時、自分は攻撃力アップ2を得て、すべての敵は攻撃力アップ1を得る。
/*******************************************************/
function effectBuffAndEnemyBuff(amount){
	console.log('effectBuffElite');
	if('buff1' in amount && 'buffType1' in amount){
		actionStatusBuf(buffStatus[amount.buffType1], amount.buff1);
	}
	if('buff2' in amount && 'buffType2' in amount){
		actionStatusAllDebuff(buffStatus[amount.buffType2], amount.buff2);
	}
	endAction();
}

/*******************************************************/
/* effectRecoveryBoss：ボス戦開始時に指定量のHPを回復する
/*******************************************************/
function effectRecoveryBoss(amount){
	if('recovery' in amount && currentLevel === stageLevel.boss){
		battleRecoveryHP(amount.recovery);
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectRecoveryIfHalfLife：戦闘終了時のHPが50％以下の場合、HP12回復
/*******************************************************/
function effectRecoveryIfHalfLife(amount){
	if('recovery' in amount &&
		playerStatus.remainHP / playerStatus.maxHP <= 0.5){
		battleRecoveryHP(amount.recovery);
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectRecoveryEveryDeck：デッキのカード5枚ごとに、HP3回復。
/*******************************************************/
function effectRecoveryEveryDeck(amount){
	if('recovery' in amount){
		recoveryHP(Math.ceil(myOriginalDeck.length / 5) * amount.recovery);
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectAttackTurn：指定ターンにダメージを与える
/*******************************************************/
function effectAttackTurn(amount){
	console.log('effectDefenseTurn');
	if('attack' in amount && 'turn' in amount && currentTurn === amount.turn){
		actionAllAttackSimple(amount.attack, otherPaly);
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectDefenseTurn：指定ターンにブロックを獲得する
/*******************************************************/
function effectDefenseTurn(amount){
	console.log('effectDefenseTurn');
	if('block' in amount && 'turn' in amount && currentTurn === amount.turn){
		actionBlock(amount.block, otherPaly);
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectGetMaxHP：最大HPを指定量増やす
/*******************************************************/
function effectGetMaxHP(amount){
	console.log('effectGetMaxHP');
	if('maxHP' in amount){
		playerStatus.maxHP += amount.maxHP;
		recoveryHP(amount.maxHP);
		setLocalStorage(keyContinuePlayerStatus, playerStatus);
	}
	updateHPDom();
	endAction();
	return true;
}

/*******************************************************/
/* effectGetMaxHPAndRecovery：最大HPを増やしてHPを全回復する
/*******************************************************/
function effectGetMaxHPAndRecovery(amount){
	console.log('effectGetMaxHPAndRecovery');
	if('maxHP' in amount){
		playerStatus.maxHP += amount.maxHP;
		playerStatus.maxHP - playerStatus.remainHP;
		recoveryHP(playerStatus.maxHP - playerStatus.remainHP);
		setLocalStorage(keyContinuePlayerStatus, playerStatus);
	}
	updateHPDom();
	endAction();
	return true;
}

/*******************************************************/
/* effectDefenseForNoBlock：ブロックが残っていない場合にブロックを獲得する
/*******************************************************/
function effectDefenseForNoBlock(amount){
	console.log('effectDefenseForNoBlock');
	if('block' in amount && playerStatus.block === 0){
		actionBlockSimple(amount.block);
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectBuffEvery：指定の間隔で強化効果を付与する
/*******************************************************/
function effectBuffEvery(amount){
	console.log('effectBuffEvery');
	if('buff' in amount && 'buffType' in amount &&
		'Count' in amount && 'every' in amount){
		amount.Count++;
		if(amount.Count >= amount.every){
			actionStatusBuf(buffStatus[amount.buffType], amount.buff);
		}
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectGetEnergyEvery：発動回数が指定値に達したらエナジーを得る
/*******************************************************/
function effectGetEnergyEvery(amount){
	console.log('effectGetEnergyEvery');
	if('energy' in amount && 'Count' in amount && 'every' in amount){
		amount.Count++;
		if(amount.Count >= amount.every){
			playerStatus.remainEnergy += amount.energy;
			amount.Count = 0;
		}
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectGetEnergyAndEnemyBuff：エナジーを得て敵全体に強化効果を付与する
/*******************************************************/
function effectGetEnergyAndEnemyBuff(amount){
	// 2エナジーを得る。廃棄。
	console.log('effectGetEnergyAndEnemyBuff');
	if('energy' in amount){
		playerStatus.remainEnergy += amount.energy;
	}
	if('buff' in amount && 'buffType' in amount){
		actionStatusAllDebuff(buffStatus[amount.buffType], amount.buff);
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectGetEnergyIfBossAndSpecial：ボスとエリートとの戦闘において、ターン開始時に、1エナジーを得る。
/*******************************************************/
function effectGetEnergyIfBossAndSpecial(amount){
	// 2エナジーを得る。廃棄。
	console.log('effectGetEnergyIfBossAndSpecial');
	if('energy' in amount &&
		(currentLevel === stageLevel.special || currentLevel === stageLevel.boss)
	){
		playerStatus.remainEnergy += amount.energy;
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectGetEnergyNoAttack：このターン、「アタック」を1枚もプレイしなかった場合、次のターン開始時、1エナジーを得る。
/*******************************************************/
function effectGetEnergyNoAttack(amount){
	console.log('effectGetEnergyNoAttack');
	if('energy' in amount && playerStatus.Count.playAttackPerTurn === 0){
		playerStatus.remainEnergy += amount.energy;
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectGetEnergyFlag：休憩場所を通過した次の戦闘において、2エナジーを得た状態でスタートする。
/*******************************************************/
function effectGetEnergyFlag(amount){
	console.log('effectGetEnergyFlag');
	if('energy' in amount && 'flag' in amount && amount.flag){
		playerStatus.remainEnergy += amount.energy;
		amount.flag = false;
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectGetEnergyFirstTrash：毎ターン、最初にカードを捨てたとき、1エナジーを得る。
/*******************************************************/
function effectGetEnergyFirstTrash(amount){
	console.log('effectGetEnergyFirstTrash');
	// 捨てた枚数は効果発動後に増えるため、発動前が0枚のときだけ回復する。
	if('energy' in amount && playerStatus.Count.trashCountPerTurn === 0){
		playerStatus.remainEnergy += amount.energy;
		updateEnergyDom();
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectGetEnergyAndAbnormal：ターン開始時に、1エナジーを得る。戦闘開始時に負傷を2枚山札に加える。
/*******************************************************/
function effectGetEnergyAndAbnormal(amount){
	// 2エナジーを得る。廃棄。
	console.log('effectGetEnergyAndAbnormal');
	if('energy' in amount){
		playerStatus.remainEnergy += amount.energy;
	}
	if('abnormal' in amount && 'count' in amount){
		const abnormal = [];
		for(let i = 0; i < amount.count; i++){
			pushDeck(abnormalCardList[amount.abnormal]);
			abnormal.push(abnormalCardList[amount.abnormal]);
		}
		animatePlayerAddDeck(abnormal);
		myDeck = shuffleArray(myDeck);
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectDrawEvery：カードを10枚プレイするたび、カードを1枚引く。
/*******************************************************/
function effectDrawEvery(amount){
	console.log('effectDrawEvery');
	if('draw' in amount && 'Count' in amount && 'every' in amount){
		amount.Count++;
		if(amount.Count >= amount.every){
			const cards = drawCardFromDeck(amount.draw);
			cards.forEach((card) => {
				animateDrawDeck(card);
			});
			amount.Count = 0;
		}
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectAttaclTwiceEvery：アタックの使用回数に応じてダメージ倍化を有効にする
/*******************************************************/
function effectAttaclTwiceEvery(amount){
	console.log('effectAttaclTwiceEveryAttack');
	if('Count' in amount && 'everyAttack' in amount){
		amount.Count++;
		if(amount.Count >= amount.every){
			attackTwiceFlag = true;
			amount.Count = 0;
		}
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectDefenseEveryAttack：アタックの使用回数に応じてブロックを得る
/*******************************************************/
function effectDefenseEveryAttack(amount){
	console.log('effectDefenseEveryAttack');
	if('block' in amount &&
		playerStatus.Count.playAttackPerTurn % 3 === 0){
		actionBlock(amount.block, otherPaly);
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectBuffEveryAttack：1ターンに3枚の「アタック」をプレイするたび、攻撃力アップ1を得る。
/*******************************************************/
function effectBuffEveryAttack(amount){
	console.log('effectBuffEveryAttack');
	if('buff' in amount && 'buffType' in amount &&
		playerStatus.Count.playAttackPerTurn % 3 === 0){
		actionStatusBuf(buffStatus[amount.buffType], amount.buff);
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectAttackEveryskill：1ターンの間に「スキル」を3枚プレイするたび、敵全体に5ダメージを与える。
/*******************************************************/
function effectAttackEveryskill(amount){
	console.log('effectAttackEveryskill');
	if('attack' in amount &&
		playerStatus.Count.playSkillPerTurn % 3 === 0){
		actionAttack(amount, false);
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectDrawLossHP：戦闘中初めてHPを失うと、カードを3枚引く。
/*******************************************************/
function effectDrawLossHP(amount){
	console.log('effectDrawLossHP');
	if('draw' in amount && playerStatus.Count.HPDownCount === 1){
		const cards = drawCardFromDeck(amount.draw);
		cards.forEach((card) => {
			animateDrawDeck(card);
		});
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectDrawBelowThreePlay：あなたが1ターンにプレイしたカードの枚数が3枚以下だったとき、次のターン開始時、カードを追加で3枚引く。
/*******************************************************/
function effectDrawBelowThreePlay(amount){
	console.log('effectDrawBelowThreePlay');
	if('draw' in amount && playerStatus.Count.playCardPerTurn <= 3){
		const cards = drawCardFromDeck(amount.draw);
		cards.forEach((card) => {
			animateDrawDeck(card);
		});
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectRandomCostDown：このターンの間手札のランダムなカード1枚のコストが0になる。
/*******************************************************/
function effectRandomCostDown(amount){
	console.log('effectRandomCostDown');
	const randomIndex = Math.floor(Math.random() * myHand.length);
	const card = myHand[randomIndex];
	if(card === undefined){
		return false;
	}
	card.amount.tmpCost = 0;
	endAction();
	return true;
}

/*******************************************************/
/* effectRedraw：戦闘開始時、好きなカードを捨てて同じ枚数のカードを引く。
/*******************************************************/
function effectRedraw(amount){
	startPhase(phase.selectTrashAndDraw);
}

/*******************************************************/
/* trashAndDrawCard：選択した手札を捨て、同じ枚数を引く
/*******************************************************/
function trashAndDrawCard(){
	console.log('trashAndDrawCard');
	closeHandDecideArea();
	const trashCards = deleteAllTemporaryArea();
	trashCards.forEach((trashCard) => {
		setLocalStorage(keyContinueTemporary, tmpArea);
		const index = findIndexHand('id', trashCard.id);
		if(index === -1){
			return false;
		}
		const card = spliceHand(index);
		if(card === undefined){
			return false;
		}
		trashCardProcess(card);
		setLocalStorage(keyContinuePlayerStatus, playerStatus);
		setLocalStorage(keyContinueHand, myHand);
		setLocalStorage(keyContinueTrash, myTrash);
		animateHandToTrash(card);
	});

	$.when(cardTrashPromise).done(() => {
		updateHandDom();
		updateTrashDom();
	});
	const cards = drawCardFromDeck(trashCards.length);
	cards.forEach((card) => {
		animateDrawDeck(card);
	});
	$.when(cardDrawPromise).done(() => {
		updateHandDom();
		updateDeckDom();
	});
	startPhase(phase.action);
	return true;
}

/*******************************************************/
/* effectAddRandomCard：カードを廃棄するたび、手札にランダムなカードを加える。
/*******************************************************/
function effectAddRandomCard(amount){
	console.log('effectAddRandomCard');
	const selectChara = getLocalStorage(keySelectChara);
	// 慧眼などのドロー後に空いている枠だけを使い、満杯なら追加演出も行わない。
	if('count' in amount && myHand.length < maxHandCardNum){
		const displayCard = [];
		const count = Math.min(amount.count, maxHandCardNum - myHand.length);
		for(let i = 0; i < count; i++){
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
				).slice(0, 1)[0];
			console.log(selectCard);
			selectCard = deepCopyCard(selectCard);
			pushHand(selectCard);
			displayCard.push(selectCard);
		}
		animatePlayerAddHand(displayCard);
	}
	endAction();
	return true;
}

/*****************************************************************************/
/* アーティファクト効果(アウトゲーム)
/*****************************************************************************/
/*******************************************************/
/* effectChooseCards：カードを1枚獲得する。
/*******************************************************/
function effectChooseCards(amount){
	console.log('effectChooseCards');
	const lastReward = getLocalStorage(keyContinueReward);
	rewards = [];
	if(lastReward){
		rewards = lastReward;
	} else {
		const selectCards = decideCardReward(stageLevel.normal);
		rewards.push(selectCards);
		setLocalStorage(keyContinueReward, rewards);
	}
	selectCardRewardForArtifactDom(rewards[0]);
	$('.result-modal').addClass('active');
	return true;
}

/*******************************************************/
/* effectChoosefiveCards：カードを5枚選んでデッキに追加する。
/*******************************************************/
function effectChoosefiveCards(amount){
	console.log('effectChoosefiveCards');
	const lastReward = getLocalStorage(keyContinueReward);
	rewards = [];
	if(lastReward){
		console.log(lastReward);
		rewards = lastReward;
	} else {
		for(let i = 0; i < 5; i++){
			const selectCards = decideCardReward(stageLevel.normal);
			rewards.push(selectCards);
		}
		setLocalStorage(keyContinueReward, rewards);
	}
	updateResultContentDom();
	$('.result-title').html('GET CARDS');
	$('.skip-btn').off()
		.click((e) => {
			$('.result-modal').removeClass('active');
			rewards = [];
			removeLocalStorage(keyContinueReward);
		});
	$('.result-modal').addClass('active');
	return true;
}

/*******************************************************/
/* effectRandomUpgrade：条件に合うカードを所有デッキから抽選して強化する
/*******************************************************/
function effectRandomUpgrade(amount){
	// 種類を指定しない場合は全種類の強化可能なカードが対象。
	console.log('effectRandomUpgrade');
	const enhancedCard = [];
	if('count' in amount){
		const filteringDeck = myOriginalDeck.filter((card) =>
			(!amount.type || card.type === amount.type) &&
			'key' in card &&
			card.key !== undefined
		);
		if(!filteringDeck.length){
			return true;
		}
		const upgradeCards = shuffleArray(filteringDeck).splice(0, amount.count);
		for(const card of upgradeCards){
			if('key' in card && card.key !== undefined){
				if(card.class === cardClass.gran){
					enhancedCard.push(deepCopyCard(granEnhancedCardList[card.key]));
				} else if(card.class === cardClass.djeeta){
					enhancedCard.push(deepCopyCard(djeetaEnhancedCardList[card.key]));
				} else if(card.class === cardClass.common){
					enhancedCard.push(deepCopyCard(getReadyUpgrade(card)));
				}
				myOriginalDeck = myOriginalDeck.filter((deckCard) => {
					return deckCard.id !== card.id;
				});
			}
		}
		insertCardsToOriginalDeckDom(enhancedCard);
		enhancedCard.forEach((card) => {
			pushOriginalDeck(card);
		});
		setupOriginalDeckBtnDom();
	}
	return true;
}

/*******************************************************/
/* effectSelectRemove：獲得時、2枚のカードをデッキから削除する。
/*******************************************************/
function effectSelectRemove(amount){
	console.log('effectSelectRemove');
	// 削除可能なカードが指定枚数未満でも選択画面で進行不能にならないようにする。
	const candidates = myOriginalDeck.filter(canRemoveDeckCard);
	const count = Math.min(amount.count, candidates.length);
	if(count === 0){
		removeLocalStorage(keyContinueArtifactPhase);
		return false;
	}
	setLocalStorage(keyContinueArtifactPhase, artifactPhase.twoRemove);
	$('.show-original-deck-area').addClass('active');
	$('.show-original-deck-modal-body').html('');
	candidates.forEach((deckCard) => {
		const removeCardDiv = createCardDom(deckCard);
		removeCardDiv
			.attr('id', `show-original-deck-card${deckCard.id}`)
			.addClass('show-original-deck-card')
			.click(() => {
				const index = findIndexTemporaryArea('id', deckCard.id);
				if(index === -1){
					if(tmpArea.length < count){
						pushTemporaryArea(deckCard);
						removeCardDiv.addClass('select');
					} else {
						const cancelCard = shiftTemporaryArea();
						$(`#show-original-deck-card${cancelCard.id}`).removeClass('select');
						pushTemporaryArea(deckCard);
						removeCardDiv.addClass('select');
					}
				} else {
					spliceTemporaryArea(index);
					removeCardDiv.removeClass('select');
				}
			});
		$('.show-original-deck-modal-body').append(removeCardDiv);
	});
	$('.show-original-deck-btn').off();
	$('.show-original-deck-btn')
		.click(() => {
			if(!removeSelectedDeckCards(count)){
				return false;
			}
			$('.show-original-deck-area').removeClass('active');
			$('.show-original-deck-modal-body').html('');
			setupOriginalDeckBtnDom();
			setLocalStorage(keyContinueOriginalDeck, myOriginalDeck);
			removeLocalStorage(keyContinueArtifactPhase);
			endAction();
		});
	return true;
}

/*******************************************************/
/* effectSelectChangeAndUpgrade：3枚のカードを選択して変化させ、それらをアップグレードする。
/*******************************************************/
function effectSelectChangeAndUpgrade(amount){
	console.log('effectSelectChangeAndUpgrade');
	setLocalStorage(keyContinueArtifactPhase, artifactPhase.changeAndUpgrade);
	$('.show-original-deck-area').addClass('active');
	$('.show-original-deck-modal-body').html('');
	myOriginalDeck.forEach((deckCard) => {
		const changeCardDiv = createCardDom(deckCard);
		changeCardDiv
			.attr('id', `show-original-deck-card${deckCard.id}`)
			.addClass('show-original-deck-card')
			.click(() => {
				const index = findIndexTemporaryArea('id', deckCard.id);
				if(index === -1){
					if(tmpArea.length < amount.count){
						pushTemporaryArea(deckCard);
						changeCardDiv.addClass('select');
					} else {
						const cancelCard = shiftTemporaryArea();
						$(`#show-original-deck-card${cancelCard.id}`).removeClass('select');
						pushTemporaryArea(deckCard);
						changeCardDiv.addClass('select');
					}
				} else {
					spliceTemporaryArea(index);
					changeCardDiv.removeClass('select');
				}
			});
		$('.show-original-deck-modal-body').append(changeCardDiv);
	});
	$('.show-original-deck-btn').off();
	$('.show-original-deck-btn')
		.click(() => {
			if(tmpArea.length < amount.count){
				return false;
			}
			const discardCards = deleteAllTemporaryArea();
			discardCards.forEach((discardCard) => {
				setLocalStorage(keyContinueTemporary, tmpArea);
				const index = findIndexOriginalDeck('id', discardCard.id);
				if(index === -1){
					return false;
				}
				const card = spliceOriginalDeck(index);
				if(card === undefined){
					return false;
				}
				console.log(card);
				let selectEnhancedCardList = [];
				// 専用カードのラインナップ(強化後)
				if(card.class === cardClass.gran){
					selectEnhancedCardList = deepCopyCardList(Object.values(granEnhancedCardList));
				} else if(card.class === cardClass.djeeta){
					selectEnhancedCardList = deepCopyCardList(Object.values(djeetaEnhancedCardList));
				} else if(card.class === cardClass.common){
					selectEnhancedCardList = deepCopyCardList(Object.values(commonEnhancedCardList));
				} else if(card.class === cardClass.curse){
					selectEnhancedCardList = deepCopyCardList(Object.values(curseCardList));
				} else {
					selectEnhancedCardList = deepCopyCardList(Object.values(commonEnhancedCardList));
				}
				selectEnhancedCardList = selectEnhancedCardList.filter((card) =>
					card.rarity === rarity.common ||
					card.rarity === rarity.uncommon ||
					card.rarity === rarity.rare
				);
				const selectCard = shuffleArray(selectEnhancedCardList).shift();
				pushOriginalDeck(selectCard);
			});
			$('.show-original-deck-area').removeClass('active');
			$('.show-original-deck-modal-body').html('');
			setupOriginalDeckBtnDom();
			setLocalStorage(keyContinueOriginalDeck, myOriginalDeck);
			removeLocalStorage(keyContinueArtifactPhase);
			endAction();
		});
	return true;
}

/*******************************************************/
/* effectGetCurseAndGetArtifact：特異な呪いとレリックx3を獲得する。
/*******************************************************/
function effectGetCurseAndGetArtifact(amount){
	// 呪いは無効化の判定を含む共通処理で付与する。
	console.log('effectGetCurseAndGetArtifact');
	if('curse' in amount && 'count' in amount){
		for(let i = 0; i < amount.count; i++){
			getCurseToOriginalDeck(amount.curse);
		}
	}
	const rarityOrder = [artifactRarity.common, artifactRarity.uncommon, artifactRarity.rare];
	// ノーマル、アンコモン、レアのレリックが各1個ずつ出る。
	for(let i = 0; i < 3; i++){
		const candidates = filteringNormalArtifact().filter(item => item.rarity === rarityOrder[i]);
		if(candidates.length){
			getArtifact(shuffleArray(candidates).shift());
		}
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectSelectReproduction：獲得時、あなたのデッキのカード1枚を複製する。
/*******************************************************/
function effectSelectReproduction(amount){
	console.log('effectSelectReproduction');
	setLocalStorage(keyContinueArtifactPhase, artifactPhase.reproduction);
	$('.show-original-deck-area').addClass('active');
	$('.show-original-deck-modal-body').html('');
	myOriginalDeck.forEach((deckCard) => {
		const removeCardDiv = createCardDom(deckCard);
		removeCardDiv
			.attr('id', `show-original-deck-card${deckCard.id}`)
			.addClass('show-original-deck-card')
			.click(() => {
				const index = findIndexTemporaryArea('id', deckCard.id);
				if(index === -1){
					if(tmpArea.length < amount.count){
						pushTemporaryArea(deckCard);
						removeCardDiv.addClass('select');
					} else {
						const cancelCard = shiftTemporaryArea();
						$(`#show-original-deck-card${cancelCard.id}`).removeClass('select');
						pushTemporaryArea(deckCard);
						removeCardDiv.addClass('select');
					}
				} else {
					spliceTemporaryArea(index);
					removeCardDiv.removeClass('select');
				}
			});
		$('.show-original-deck-modal-body').append(removeCardDiv);
	});
	$('.show-original-deck-btn').off();
	$('.show-original-deck-btn')
		.click(() => {
			if(tmpArea.length < amount.count){
				return false;
			}
			const discardCards = deleteAllTemporaryArea();
			discardCards.forEach((discardCard) => {
				setLocalStorage(keyContinueTemporary, tmpArea);
				const index = findIndexOriginalDeck('id', discardCard.id);
				if(index === -1){
					return false;
				}
				const card = myOriginalDeck[index];
				if(card === undefined){
					return false;
				}
				pushOriginalDeck(card);
			});
			$('.show-original-deck-area').removeClass('active');
			$('.show-original-deck-modal-body').html('');
			setupOriginalDeckBtnDom();
			setLocalStorage(keyContinueOriginalDeck, myOriginalDeck);
			removeLocalStorage(keyContinueArtifactPhase);
			endAction();
		});
	return true;
}

/*******************************************************/
/* effectivePlayerStatuses：渦琥珀の補正を含めた表示・ダメージ計算用のステータスを返す
/*******************************************************/
function effectivePlayerStatuses(player){
	if(player.remainHP * 2 > player.maxHP || !ownedArtifact('halfAttackUp') ||
		getLocalStorage(keySelectChara) !== selectCharacter.gran.name){
		return player.statuses;
	}
	// HPが半分を超えたら補正が消えるよう、元のバフを変更せずに攻撃力を3加算する。
	const attack = player.statuses.find(status => status.id === buffStatus.attackUp.id);
	if(!attack){
		return [...player.statuses, {...buffStatus.attackUp, amount: 3}];
	}
	return player.statuses.map(status => status === attack ? {...status, amount: status.amount + 3} : status);
}

/*******************************************************/
/* effectCursePower：幻麗の紋章で、戦闘開始時に所有デッキの呪いの枚数だけ攻撃力を上げる
/*******************************************************/
function effectCursePower(){
	const count = myOriginalDeck.filter(card => card.type === type.curse).length;
	if(count){
		actionStatusBuf(buffStatus.attackUp, count);
	}
	endAction();
}

/*******************************************************/
/* effectUltimateMemory：アルテマメモリでポーション1個と50ゴールドとカード1枚を獲得し、ランダムに1枚強化する
/*******************************************************/
function effectUltimateMemory(){
	grantPotions(1);
	getMoney(50);
	// 通常戦の報酬抽選を使い、獲得したカードも強化候補に含めるため先にデッキに加える。
	const card = decideCardReward(stageLevel.normal).amount[0];
	addCardToOriginalDeck(card);
	effectRandomUpgrade({count: 1});
	setupOriginalDeckBtnDom();
	updateMoneyDom();
	setLocalStorage(keyContinueOriginalDeck, myOriginalDeck);
	setLocalStorage(keyContinuePlayerStatus, playerStatus);
}

/*******************************************************/
/* triggerArtifactEffects：指定したタイミングの効果を所持順に発動する
/*******************************************************/
function triggerArtifactEffects(hook){
	// 所持品を順に参照し、先に発動した効果による状態の変化を後続の効果にも反映する。
	myArtifacts.forEach((artifact) => {
		if(!(hook in artifact) || artifact[hook] === ''){
			return;
		}
		// セーブには関数名を保存しているため、発動時に同名の関数を探す。
		const storedFunc = globalThis[artifact[hook]];
		if(typeof storedFunc === 'function'){
			// カードと同じ攻撃関数を使う場合も、アーティファクトのダメージはアタックに含めない。
			storedFunc(artifact.amount, false);
		}
	});
}
