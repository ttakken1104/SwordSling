const ARENA = {
  x: 20,
  y: 20,
  width: 440,
  height: 760
};

// 매화검법(梅花劍法) 24초식 데이터
const SWORD_FORMS = [
  { num: 1, hanja: '梅花路傍', name: '매화노방', desc: '매화가 길가에 있다' },
  { num: 2, hanja: '梅花蝶舞', name: '매화접무', desc: '매화가 나비처럼 춤춘다' },
  { num: 3, hanja: '梅花吐艶', name: '매화토염', desc: '매화가 염기를 뱉어낸다' },
  { num: 4, hanja: '梅開利導', name: '매개이도', desc: '매화가 피어나 날카롭게 이끈다' },
  { num: 5, hanja: '梅花落暹', name: '매화낙섬', desc: '매화가 햇살을 떨어뜨린다' },
  { num: 6, hanja: '梅花落落', name: '매화낙락', desc: '매화가 떨어지고 떨어진다' },
  { num: 7, hanja: '梅花頻紛', name: '매화빈분', desc: '매화가 어지럽고 어지럽다' },
  { num: 8, hanja: '梅花血雨', name: '매화혈우', desc: '매화가 피의 비와 같다' },
  { num: 9, hanja: '梅花九變', name: '매화구변', desc: '매화가 아홉 번 변화한다' },
  { num: 10, hanja: '梅花滿開', name: '매화만개', desc: '매화가 한가득 피었다' },
  { num: 11, hanja: '梅花忍冬', name: '매화인동', desc: '매화가 겨울을 버텨낸다' },
  { num: 12, hanja: '梅花漸開', name: '매화점개', desc: '매화가 점점 피어난다' },
  { num: 13, hanja: '梅花漸漸', name: '매화점점', desc: '매화가 번지고 번진다' },
  { num: 14, hanja: '梅花爛漫', name: '매화난만', desc: '매화가 흐드러졌다' },
  { num: 15, hanja: '梅花紛紛', name: '매화분분', desc: '떨어지는 매화가 어지러이 날린다' },
  { num: 16, hanja: '落梅成雨', name: '낙매성우', desc: '떨어지는 매화가 비를 이룬다' },
  { num: 17, hanja: '梅影造河', name: '매영조하', desc: '매화 그림자가 강을 만든다' },
  { num: 18, hanja: '梅忍雪寒', name: '매인설한', desc: '매화가 눈의 차가움을 견딘다' },
  { num: 19, hanja: '梅香成流', name: '매향성류', desc: '매화 향기가 물결을 이룬다' },
  { num: 20, hanja: '梅香浸骨', name: '매향침골', desc: '매화 향기가 뼈에 스민다' },
  { num: 21, hanja: '梅香醉蝶', name: '매향취접', desc: '매화 향기가 나비를 취하게 한다' },
  { num: 22, hanja: '梅遊靑竹', name: '매유청죽', desc: '매화가 푸른 대나무에서 노닌다' },
  { num: 23, hanja: '梅香成流', name: '매향성류', desc: '매화 향기가 흐름을 이룬다' },
  { num: 24, hanja: '梅花萬里香', name: '매화만리향', desc: '매화의 향은 만리를 간다' }
];

// 무당파 태극검법 대표 초식 (연참 표기용)
const TAEGEUK_FORMS = [
  { num: 1, name: '기세' }, { num: 2, name: '태극검초세' }, { num: 3, name: '삼환투월' },
  { num: 4, name: '대괴성' }, { num: 5, name: '연자초수' }, { num: 6, name: '좌우란소' },
  { num: 7, name: '소괴성' }, { num: 8, name: '황봉입동' }, { num: 9, name: '영묘포서' },
  { num: 10, name: '청정점수' }, { num: 11, name: '연자입소' }, { num: 12, name: '봉황전시' },
  { num: 13, name: '우선풍' }, { num: 14, name: '좌선풍' }, { num: 15, name: '등어타정' },
  { num: 16, name: '발초심사' }, { num: 17, name: '회중포월' }, { num: 18, name: '오룡파미' },
  { num: 19, name: '풍권하엽' }, { num: 20, name: '순수추주' }, { num: 21, name: '유성간월' },
  { num: 22, name: '천마행공' }, { num: 23, name: '십자검' }, { num: 24, name: '합태극' }
];

// 종남파 천하삼십육검 대표 초식 (연참 표기용)
const JONGNAM_FORMS = [
  { num: 1, name: '천하초개' }, { num: 2, name: '천하앙시' }, { num: 3, name: '천하미광' },
  { num: 4, name: '천하세류' }, { num: 5, name: '천하파문' }, { num: 6, name: '천하부월' },
  { num: 7, name: '천하수조' }, { num: 8, name: '천하유영' }, { num: 9, name: '천하청파' },
  { num: 10, name: '천하구곡' }, { num: 11, name: '천하분류' }, { num: 12, name: '천하회류' },
  { num: 13, name: '천하성영' }, { num: 14, name: '천하범람' }, { num: 15, name: '천하횡단' },
  { num: 16, name: '천하합류' }, { num: 17, name: '천하격랑' }, { num: 18, name: '천하역류' },
  { num: 19, name: '천하유성' }, { num: 20, name: '천하낙성' }, { num: 21, name: '천하성진' },
  { num: 22, name: '천하비사' }, { num: 23, name: '천하도사' }, { num: 24, name: '천하무궁' }
];

const BASE_ENEMY_XP = 10;

// 세 문파(화산·무당·종남) 정의 및 기본 기술 3개(공격 2 + 지원/방어 1) + 성장 기술 풀
const SECT_DATA = {
  hwasan: {
    id: 'hwasan',
    name: '화산파',
    hanja: '華山派',
    martialName: '이십사수매화검법',
    role: '높은 순간 피해 · 다중 참격',
    summary: '강한 2연참과 매화 검흔으로 적을 빠르게 제압합니다.',
    primaryColor: 0xc91834,
    accentColor: 0xff7096,
    accentHex: '#ff7096',
    lightHex: '#ffe6ee',
    bgColor: 0x211218,
    starterSkills: [
      {
        id: 'hwasan_atk_1',
        sect: 'hwasan',
        type: 'attack',
        name: '매화노방',
        hits: 1,
        maxTier: 3,
        desc: '쾌속 단일 참격 (1타) + 매화 꽃잎 산개',
        effectType: 'hwasan_slash'
      },
      {
        id: 'hwasan_atk_2',
        sect: 'hwasan',
        type: 'attack',
        name: '매화접무',
        hits: 2,
        maxTier: 3,
        desc: 'X자 교차 2연참 (유효 2타) + 붉은 매화 검흔',
        effectType: 'hwasan_cross'
      },
      {
        id: 'hwasan_sup_1',
        sect: 'hwasan',
        type: 'support',
        name: '낙매잔영',
        hits: 0,
        maxTier: 3,
        desc: '처치 시 매화 잔영 준비 · 적 턴 첫 피격 1회 방어',
        effectType: 'hwasan_passive'
      }
    ],
    extraSkills: [
      {
        id: 'hwasan_atk_3',
        sect: 'hwasan',
        unlockLevel: 2,
        type: 'attack',
        name: '매화혈우',
        hits: 2,
        maxTier: 3,
        desc: '전방 넓은 부채꼴 2연속 참격 (유효 2타)',
        effectType: 'hwasan_slash'
      },
      {
        id: 'hwasan_atk_4',
        sect: 'hwasan',
        unlockLevel: 2,
        type: 'attack',
        name: '매화만개',
        hits: 3,
        maxTier: 3,
        desc: '만개하는 3연참 매화 검격 (유효 3타)',
        effectType: 'hwasan_cross'
      },
      {
        id: 'hwasan_sup_2',
        sect: 'hwasan',
        unlockLevel: 2,
        type: 'support',
        name: '매향성류',
        hits: 0,
        maxTier: 3,
        desc: '처치 시 매화 잔영 준비 · 다음 적 턴 방어 횟수 증가',
        effectType: 'hwasan_passive'
      }
    ]
  },
  mudang: {
    id: 'mudang',
    name: '무당파',
    hanja: '武當派',
    martialName: '태극검법',
    role: '곡선 궤적 · 다수 적 연쇄 타격',
    summary: '음양 곡선 검로와 수묵 붓결로 여러 적을 고르게 맞힙니다.',
    primaryColor: 0x17191c,
    accentColor: 0x9298a1,
    accentHex: '#f2f1ec',
    lightHex: '#f2f1ec',
    goldColor: 0xb59b64,
    bgColor: 0x101113,
    starterSkills: [
      {
        id: 'mudang_atk_1',
        sect: 'mudang',
        type: 'attack',
        name: '태극초세',
        hits: 1,
        maxTier: 3,
        desc: '음양 곡선 호 베기 (넓은 호 범위 1타)',
        effectType: 'mudang_curve'
      },
      {
        id: 'mudang_atk_2',
        sect: 'mudang',
        type: 'attack',
        name: '삼환투월',
        hits: 1,
        maxTier: 3,
        desc: '타격 후 인접 적을 향해 제한적 곡선 유도 (1타)',
        effectType: 'mudang_homing'
      },
      {
        id: 'mudang_sup_1',
        sect: 'mudang',
        type: 'support',
        name: '회중포월',
        hits: 0,
        maxTier: 3,
        desc: '적중 시 태극 원호 준비 · 다음 적 턴 피격 흘려내기',
        effectType: 'mudang_passive'
      }
    ],
    extraSkills: [
      {
        id: 'mudang_atk_3',
        sect: 'mudang',
        unlockLevel: 2,
        type: 'attack',
        name: '좌우란소',
        hits: 1,
        maxTier: 3,
        desc: '좌우 쌍곡선 음양 궤적으로 주변 다수 적 동시 베기',
        effectType: 'mudang_curve'
      },
      {
        id: 'mudang_atk_4',
        sect: 'mudang',
        unlockLevel: 2,
        type: 'attack',
        name: '합태극',
        hits: 2,
        maxTier: 3,
        desc: '맞물리는 태극 원호 2연타 + 수묵 파동 (유효 2타)',
        effectType: 'mudang_homing'
      },
      {
        id: 'mudang_sup_2',
        sect: 'mudang',
        unlockLevel: 2,
        type: 'support',
        name: '순수추주',
        hits: 0,
        maxTier: 3,
        desc: '적중 시 태극 원호 준비 · 숙련할수록 흘려내기 횟수 증가',
        effectType: 'mudang_passive'
      }
    ]
  },
  jongnam: {
    id: 'jongnam',
    name: '종남파',
    hanja: '終南派',
    martialName: '천하삼십육검',
    role: '별자리 방어 · 직선 누적 타격',
    summary: '별자리 보호진으로 버티며 푸른 직선 검기로 표식을 터뜨립니다.',
    primaryColor: 0x10182d,
    accentColor: 0x3478d4,
    accentHex: '#60a5fa',
    lightHex: '#e4f0ff',
    bgColor: 0x080f22,
    starterSkills: [
      {
        id: 'jongnam_atk_1',
        sect: 'jongnam',
        type: 'attack',
        name: '천하앙시',
        hits: 1,
        maxTier: 3,
        desc: '좁고 긴 은하수 직선 관통 검기 · 타격마다 표식',
        effectType: 'jongnam_beam'
      },
      {
        id: 'jongnam_atk_2',
        sect: 'jongnam',
        type: 'attack',
        name: '천하수조',
        hits: 1,
        maxTier: 3,
        desc: '타격마다 별빛 표식 · 2중첩마다 별자리 폭발 +1타',
        effectType: 'jongnam_mark'
      },
      {
        id: 'jongnam_sup_1',
        sect: 'jongnam',
        type: 'support',
        name: '천하파문',
        hits: 0,
        maxTier: 3,
        desc: '적중 시 별자리 보호진 준비 · 다음 적 턴 피격 방어',
        effectType: 'jongnam_passive'
      }
    ],
    extraSkills: [
      {
        id: 'jongnam_atk_3',
        sect: 'jongnam',
        unlockLevel: 2,
        type: 'attack',
        name: '천하횡단',
        hits: 1,
        maxTier: 3,
        desc: '전장을 가르는 긴 직선 일섬 · 타격마다 표식 부여',
        effectType: 'jongnam_beam'
      },
      {
        id: 'jongnam_atk_4',
        sect: 'jongnam',
        unlockLevel: 2,
        type: 'attack',
        name: '천하유성',
        hits: 2,
        maxTier: 3,
        desc: '전광석화 유성 2연격 · 별빛 표식 누적 (유효 2타)',
        effectType: 'jongnam_mark'
      },
      {
        id: 'jongnam_sup_2',
        sect: 'jongnam',
        unlockLevel: 2,
        type: 'support',
        name: '천하성진',
        hits: 0,
        maxTier: 3,
        desc: '방어 시 적에게 별빛 표식 · 다음 타격에 별자리 폭발',
        effectType: 'jongnam_passive'
      }
    ]
  }
};

class MainScene extends Phaser.Scene {
  constructor() {
    super('MainScene');
  }

  preload() {
    this.load.audio('introMusic', 'assets/audio/Petals_on_the_Blade.mp3');
    this.load.audio('gameMusic', 'assets/audio/Cold_Willow.mp3');
    this.load.audio('gameOverMusic', 'assets/audio/Petals_On_The_Cold_Ground.mp3');
    this.load.audio('sfx_button_chuldu', 'assets/audio/sfx/button_chuldu.wav');
    this.load.audio('sfx_button_jachul', 'assets/audio/sfx/button_jachul.wav');
    Object.values(SECT_DATA).forEach(sect => {
      [...sect.starterSkills, ...sect.extraSkills].forEach(skill => {
        this.load.audio(`sfx_${skill.id}`, `assets/audio/sfx/${skill.id}.wav`);
      });
    });
    this.load.on('progress', progress => {
      if (window.SwordSlingBoot) {
        window.SwordSlingBoot.setLoadingProgress(Math.floor(progress * 100));
      }
    });
  }

  create() {
    this.introMusic = this.sound.add('introMusic', { loop: true });
    this.gameMusic = this.sound.add('gameMusic', { loop: true });
    this.gameOverMusic = this.sound.add('gameOverMusic', { loop: true });
    this.isTitleMusicActive = true;
    this.sound.once(Phaser.Sound.Events.UNLOCKED, () => {
      if (this.isTitleMusicActive && !this.introMusic.isPlaying && !this.introMusic.isPaused) {
        this.introMusic.play();
      }
    });
    this.introMusic.play();

    // 1. 물리 월드 경계 설정 (아레나 내부)
    this.physics.world.setBounds(ARENA.x, ARENA.y, ARENA.width, ARENA.height);

    // 2. 동양풍 무협 도장 마룻바닥 배경
    const floor = this.add.graphics();
    floor.fillStyle(0x1c1510, 1);
    floor.fillRect(ARENA.x, ARENA.y, ARENA.width, ARENA.height);

    // 3. 목재 마루 널빤지 패턴
    const plankGraphics = this.add.graphics();
    const plankHeight = 38;
    for (let y = ARENA.y; y < ARENA.y + ARENA.height; y += plankHeight) {
      plankGraphics.lineStyle(2, 0x120c08, 0.85);
      plankGraphics.lineBetween(ARENA.x, y, ARENA.x + ARENA.width, y);
      plankGraphics.lineStyle(1, 0x2b2019, 0.4);
      plankGraphics.lineBetween(ARENA.x, y + 2, ARENA.x + ARENA.width, y + 2);
    }

    // 4. 연무장 중앙 결투 원형 문양
    const centerDeco = this.add.graphics();
    const centerX = ARENA.x + ARENA.width / 2;
    const centerY = ARENA.y + ARENA.height / 2;
    centerDeco.lineStyle(3, 0x38281d, 0.7);
    centerDeco.strokeCircle(centerX, centerY, 90);
    centerDeco.lineStyle(1, 0x4a3527, 0.5);
    centerDeco.strokeCircle(centerX, centerY, 105);
    centerDeco.strokeCircle(centerX, centerY, 20);

    // 5. 도장 외곽 벽 (옻칠 목재 벽 + 단청 주홍 테두리)
    const wallBorder = this.add.graphics();
    wallBorder.lineStyle(10, 0x2e1a12, 1);
    wallBorder.strokeRect(ARENA.x, ARENA.y, ARENA.width, ARENA.height);
    wallBorder.lineStyle(2, 0x8f2d24, 0.9);
    wallBorder.strokeRect(ARENA.x + 5, ARENA.y + 5, ARENA.width - 10, ARENA.height - 10);

    // 6. 네 모서리 황동 금구 장식
    const cornerSize = 18;
    const corners = [
      [ARENA.x, ARENA.y],
      [ARENA.x + ARENA.width, ARENA.y],
      [ARENA.x, ARENA.y + ARENA.height],
      [ARENA.x + ARENA.width, ARENA.y + ARENA.height]
    ];
    const cornerGraphics = this.add.graphics();
    cornerGraphics.fillStyle(0x9a7b3c, 1);
    corners.forEach(([cx, cy]) => {
      cornerGraphics.fillRect(cx - cornerSize / 2, cy - cornerSize / 2, cornerSize, cornerSize);
    });
    cornerGraphics.fillStyle(0x2e1a12, 1);
    corners.forEach(([cx, cy]) => {
      cornerGraphics.fillCircle(cx, cy, 3);
    });

    // 7. 텍스처 생성 (플레이어, 환도, 적, 매화 꽃잎들, 매화 체력 문양)
    this.createPlayerTexture();
    this.createHwandoTextures();
    this.createSectScabbardTextures();
    this.createSectBladeTextures();
    this.createEnemyTexture();
    this.createEnemyHwandoTextures();
    this.createPetalTextures();
    this.createPlumBlossomTextures();
    this.createItemTextures();

    // 8. 플레이어 생성 및 물리 설정 (맵 정중앙 배치)
    const playerStartX = ARENA.x + ARENA.width / 2;
    const playerStartY = ARENA.y + ARENA.height / 2;
    this.player = this.physics.add.sprite(playerStartX, playerStartY, 'player');
    this.player.setCircle(20, 6, 6);
    this.player.setCollideWorldBounds(true);
    this.player.setBounce(1);
    this.player.body.useDamping = true;
    this.player.body.setDrag(0.75); // 감쇠 모드에서 시간 보정 후 속도에 곱해지는 유지 계수

    // 9. 플레이어 환도 컨테이너 (우측 허리춤 패용)
    this.swordContainer = this.add.container(playerStartX, playerStartY);
    this.scabbard = this.add.sprite(0, 16, 'hwando_scabbard');
    this.scabbard.setOrigin(0.5, 0.5);

    this.blade = this.add.sprite(15, 16, 'hwando_blade');
    this.blade.setOrigin(0.205, 0.5);
    this.blade.setVisible(false);

    this.swordContainer.add([this.scabbard, this.blade]);
    this.swordContainer.setDepth(10);
    this.player.setDepth(9);

    // 10. 적 관리 그룹 생성
    this.enemies = this.physics.add.group();

    // 11. 충돌 처리 등록 (물리 반응 전 속도 저장 후 처치 & 핀볼 연속 타격)
    this.physics.add.collider(this.player, this.enemies, this.handleCombatCollision, this.capturePlayerImpactSpeed, this);
    // 적끼리도 물리 충돌시켜 서로 겹치지 않고 반발하도록 한다.
    this.physics.add.collider(this.enemies, this.enemies);

    // 바닥 아이템 그룹 및 플레이어 획득 판정 등록
    this.fieldItems = this.physics.add.group();
    this.physics.add.overlap(this.player, this.fieldItems, this.handleItemPickup, null, this);

    // 검기 이펙트 및 바람 방어막 레이어
    this.slashGraphics = this.add.graphics();
    this.slashGraphics.setDepth(15);
    this.windShieldGraphics = this.add.graphics();
    this.windShieldGraphics.setDepth(12);
    this.sectPassiveGraphics = this.add.graphics();
    this.sectPassiveGraphics.setDepth(11);

    // 런 성장 및 문파 선택 상태 (타이틀/시작 전 레벨 0, 문파 미선택)
    this.runLevel = 0;
    this.runExp = 0;
    this.pendingLevelUps = 0; // 턴 중 누적된 레벨업 대기 횟수 (적 턴 종료 후 일괄 순차 선택)
    this.selectedSect = null;
    this.learnedSkills = [];
    this.attackSkillQueue = [];
    this.attackCycleIndex = 0;
    this.sectPassiveReady = false;
    this.sectChoiceContainer = null;
    this.levelUpContainer = null;

    // 점수, 연참, 체력, 게임 오버, 타이틀 상태 변수
    this.score = 0;
    this.turnComboCount = 0; // 한 번의 발사에서 누적된 유효 타격 연참 수
    this.turnComboKillCount = 0; // 기존 속도 보상 계산용 처치 연참 수
    this.turnComboBonusGranted = false; // 5연참 체력 1개 리필 턴당 1회 제한
    this.hasWindShield = false; // 1회 피격 방어 초록색 바람 방어막
    this.windShieldAngle = 0;
    this.maxHp = 5;
    this.hp = 5;
    this.isGameOver = false;
    this.hpBlossoms = [];
    this.gameOverContainer = null;
    this.grayscaleFx = null;
    this.uiCamera = null;
    this.titleContainer = null;
    this.titlePetalTimer = null;
    this.turnState = 'TITLE'; // 'TITLE' | 'SECT_SELECT' | 'PLAYER_INPUT' | 'PLAYER_MOVING' | 'ENEMY_TURN' | 'RESPAWN' | 'GAME_OVER'
    this.lastPetalTime = 0;
    // 무당파·종남파 잔상을 그릴 단일 투명 도화지(depth 6: 바닥 위, 캐릭터 아래)
    this.sectTrailGraphics = this.add.graphics().setDepth(6);
    // 캐릭터가 지나간 좌표들을 순서대로 저장할 배열(메모장)
    this.sectTrailPoints = [];
    // 마지막으로 좌표를 기록한 위치와 방향
    this.lastTrailSamplePos = null;
    this.lastTrailSampleAngle = null;
    this.jongnamDistSinceStar = 0;
    this.lastPlayerHitTime = 0;
    this.playerAttackedThisTurn = false;
    this.enemyTurnLaunched = false;
    this.enemyTurnSettling = false;
    this.enemyLaunchTime = 0;
    this.isHitStopping = false;
    this.preImpact = null;
    this.isDragging = false;
    this.isSlashing = false;
    this.maxDragDistance = 120;
    this.maxSpeed = 800;

    // 조준선 그래픽스
    this.aimGraphics = this.add.graphics();

    // 12. 상단 HUD UI (좌측 상단: 점수 / 점수 아래줄: N 연참 / 우측 상단: 매화 체력 5개)
    this.createHudUI();
    this.setHudVisible(false); // 시작 화면에서는 HUD를 숨기고 출두 시 표시

    // 13. 슬링샷 입력 이벤트 등록
    this.setupInput();

    // 14. 시작 화면 (타이틀 현판 & 출두 버튼) 표시
    this.showTitleScreen();

    if (window.SwordSlingBoot) window.SwordSlingBoot.gameReady(this);
  }

  playSfx(key, volume = 0.5, rate = 1) {
    if (!this.sound || !this.cache.audio.exists(key)) return;
    this.sound.play(key, { volume, rate });
  }

  playTechniqueSfx(skill) {
    if (!skill?.id) return;
    const volume = skill.sect === 'hwasan' ? 0.54 : skill.type === 'support' ? 0.42 : 0.46;
    this.playSfx(`sfx_${skill.id}`, volume);
  }

  // 상단 HUD UI (좌측 상단: 점수 숫자 / 점수 아래줄: N 연참 / 우측 상단: 매화 체력 5개)
  createHudUI() {
    // 좌측 상단 모서리: 점수(숫자만 표기)
    this.scoreText = this.add.text(ARENA.x + 18, ARENA.y + 14, '0', {
      fontSize: '26px',
      fontStyle: 'bold',
      fontFamily: "'Song Myung', 'Noto Serif KR', serif",
      fill: '#e6c875',
      stroke: '#0c0a08',
      strokeThickness: 4
    });
    this.scoreText.setDepth(30);

    // 점수 바로 아래줄: 연참 수 (N 연참)
    this.comboText = this.add.text(ARENA.x + 18, ARENA.y + 45, '', {
      fontSize: '20px',
      fontStyle: 'bold',
      fontFamily: "'Song Myung', 'Noto Serif KR', serif",
      fill: '#ff7096',
      stroke: '#0c0a08',
      strokeThickness: 4
    });
    this.comboText.setOrigin(0, 0);
    this.comboText.setDepth(30);

    // 점수 반대편 (우측 상단 모서리): 매화 문양 체력 5개 가로 배치
    this.hpBlossoms = [];
    const blossomY = ARENA.y + 26;
    const spacing = 26;
    const startX = ARENA.x + ARENA.width - 18 - 4 * spacing; // 맨 오른쪽이 442에 위치 (인덱스 0: 맨 왼쪽 338 ~ 인덱스 4: 맨 오른쪽 442)

    for (let i = 0; i < this.maxHp; i++) {
      const bx = startX + i * spacing;
      const blossom = this.add.sprite(bx, blossomY, this.getHpTextureKey(true));
      blossom.setScale(0.82);
      blossom.setDepth(30);
      this.hpBlossoms.push(blossom);
    }

    // 상단 중앙: 현재 레벨 및 경험치(XP) 진행 막대
    const expCx = ARENA.x + ARENA.width / 2 - 8; // 좌측 점수와 우측 체력 5개 사이 중앙 균형
    this.expBarLayout = { x: expCx - 56, y: ARENA.y + 31, width: 112, height: 8 };

    this.levelText = this.add.text(expCx, ARENA.y + 18, 'Lv.0', {
      fontSize: '15px',
      fontStyle: 'bold',
      fontFamily: "'Noto Serif KR', serif",
      fill: '#f2ebdd',
      stroke: '#0c0a08',
      strokeThickness: 3.5
    }).setOrigin(0.5, 0.5).setDepth(30);

    this.expBarBg = this.add.graphics().setDepth(29);
    this.expBarFill = this.add.graphics().setDepth(30);

    this.expValueText = this.add.text(expCx, ARENA.y + 46, '0 / 30', {
      fontSize: '11px',
      fontStyle: 'bold',
      fontFamily: "'Noto Serif KR', serif",
      fill: '#cbd5e0',
      stroke: '#0c0a08',
      strokeThickness: 3
    }).setOrigin(0.5, 0.5).setDepth(30);

    this.updateExpHUD();
  }

  // 상단 HUD 표시/숨김 헬퍼
  setHudVisible(visible) {
    if (this.scoreText) this.scoreText.setVisible(visible);
    if (this.comboText) this.comboText.setVisible(visible);
    if (this.hpBlossoms) {
      this.hpBlossoms.forEach(b => b.setVisible(visible));
    }
    if (this.levelText) this.levelText.setVisible(visible);
    if (this.expBarBg) this.expBarBg.setVisible(visible);
    if (this.expBarFill) this.expBarFill.setVisible(visible);
    if (this.expValueText) this.expValueText.setVisible(visible);
  }

  // 다음 레벨까지 필요한 경험치 (레벨 1->2: 30, 2->3: 50, 3->4: 70 ...)
  getRequiredExpForLevel(level) {
    if (level < 1) return 30;
    return 30 + 20 * (level - 1);
  }

  // 경험치 및 레벨 HUD 갱신
  updateExpHUD() {
    if (!this.levelText || !this.expBarBg || !this.expBarFill || !this.expValueText) return;

    const effectiveLevel = Math.max(1, this.runLevel + this.pendingLevelUps);
    const reqExp = this.getRequiredExpForLevel(effectiveLevel);
    const ratio = reqExp > 0 ? Phaser.Math.Clamp(this.runExp / reqExp, 0, 1) : 0;

    const sect = this.selectedSect ? SECT_DATA[this.selectedSect] : null;
    const barColor = sect ? sect.accentColor : 0xd4af37;
    const borderColor = sect ? sect.accentColor : 0x9a7b3c;

    if (this.pendingLevelUps > 0) {
      this.levelText.setText(`Lv.${this.runLevel} (+${this.pendingLevelUps})`);
      this.levelText.setFill('#ffd700');
    } else {
      this.levelText.setText(`Lv.${this.runLevel}`);
      this.levelText.setFill(sect ? sect.lightHex : '#f2ebdd');
    }

    const { x, y, width, height } = this.expBarLayout;
    this.expBarBg.clear();
    this.expBarBg.fillStyle(0x100d0b, 0.9);
    this.expBarBg.fillRoundedRect(x, y, width, height, 3);
    this.expBarBg.lineStyle(1, borderColor, 0.85);
    this.expBarBg.strokeRoundedRect(x, y, width, height, 3);

    this.expBarFill.clear();
    const fillRatio = this.pendingLevelUps > 0 ? Math.max(ratio, 1) : ratio;
    if (fillRatio > 0) {
      this.expBarFill.fillStyle(this.pendingLevelUps > 0 ? 0xffd700 : barColor, 0.95);
      this.expBarFill.fillRoundedRect(x + 1, y + 1, Math.max(3, (width - 2) * fillRatio), height - 2, 2);
    }

    this.expValueText.setText(`${this.runExp} / ${reqExp} XP`);
  }

  // 게임 시작 타이틀 화면 (게임 마크 '핀볼 검객' & '출두' 버튼)
  showTitleScreen() {
    this.titleContainer = this.add.container(0, 0);
    this.titleContainer.setDepth(50);

    const cx = ARENA.x + ARENA.width / 2;

    // 1) 배경 은은한 앰비언트 중립 금빛/상아빛 기운 입자 (매화 아님)
    this.titlePetalTimer = this.time.addEvent({
      delay: 420,
      callback: () => {
        if (this.turnState !== 'TITLE') return;
        const px = Phaser.Math.Between(ARENA.x + 20, ARENA.x + ARENA.width - 20);
        const moteColor = Phaser.Math.RND.pick([0xd4af37, 0xf2ebdd, 0xb49a68]);
        const mote = this.add.circle(px, ARENA.y - 10, Phaser.Math.FloatBetween(1.6, 3.0), moteColor, 0.75);
        mote.setDepth(45);

        this.tweens.add({
          targets: mote,
          y: ARENA.y + ARENA.height + 25,
          x: px + Phaser.Math.Between(-30, 30),
          alpha: 0.15,
          duration: Phaser.Math.Between(3600, 5200),
          ease: 'Linear',
          onComplete: () => mote.destroy()
        });
      },
      loop: true
    });

    // 2) 게임 중앙 상단: 게임 마크 (핀볼 검객 전통 현판)
    const logoY = ARENA.y + 155;
    const logoContainer = this.add.container(0, 0);

    const plaqueW = 330;
    const plaqueH = 130;
    const px = cx - plaqueW / 2;
    const py = logoY - plaqueH / 2;

    const plaqueBg = this.add.graphics();
    // 흑칠 목재 바탕
    plaqueBg.fillStyle(0x16100c, 0.96);
    plaqueBg.fillRect(px, py, plaqueW, plaqueH);

    // 황금/황동 외곽 테두리
    plaqueBg.lineStyle(3.5, 0xd4af37, 1);
    plaqueBg.strokeRect(px, py, plaqueW, plaqueH);

    // 단청 주홍 안쪽 테두리
    plaqueBg.lineStyle(1.5, 0x8f2d24, 0.9);
    plaqueBg.strokeRect(px + 5, py + 5, plaqueW - 10, plaqueH - 10);

    // 네 모서리 금구 장식
    const cornerSize = 14;
    const corners = [
      [px, py],
      [px + plaqueW, py],
      [px, py + plaqueH],
      [px + plaqueW, py + plaqueH]
    ];
    plaqueBg.fillStyle(0xd4af37, 1);
    corners.forEach(([kx, ky]) => {
      plaqueBg.fillRect(kx - cornerSize / 2, ky - cornerSize / 2, cornerSize, cornerSize);
    });
    plaqueBg.fillStyle(0x16100c, 1);
    corners.forEach(([kx, ky]) => {
      plaqueBg.fillCircle(kx, ky, 2.5);
    });

    // 상단 아치 장식선
    plaqueBg.lineStyle(2, 0xd4af37, 0.8);
    plaqueBg.lineBetween(cx - 60, py + 2, cx + 60, py + 2);

    logoContainer.add(plaqueBg);

    // 현판 내부 텍스트 (문파 편향 없는 중립 무협 타이틀)
    const subHeader = this.add.text(cx, logoY - 36, '―  三  派  爭  覇  ―', {
      fontSize: '15px',
      fontStyle: 'bold',
      fontFamily: "'Song Myung', 'Noto Serif KR', serif",
      fill: '#cbd5e0',
      stroke: '#0c0a08',
      strokeThickness: 3
    }).setOrigin(0.5, 0.5);

    const mainTitle = this.add.text(cx, logoY + 4, '핀  볼  검  객', {
      fontSize: '42px',
      fontStyle: 'bold',
      fontFamily: "'Song Myung', 'Noto Serif KR', serif",
      fill: '#ffd700',
      stroke: '#0c0a08',
      strokeThickness: 7
    }).setOrigin(0.5, 0.5);

    const genreSub = this.add.text(cx, logoY + 42, '彈 珠 劍 客  ·  조 선  턴 제  슬 링 샷', {
      fontSize: '13px',
      fontStyle: 'bold',
      fontFamily: "'Song Myung', 'Noto Serif KR', serif",
      fill: '#d4af37',
      stroke: '#0c0a08',
      strokeThickness: 3
    }).setOrigin(0.5, 0.5);

    // 좌우 중립 황동 인장 장식 (매화 제거)
    const sealDeco = this.add.graphics();
    [cx - 132, cx + 132].forEach(sx => {
      sealDeco.fillStyle(0x2e1a12, 1);
      sealDeco.fillCircle(sx, logoY + 4, 11);
      sealDeco.lineStyle(2, 0xd4af37, 0.95);
      sealDeco.strokeCircle(sx, logoY + 4, 11);
      sealDeco.fillStyle(0xd4af37, 1);
      sealDeco.fillCircle(sx, logoY + 4, 4);
    });

    logoContainer.add([subHeader, mainTitle, genreSub, sealDeco]);

    // 타이틀 로고 은은한 부유 애니메이션
    this.tweens.add({
      targets: logoContainer,
      y: '-=6',
      duration: 1700,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });

    this.titleContainer.add(logoContainer);

    // 3) 최고 기록 표기
    const HIGH_SCORE_KEY = 'swordsling_highscore';
    const bestScore = parseInt(localStorage.getItem(HIGH_SCORE_KEY), 10) || 0;
    const bestText = this.add.text(cx, logoY + 96, `최 고  기 록 : ${bestScore.toLocaleString()} 점`, {
      fontSize: '16px',
      fontFamily: "'Song Myung', 'Noto Serif KR', serif",
      fill: '#e2e8f0',
      stroke: '#0c0a08',
      strokeThickness: 3
    }).setOrigin(0.5, 0.5);
    this.titleContainer.add(bestText);

    // 4) 검객 발치 원상(圓相) 결투 문양
    const zenDeco = this.add.graphics();
    zenDeco.lineStyle(2, 0x4a3527, 0.6);
    zenDeco.strokeCircle(cx, ARENA.y + 440, 50);
    zenDeco.lineStyle(1, 0x8f2d24, 0.4);
    zenDeco.strokeCircle(cx, ARENA.y + 440, 60);
    this.titleContainer.add(zenDeco);

    // 5) 게임 시작 버튼 ("출두" - 出頭)
    const btnX = cx;
    const btnY = ARENA.y + 575;
    const btnW = 200;
    const btnH = 56;

    const btnContainer = this.add.container(0, 0);
    const btnBg = this.add.graphics();

    const drawStartBtn = (bgColor, strokeColor, strokeWidth = 3) => {
      btnBg.clear();
      btnBg.fillStyle(bgColor, 1);
      btnBg.fillRect(btnX - btnW / 2, btnY - btnH / 2, btnW, btnH);
      btnBg.lineStyle(strokeWidth, strokeColor, 1);
      btnBg.strokeRect(btnX - btnW / 2, btnY - btnH / 2, btnW, btnH);
      btnBg.lineStyle(1.5, 0x8f2d24, 0.9);
      btnBg.strokeRect(btnX - btnW / 2 + 4, btnY - btnH / 2 + 4, btnW - 8, btnH - 8);

      const cSize = 10;
      const bCorners = [
        [btnX - btnW / 2, btnY - btnH / 2],
        [btnX + btnW / 2, btnY - btnH / 2],
        [btnX - btnW / 2, btnY + btnH / 2],
        [btnX + btnW / 2, btnY + btnH / 2]
      ];
      btnBg.fillStyle(0xd4af37, 1);
      bCorners.forEach(([bx, by]) => {
        btnBg.fillRect(bx - cSize / 2, by - cSize / 2, cSize, cSize);
      });
    };
    drawStartBtn(0x3a1512, 0xd4af37, 3);

    const btnText = this.add.text(btnX, btnY - 7, '출    두', {
      fontSize: '28px',
      fontStyle: 'bold',
      fontFamily: "'Song Myung', 'Noto Serif KR', serif",
      fill: '#fff7ed',
      stroke: '#0c0a08',
      strokeThickness: 5
    }).setOrigin(0.5, 0.5);

    const btnSub = this.add.text(btnX, btnY + 16, '―  出  頭  ·  게 임  시 작  ―', {
      fontSize: '12px',
      fontStyle: 'bold',
      fontFamily: "'Song Myung', 'Noto Serif KR', serif",
      fill: '#fbd38d',
      stroke: '#0c0a08',
      strokeThickness: 3
    }).setOrigin(0.5, 0.5);

    btnContainer.add([btnBg, btnText, btnSub]);

    // 시작 버튼 유도 숨쉬기 트윈
    const pulseTween = this.tweens.add({
      targets: btnContainer,
      scaleX: 1.03,
      scaleY: 1.03,
      duration: 900,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });

    const hitZone = this.add.zone(btnX, btnY, btnW, btnH).setOrigin(0.5, 0.5).setInteractive({ useHandCursor: true });
    hitZone.on('pointerover', () => {
      drawStartBtn(0x521d18, 0xffe082, 3.5);
      btnText.setScale(1.05);
      btnSub.setScale(1.05);
    });
    hitZone.on('pointerout', () => {
      drawStartBtn(0x3a1512, 0xd4af37, 3);
      btnText.setScale(1.0);
      btnSub.setScale(1.0);
    });
    hitZone.on('pointerdown', () => {
      hitZone.disableInteractive();
      pulseTween.stop();
      btnContainer.setScale(1);
      btnContainer.setVisible(false); // 베기 파편 애니메이션으로 즉시 대체

      // 버튼을 베는 일도양단 이펙트 발동 후 게임 시작
      this.triggerButtonSlashEffect(btnX, btnY, btnW, btnH, '출두', () => {
        this.startGameFromTitle();
      });
    });

    this.titleContainer.add([btnContainer, hitZone]);

    // 6) 하단 플레이 힌트 안내문
    const hintText = this.add.text(cx, ARENA.y + 665, '화면을 터치 & 드래그하여 검기를 날리십시오', {
      fontSize: '14px',
      fontFamily: "'Song Myung', 'Noto Serif KR', serif",
      fill: '#94a3b8',
      stroke: '#0c0a08',
      strokeThickness: 3
    }).setOrigin(0.5, 0.5);
    this.titleContainer.add(hintText);
  }

  // 버튼을 베는 일도양단(一刀兩斷) 참격 이펙트 (출두 및 재출두 공용)
  triggerButtonSlashEffect(bx, by, bw, bh, btnType, onComplete) {
    this.playSfx(btnType === '출두' ? 'sfx_button_chuldu' : 'sfx_button_jachul', 0.62);
    const dy = 14;
    const xL = bx - bw / 2;
    const xR = bx + bw / 2;
    const yT = by - bh / 2;
    const yB = by + bh / 2;
    const yCutL = by - dy;
    const yCutR = by + dy;

    // 1) 상단 절단 조각
    const topPiece = this.add.graphics();
    topPiece.setDepth(55);
    topPiece.fillStyle(0x3a1512, 1);
    topPiece.beginPath();
    topPiece.moveTo(xL, yT);
    topPiece.lineTo(xR, yT);
    topPiece.lineTo(xR, yCutR);
    topPiece.lineTo(xL, yCutL);
    topPiece.closePath();
    topPiece.fillPath();
    topPiece.lineStyle(2, 0xd4af37, 1);
    topPiece.strokePath();

    // 2) 하단 절단 조각
    const bottomPiece = this.add.graphics();
    bottomPiece.setDepth(55);
    bottomPiece.fillStyle(0x3a1512, 1);
    bottomPiece.beginPath();
    bottomPiece.moveTo(xL, yCutL);
    bottomPiece.lineTo(xR, yCutR);
    bottomPiece.lineTo(xR, yB);
    bottomPiece.lineTo(xL, yB);
    bottomPiece.closePath();
    bottomPiece.fillPath();
    bottomPiece.lineStyle(2, 0xd4af37, 1);
    bottomPiece.strokePath();

    // 3) 칼날 참격 섬광선 (순백색 + 진홍 검기)
    const slashLine = this.add.graphics();
    slashLine.setDepth(56);
    slashLine.lineStyle(10, 0xff0044, 0.95);
    slashLine.lineBetween(xL - 30, yCutL - 7, xR + 30, yCutR + 7);
    slashLine.lineStyle(4, 0xffd700, 0.95);
    slashLine.lineBetween(xL - 30, yCutL - 7, xR + 30, yCutR + 7);
    slashLine.lineStyle(2, 0xffffff, 1);
    slashLine.lineBetween(xL - 30, yCutL - 7, xR + 30, yCutR + 7);

    this.tweens.add({
      targets: slashLine,
      alpha: 0,
      duration: 180,
      ease: 'Power2',
      onComplete: () => slashLine.destroy()
    });

    // 4) 상/하단 조각 분리 이동 애니메이션
    this.tweens.add({
      targets: topPiece,
      x: '-=16',
      y: '-=12',
      rotation: -0.10,
      alpha: 0,
      duration: 320,
      ease: 'Cubic.easeOut',
      onComplete: () => topPiece.destroy()
    });

    this.tweens.add({
      targets: bottomPiece,
      x: '+=16',
      y: '+=12',
      rotation: 0.10,
      alpha: 0,
      duration: 320,
      ease: 'Cubic.easeOut',
      onComplete: () => bottomPiece.destroy()
    });

    // 5) 중립 황금·은백 검기 파편 폭발 (매화 꽃잎 제거)
    for (let i = 0; i < 14; i++) {
      const px = Phaser.Math.Between(xL, xR);
      const py = Phaser.Math.Linear(yCutL, yCutR, (px - xL) / bw);
      const sparkColor = Phaser.Math.RND.pick([0xffd700, 0xf2ebdd, 0xb49a68]);
      const spark = this.add.circle(px, py, Phaser.Math.FloatBetween(2, 3.8), sparkColor, 1);
      spark.setDepth(57);

      const pAngle = (i % 2 === 0 ? -Math.PI / 2 : Math.PI / 2) + Phaser.Math.FloatBetween(-0.6, 0.6);
      const dist = Phaser.Math.Between(35, 80);

      this.tweens.add({
        targets: spark,
        x: px + Math.cos(pAngle) * dist,
        y: py + Math.sin(pAngle) * dist,
        alpha: 0,
        scaleX: 0.3,
        scaleY: 0.3,
        duration: Phaser.Math.Between(320, 480),
        ease: 'Cubic.easeOut',
        onComplete: () => spark.destroy()
      });
    }

    // 6) 화면 진동 및 스파크
    this.cameras.main.shake(100, 0.010);
    this.createImpactSpark(bx, by);

    // 7) 잠시 후 콜백 실행 (게임 시작 또는 재시작)
    this.time.delayedCall(360, () => {
      if (onComplete) onComplete();
    });
  }

  // 시작 화면에서 게임으로 본격 진입
  startGameFromTitle() {
    this.isTitleMusicActive = false;
    this.introMusic.stop();
    this.gameMusic.play();

    if (this.titlePetalTimer) {
      this.titlePetalTimer.remove();
      this.titlePetalTimer = null;
    }

    if (this.titleContainer) {
      this.tweens.add({
        targets: this.titleContainer,
        alpha: 0,
        duration: 250,
        ease: 'Power2',
        onComplete: () => {
          if (this.titleContainer) {
            this.titleContainer.destroy();
            this.titleContainer = null;
          }
        }
      });
    }

    // 초기 적 4마리 스폰 (등장 스케일 애니메이션)
    this.spawnInitialEnemies();

    // 첫 턴 진입 시 레벨 1 전환 및 첫 문파 선택 (선택 전까지 조작/적 턴 대기)
    this.time.delayedCall(280, () => {
      if (!this.isGameOver) {
        this.enterSectSelection();
      }
    });
  }

  // 런 성장 상태 초기화 (타이틀/재출두 시 레벨 0, 문파 미선택 복귀)
  resetRunGrowthState() {
    this.runLevel = 0;
    this.runExp = 0;
    this.pendingLevelUps = 0;
    this.selectedSect = null;
    this.learnedSkills = [];
    this.attackSkillQueue = [];
    this.attackCycleIndex = 0;
    this.sectPassiveReady = false;

    if (this.sectPassiveGraphics) {
      this.sectPassiveGraphics.clear();
    }
    if (this.sectTrailGraphics) {
      this.sectTrailGraphics.clear();
    }
    this.sectTrailPoints = [];
    this.lastTrailSamplePos = null;
    if (this.sectChoiceContainer) {
      this.sectChoiceContainer.destroy();
      this.sectChoiceContainer = null;
    }
    if (this.levelUpContainer) {
      this.levelUpContainer.destroy();
      this.levelUpContainer = null;
    }

    // 플레이어/검/HUD/체력 표식을 중립 기본 상태로 복구
    if (this.player) {
      this.player.setTexture('player');
      this.player.clearTint();
    }
    if (this.blade) this.blade.clearTint();
    if (this.blade) this.blade.setTexture('hwando_blade');
    if (this.scabbard) {
      this.scabbard.clearTint();
      this.scabbard.setTexture('hwando_scabbard');
    }
    if (this.comboText) {
      this.comboText.setFill('#d4af37');
    }
    this.refreshHpBlossomTextures();
    this.updateExpHUD();
  }

  // 첫 턴 레벨 1 전환 및 세 문파 선택 화면 진입
  enterSectSelection() {
    if (this.isGameOver) return;
    this.runLevel = 1;
    this.runExp = 0;
    this.pendingLevelUps = 0;
    this.updateExpHUD();
    this.turnState = 'SECT_SELECT';
    this.isDragging = false;
    this.aimGraphics.clear();
    this.player.setVelocity(0, 0);

    this.showSectSelectionModal();
  }

  // 화산·무당·종남 3개 문파 선택 카드 UI 생성 (모바일 세로 480x800 최적화)
  showSectSelectionModal() {
    if (this.sectChoiceContainer) {
      this.sectChoiceContainer.destroy();
      this.sectChoiceContainer = null;
    }

    const cx = ARENA.x + ARENA.width / 2;
    this.sectChoiceContainer = this.add.container(0, 0);
    this.sectChoiceContainer.setDepth(58);

    // 1) 반투명 수묵 배경 오버레이 (뒤쪽 아레나 입력 차단)
    const overlay = this.add.graphics();
    overlay.fillStyle(0x090706, 0.84);
    overlay.fillRect(0, 0, 480, 800);
    overlay.setInteractive(new Phaser.Geom.Rectangle(0, 0, 480, 800), Phaser.Geom.Rectangle.Contains);
    this.sectChoiceContainer.add(overlay);

    // 2) 상단 헤더 ("제 1경지 · 문파 입문")
    const headerSub = this.add.text(cx, 72, '―  제  1  경  지  ·  입  문  ―', {
      fontSize: '14px',
      fontStyle: 'bold',
      fontFamily: "'Song Myung', 'Noto Serif KR', serif",
      fill: '#d4af37',
      stroke: '#0c0a08',
      strokeThickness: 3
    }).setOrigin(0.5, 0.5);

    const headerTitle = this.add.text(cx, 105, '문파를 선택하십시오', {
      fontSize: '28px',
      fontStyle: 'bold',
      fontFamily: "'Song Myung', 'Noto Serif KR', serif",
      fill: '#f2ebdd',
      stroke: '#0c0a08',
      strokeThickness: 5
    }).setOrigin(0.5, 0.5);

    const headerDesc = this.add.text(cx, 134, '선택한 문파의 기본 무공 3식(공격 2 · 지원 1)으로 출두합니다', {
      fontSize: '12px',
      fontFamily: "'Noto Serif KR', serif",
      fill: '#b49a68',
      stroke: '#0c0a08',
      strokeThickness: 3
    }).setOrigin(0.5, 0.5);

    this.sectChoiceContainer.add([headerSub, headerTitle, headerDesc]);

    // 3) 3개 문파 카드 세로 배치 (396 x 168, 간격 16px)
    const sectOrder = ['hwasan', 'mudang', 'jongnam'];
    const cardW = 396;
    const cardH = 166;
    const startY = 250;
    const gapY = 182;

    sectOrder.forEach((sectId, idx) => {
      const sect = SECT_DATA[sectId];
      const cardY = startY + idx * gapY;
      const cardX = cx;
      const leftX = cardX - cardW / 2;
      const topY = cardY - cardH / 2;

      const cardGroup = this.add.container(0, 0);

      // 카드 배경 및 테두리
      const cardBg = this.add.graphics();
      const drawCardBg = (isHover = false) => {
        cardBg.clear();
        cardBg.fillStyle(sect.bgColor, 0.96);
        cardBg.fillRect(leftX, topY, cardW, cardH);

        const borderCol = isHover ? 0xfef3c7 : sect.accentColor;
        const borderW = isHover ? 3 : 2;
        cardBg.lineStyle(borderW, borderCol, 0.95);
        cardBg.strokeRect(leftX, topY, cardW, cardH);

        cardBg.lineStyle(1, sect.primaryColor, 0.85);
        cardBg.strokeRect(leftX + 4, topY + 4, cardW - 8, cardH - 8);

        // 좌측 이펙트 미리보기 프레임
        cardBg.fillStyle(0x0b0a09, 0.72);
        cardBg.fillRect(leftX + 12, topY + 14, 96, cardH - 28);
        cardBg.lineStyle(1, sect.accentColor, 0.55);
        cardBg.strokeRect(leftX + 12, topY + 14, 96, cardH - 28);
      };
      drawCardBg(false);
      cardGroup.add(cardBg);

      // 좌측 핵심 이펙트 미리보기 그래픽
      const previewCx = leftX + 60;
      const previewCy = cardY;
      const previewG = this.drawSectPreview(sectId, previewCx, previewCy);
      cardGroup.add(previewG);

      // 우측 텍스트 영역
      const textX = leftX + 122;

      const titleTxt = this.add.text(textX, topY + 20, `${sect.name} · ${sect.martialName}`, {
        fontSize: '18px',
        fontStyle: 'bold',
        fontFamily: "'Song Myung', 'Noto Serif KR', serif",
        fill: sect.lightHex,
        stroke: '#0c0a08',
        strokeThickness: 4
      }).setOrigin(0, 0);

      const roleTxt = this.add.text(textX, topY + 45, sect.role, {
        fontSize: '13px',
        fontStyle: 'bold',
        fontFamily: "'Noto Serif KR', serif",
        fill: sect.accentHex,
        stroke: '#0c0a08',
        strokeThickness: 3
      }).setOrigin(0, 0);

      const summaryTxt = this.add.text(textX, topY + 66, sect.summary, {
        fontSize: '11.5px',
        fontFamily: "'Noto Serif KR', serif",
        fill: '#cbd5e0',
        wordWrap: { width: 258 }
      }).setOrigin(0, 0);

      // 기본 기술 3개 요약 표시
      const atk1 = sect.starterSkills[0];
      const atk2 = sect.starterSkills[1];
      const sup1 = sect.starterSkills[2];
      const skillsSummary = this.add.text(
        textX,
        topY + 104,
        `• [공격1] ${atk1.name}   [공격2] ${atk2.name}\n• [지원] ${sup1.name}: ${sup1.desc}`,
        {
          fontSize: '10.5px',
          fontFamily: "'Noto Serif KR', serif",
          fill: '#e2e8f0',
          lineSpacing: 4,
          wordWrap: { width: 260 }
        }
      ).setOrigin(0, 0);

      cardGroup.add([titleTxt, roleTxt, summaryTxt, skillsSummary]);

      // 터치/클릭 히트존
      const hitZone = this.add.zone(cardX, cardY, cardW, cardH).setOrigin(0.5, 0.5).setInteractive({ useHandCursor: true });
      hitZone.on('pointerover', () => {
        drawCardBg(true);
        cardGroup.setScale(1.015);
      });
      hitZone.on('pointerout', () => {
        drawCardBg(false);
        cardGroup.setScale(1.0);
      });
      hitZone.on('pointerdown', () => {
        // 중복 클릭 방지 후 문파 확정
        this.sectChoiceContainer.iterate(child => {
          if (child.disableInteractive) child.disableInteractive();
        });
        this.cameras.main.flash(140, 255, 255, 255);
        const selectionSkill = sect.starterSkills.find(skill => skill.type === 'attack');
        if (selectionSkill) this.playSfx(`sfx_${selectionSkill.id}`, 0.34, 1.08);
        this.selectSect(sectId);
      });

      this.sectChoiceContainer.add([cardGroup, hitZone]);
    });

    // 부드러운 등장 연출
    this.sectChoiceContainer.setAlpha(0);
    this.tweens.add({
      targets: this.sectChoiceContainer,
      alpha: 1,
      duration: 240,
      ease: 'Power2'
    });
  }

  // 문파 선택 카드 내 핵심 이펙트 미리보기 생성
  drawSectPreview(sectId, px, py) {
    const g = this.add.graphics();
    g.setPosition(px, py);

    if (sectId === 'hwasan') {
      // 화산파: 진홍/분홍 교차 X자 참격 + 5엽 매화 꽃잎 미리보기
      g.lineStyle(5, 0xc91834, 0.85);
      g.lineBetween(-30, -28, 30, 28);
      g.lineBetween(30, -28, -30, 28);
      g.lineStyle(2.5, 0xff7096, 1);
      g.lineBetween(-26, -24, 26, 24);
      g.lineBetween(26, -24, -26, 24);
      g.lineStyle(1.5, 0xffe6ee, 1);
      g.lineBetween(-20, -18, 20, 18);
      g.lineBetween(20, -18, -20, 18);

      // 꽃잎 4점
      const pts = [[-22, 16], [22, -16], [-18, -22], [18, 22]];
      pts.forEach(([ox, oy], i) => {
        g.fillStyle(i % 2 === 0 ? 0xff2a55 : 0xff8da1, 0.95);
        g.fillCircle(ox, oy, 4);
      });
    } else if (sectId === 'mudang') {
      // 무당파: 흑·백·회색 태극 원반 + 음양 곡선 궤적 + 소량 금색 강조
      g.lineStyle(2, 0xb59b64, 0.9);
      g.strokeCircle(0, 0, 24);
      g.fillStyle(0xf2f1ec, 1);
      g.slice(0, 0, 22, -Math.PI / 2, Math.PI / 2, false);
      g.fillPath();
      g.fillStyle(0x17191c, 1);
      g.slice(0, 0, 22, Math.PI / 2, (Math.PI * 3) / 2, false);
      g.fillPath();

      g.fillStyle(0xf2f1ec, 1);
      g.fillCircle(0, -11, 11);
      g.fillStyle(0x17191c, 1);
      g.fillCircle(0, 11, 11);

      g.fillStyle(0x17191c, 1);
      g.fillCircle(0, -11, 3.5);
      g.fillStyle(0xf2f1ec, 1);
      g.fillCircle(0, 11, 3.5);

      // 수묵 곡선 호
      g.lineStyle(2.5, 0x9298a1, 0.85);
      g.beginPath();
      g.arc(0, 0, 33, -0.8, 0.9, false);
      g.strokePath();
      g.beginPath();
      g.arc(0, 0, 33, Math.PI - 0.8, Math.PI + 0.9, false);
      g.strokePath();
    } else {
      // 종남파: 푸른 별빛 직선 은하수 검기 + 별자리 연결선
      g.lineStyle(7, 0x1e3a8a, 0.75);
      g.lineBetween(-32, 26, 32, -26);
      g.lineStyle(3.5, 0x3478d4, 0.95);
      g.lineBetween(-32, 26, 32, -26);
      g.lineStyle(1.6, 0xe4f0ff, 1);
      g.lineBetween(-30, 24, 30, -24);

      // 별자리 보호선 및 별점 4개
      const stars = [[-22, -16], [0, -24], [22, -10], [-14, 18]];
      g.lineStyle(1.2, 0x60a5fa, 0.75);
      g.lineBetween(stars[0][0], stars[0][1], stars[1][0], stars[1][1]);
      g.lineBetween(stars[1][0], stars[1][1], stars[2][0], stars[2][1]);
      stars.forEach(([sx, sy]) => {
        g.fillStyle(0xe4f0ff, 1);
        g.fillCircle(sx, sy, 2.8);
      });
    }

    // 미세한 숨쉬기 애니메이션
    this.tweens.add({
      targets: g,
      scaleX: 1.07,
      scaleY: 1.07,
      duration: 950,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });

    return g;
  }

  // 문파 확정: 기본 기술 3개(공격 2 + 지원 1) 활성화, 외형/HUD 적용 후 첫 조작 오픈
  selectSect(sectId) {
    const sect = SECT_DATA[sectId];
    if (!sect) return;

    this.selectedSect = sectId;
    this.learnedSkills = sect.starterSkills.map(s => ({ ...s, tier: 1 }));
    this.attackSkillQueue = this.learnedSkills.filter(s => s.type === 'attack');
    this.attackCycleIndex = 0;
    this.sectPassiveReady = false;

    // 문파 테마색 및 HUD 강조 적용
    this.applySectVisualTheme(sect);
    this.setHudVisible(true);

    // 선택 UI 닫기
    if (this.sectChoiceContainer) {
      const targetContainer = this.sectChoiceContainer;
      this.sectChoiceContainer = null;
      this.tweens.add({
        targets: targetContainer,
        alpha: 0,
        duration: 200,
        ease: 'Power2',
        onComplete: () => targetContainer.destroy()
      });
    }

    // 문파 입문 안내 팝업
    this.showFloatNotice(
      this.player.x,
      this.player.y - 42,
      `${sect.name} 입문 · ${sect.martialName}`,
      sect.accentHex,
      1100
    );

    // 첫 조작 입력 가능 상태로 전환 및 첫 턴 아이템 스폰 체크
    this.time.delayedCall(220, () => {
      if (!this.isGameOver) {
        this.turnState = 'PLAYER_INPUT';
        this.trySpawnTurnItem();
      }
    });
  }

  // 선택한 문파의 시각 테마를 플레이어/무기/체력문양/HUD에 반영
  applySectVisualTheme(sect) {
    if (!sect) return;
    if (this.comboText) {
      this.comboText.setFill(sect.accentHex);
    }
    if (this.player) {
      this.player.setTexture(`player_${sect.id}`);
      this.player.clearTint();
    }
    if (sect.id === 'hwasan') {
      this.blade.setTexture('hwando_blade_hwasan');
      this.blade.clearTint();
      this.scabbard.setTexture('hwando_scabbard_hwasan');
      this.scabbard.clearTint();
    } else if (sect.id === 'mudang') {
      this.blade.setTexture('hwando_blade_mudang');
      this.blade.clearTint();
      this.scabbard.setTexture('hwando_scabbard_mudang');
      this.scabbard.clearTint();
    } else if (sect.id === 'jongnam') {
      this.blade.setTexture('hwando_blade_jongnam');
      this.blade.clearTint();
      this.scabbard.setTexture('hwando_scabbard_jongnam');
      this.scabbard.clearTint();
    }
    this.refreshHpBlossomTextures();
    this.updateExpHUD();
  }

  // 공격 순환 목록에서 현재 발동할 공격 기술 반환 및 인덱스 순환
  getNextAttackSkill() {
    if (!this.attackSkillQueue || this.attackSkillQueue.length === 0) return null;
    const skill = this.attackSkillQueue[this.attackCycleIndex % this.attackSkillQueue.length];
    this.attackCycleIndex = (this.attackCycleIndex + 1) % this.attackSkillQueue.length;
    return skill;
  }

  // 공격 조건을 만족한 문파 지원식을 다음 적 턴의 제한된 방어 횟수로 준비
  prepareSectPassive(killCount, hitCount) {
    const supports = this.learnedSkills.filter(skill => skill.type === 'support');
    const support = supports[supports.length - 1];
    if (!support) return;

    const qualifies = support.effectType === 'hwasan_passive'
      ? killCount > 0
      : hitCount > 0;
    if (!qualifies) return;

    const maxCharges = Math.min(3, supports.reduce((total, skill) => total + Math.max(1, skill.tier || 1), 0));
    const currentCharges = this.sectPassiveReady?.skillId === support.id
      ? this.sectPassiveReady.charges
      : 0;
    this.sectPassiveReady = {
      skillId: support.id,
      effectType: support.effectType,
      name: support.name,
      charges: Math.min(maxCharges, currentCharges + 1)
    };
    this.showFloatNotice(
      this.player.x,
      this.player.y - 38,
      `${support.name} 준비 (${this.sectPassiveReady.charges}회 방어)`,
      SECT_DATA[this.selectedSect].accentHex,
      750
    );
  }

  // 적 턴 접촉 시 준비된 문파 패시브를 한 번 소모
  consumeSectPassive(enemy) {
    const passive = this.sectPassiveReady;
    if (!passive || passive.charges <= 0) return false;

    passive.charges -= 1;
    if (passive.charges <= 0) this.sectPassiveReady = false;
    this.triggerSectPassiveDefense(passive, enemy);
    this.showFloatNotice(this.player.x, this.player.y - 34, `${passive.name} · 피격 무효`, SECT_DATA[this.selectedSect].accentHex, 800);
    this.cameras.main.shake(75, 0.006);
    return true;
  }

  // 문파별 패시브 방어 연출과 무당의 흘려내기/종남의 반격 표식
  triggerSectPassiveDefense(passive, enemy) {
    this.playTechniqueSfx({ id: passive.skillId, sect: this.selectedSect, type: 'support' });
    const g = this.add.graphics().setDepth(24);
    const x = this.player.x;
    const y = this.player.y;

    if (passive.effectType === 'hwasan_passive') {
      g.lineStyle(3, 0xff7096, 0.9);
      g.strokeCircle(x, y, 30);
      g.lineStyle(1.5, 0xffe6ee, 0.95);
      g.strokeCircle(x, y, 21);
      if (passive.skillId === 'hwasan_sup_2') {
        g.lineStyle(1.5, 0xd4af37, 0.9);
        g.strokeCircle(x, y, 38);
      }
      const petalCount = passive.skillId === 'hwasan_sup_2' ? 10 : 5;
      for (let i = 0; i < petalCount; i++) {
        const angle = (i * Math.PI * 2) / petalCount;
        const radius = passive.skillId === 'hwasan_sup_2' && i % 2 ? 37 : 29;
        const petal = this.add.sprite(x + Math.cos(angle) * radius, y + Math.sin(angle) * radius, i % 2 ? 'petal_white' : 'petal_pink');
        petal.setDepth(25).setScale(passive.skillId === 'hwasan_sup_2' ? 0.95 : 0.8);
        this.tweens.add({
          targets: petal,
          x: petal.x + Math.cos(angle) * 18,
          y: petal.y + Math.sin(angle) * 18,
          rotation: petal.rotation + (i % 2 ? 1.4 : -1.4),
          alpha: 0,
          scale: 0.2,
          duration: 360,
          onComplete: () => petal.destroy()
        });
      }
    } else if (passive.effectType === 'mudang_passive') {
      g.lineStyle(4, 0xf2f1ec, 0.9);
      g.beginPath();
      g.arc(x, y, 28, -2.4, 0.4, false);
      g.strokePath();
      g.lineStyle(2, 0xb59b64, 0.9);
      g.beginPath();
      g.arc(x, y, 34, 0.7, 3.5, false);
      g.strokePath();
      g.lineStyle(1.6, 0x9298a1, 0.85);
      g.beginPath();
      g.arc(x, y, 22, 0.25, 2.65, false);
      g.strokePath();
      if (passive.skillId === 'mudang_sup_2') {
        g.lineStyle(2.2, 0xb59b64, 0.9);
        g.strokeCircle(x, y, 39);
      }
      for (let i = 0; i < 6; i++) {
        const angle = (i * Math.PI * 2) / 6;
        const mote = this.add.circle(x + Math.cos(angle) * 26, y + Math.sin(angle) * 26, i % 2 ? 2 : 2.8, i % 2 ? 0xf2f1ec : 0xb59b64, 1).setDepth(25);
        this.tweens.add({
          targets: mote,
          x: x + Math.cos(angle + 0.55) * 42,
          y: y + Math.sin(angle + 0.55) * 42,
          alpha: 0,
          scale: 0.2,
          duration: 320,
          onComplete: () => mote.destroy()
        });
      }
      if (enemy?.body) {
        const angle = Phaser.Math.Angle.Between(x, y, enemy.x, enemy.y);
        enemy.setVelocity(Math.cos(angle) * 170, Math.sin(angle) * 170);
      }
    } else {
      const advanced = passive.skillId === 'jongnam_sup_2';
      g.lineStyle(4, 0x1e3a8a, 0.58);
      g.strokeCircle(x, y, 31);
      g.lineStyle(2.2, 0x93c5fd, 1);
      g.strokeCircle(x, y, 31);
      g.lineStyle(1.2, 0xe4f0ff, 0.9);
      g.strokeCircle(x, y, 21);
      const points = advanced
        ? [[x - 21, y - 9], [x - 12, y - 24], [x + 3, y - 17], [x + 21, y - 12], [x + 15, y + 9], [x + 3, y + 23], [x - 15, y + 17]]
        : [[x - 18, y - 10], [x, y - 24], [x + 19, y - 4], [x + 8, y + 19], [x - 14, y + 15]];
      g.lineStyle(4.5, 0x1e3a8a, 0.6);
      points.forEach((point, index) => {
        const next = points[(index + 1) % points.length];
        g.lineBetween(point[0], point[1], next[0], next[1]);
      });
      g.lineStyle(1.6, 0x93c5fd, 1);
      points.forEach((point, index) => {
        const next = points[(index + 1) % points.length];
        g.lineBetween(point[0], point[1], next[0], next[1]);
        g.lineStyle(1, 0x60a5fa, 0.85);
        g.lineBetween(x, y, point[0], point[1]);
        g.fillStyle(0xe4f0ff, 1);
        g.fillCircle(point[0], point[1], advanced ? 3.2 : 2.5);
      });
      g.fillStyle(0xffffff, 1);
      g.fillCircle(x, y, 4);
      for (let i = 0; i < points.length; i += 2) {
        const point = points[i];
        const spark = this.add.circle(point[0], point[1], 2.5, 0xe4f0ff, 1).setDepth(25);
        this.tweens.add({ targets: spark, x: x + (point[0] - x) * 1.45, y: y + (point[1] - y) * 1.45, alpha: 0, duration: 340, onComplete: () => spark.destroy() });
      }
      if (enemy?.isAlive) enemy.jongnamMarkCount = Math.max(1, enemy.jongnamMarkCount || 0);
    }

    this.tweens.add({ targets: g, alpha: 0, scaleX: 1.42, scaleY: 1.42, duration: 390, onComplete: () => g.destroy() });
  }

  // 종남 표식 2중첩 보너스 타격을 푸른 별자리 섬광으로 구분
  triggerJongnamMarkEffect(enemy, burst) {
    if (!enemy?.active) return;
    const g = this.add.graphics().setDepth(19);
    const radius = burst ? 22 : 15;
    g.lineStyle(burst ? 2.4 : 1.5, burst ? 0xe4f0ff : 0x60a5fa, 0.95);
    g.strokeCircle(enemy.x, enemy.y, radius);
    if (burst) {
      for (let i = 0; i < 8; i++) {
        const angle = (i * Math.PI) / 4;
        g.lineBetween(
          enemy.x + Math.cos(angle) * 6,
          enemy.y + Math.sin(angle) * 6,
          enemy.x + Math.cos(angle) * 30,
          enemy.y + Math.sin(angle) * 30
        );
      }
    } else {
      g.fillStyle(0xe4f0ff, 1);
      g.fillCircle(enemy.x, enemy.y, 2.4);
    }
    this.tweens.add({ targets: g, alpha: 0, scaleX: 1.35, scaleY: 1.35, duration: 240, onComplete: () => g.destroy() });
    this.showFloatNotice(enemy.x, enemy.y - 24, burst ? '별자리 폭발 +1타' : '별빛 표식 1/2', '#60a5fa', 560);
  }

  // 적 실제 처치 시 경험치 지급 (초과 경험치 이월, 선택 창은 적 턴 종료 후 일괄 호출)
  gainExp(amount) {
    if (amount <= 0 || this.isGameOver || this.runLevel < 1) return;

    this.runExp += amount;

    // 한 번의 다중 처치로 여러 레벨을 넘으면 초과 XP를 이월하고 대기열에 누적
    let gainedLevels = 0;
    while (true) {
      const targetLevel = this.runLevel + this.pendingLevelUps;
      const req = this.getRequiredExpForLevel(targetLevel);
      if (this.runExp >= req) {
        this.runExp -= req;
        this.pendingLevelUps += 1;
        gainedLevels += 1;
      } else {
        break;
      }
    }

    this.updateExpHUD();

    if (gainedLevels > 0) {
      this.showFloatNotice(
        this.player.x,
        this.player.y - 44,
        `경지 돌파 예약 (+${gainedLevels})`,
        '#ffd700',
        900
      );
    }
  }

  // 턴 경계에서 대기 중인 레벨업 선택 창을 순서대로 표시 (모두 끝나면 입력 오픈)
  openNextLevelUpChoice() {
    if (this.isGameOver) return;

    if (this.pendingLevelUps <= 0) {
      this.turnState = 'PLAYER_INPUT';
      this.trySpawnTurnItem();
      return;
    }

    this.turnState = 'LEVEL_UP';
    this.isDragging = false;
    this.aimGraphics.clear();
    this.player.setVelocity(0, 0);

    const candidates = this.getLevelUpCandidates();
    this.showLevelUpModal(candidates);
  }

  // 선택 문파의 기술 카드 3개 추출 (중복 없음, 최대 단계 제외, 부족 시 대체 보상 보충)
  getLevelUpCandidates() {
    const sect = SECT_DATA[this.selectedSect] || SECT_DATA.hwasan;
    const allPool = [...(sect.starterSkills || []), ...(sect.extraSkills || [])];
    const candidates = [];

    allPool.forEach(baseSkill => {
      if ((baseSkill.unlockLevel || 1) > this.runLevel + 1) return;
      const learned = this.learnedSkills.find(s => s.id === baseSkill.id);
      const maxTier = baseSkill.maxTier || 3;

      if (!learned) {
        candidates.push({
          kind: 'learn',
          skill: { ...baseSkill, tier: 1, maxTier },
          title: `${baseSkill.name} [신규]`,
          badge: baseSkill.type === 'attack' ? '신규 공격식' : '신규 지원식',
          desc: baseSkill.desc
        });
      } else if (learned.tier < maxTier) {
        const nextTier = learned.tier + 1;
        const tierLabel = nextTier === 2 ? '강화' : '숙련';
        const bonusNote = learned.type === 'attack'
          ? `유효 타격 +1${nextTier === 3 ? ' · 위력 극대화' : ''}`
          : `다음 적 턴 방어 횟수 +1 (${nextTier}회)`;
        candidates.push({
          kind: 'upgrade',
          skill: learned,
          nextTier,
          title: `${learned.name} [${tierLabel} ${nextTier}성]`,
          badge: `기술 강화 (Lv.${learned.tier} → Lv.${nextTier})`,
          desc: `${learned.desc}\n▶ ${bonusNote}`
        });
      }
    });

    // 무작위 셔플 후 중복 없이 최대 3개 선택
    Phaser.Utils.Array.Shuffle(candidates);
    const picked = candidates.slice(0, 3);

    // 후보가 3개 미만일 때 대체 보상(중복 없이)으로 보충
    const fallbackPool = [
      {
        kind: 'fallback_heal',
        title: '내공 조식 [대체 보상]',
        badge: '기운 회복',
        desc: '소모된 체력 1칸을 즉시 회복합니다. (만충 시 +300점)'
      },
      {
        kind: 'fallback_score',
        title: '검의 명성 [대체 보상]',
        badge: '명예 점수',
        desc: '수련의 결실로 즉시 500점을 획득합니다.'
      },
      {
        kind: 'fallback_shield',
        title: '호신 강기 [대체 보상]',
        badge: '1회 방어막',
        desc: '다음 적 턴의 첫 피격을 1회 방어하는 강기를 두릅니다.'
      }
    ];

    for (const fb of fallbackPool) {
      if (picked.length >= 3) break;
      if (!picked.some(c => c.kind === fb.kind)) {
        picked.push(fb);
      }
    }

    return picked;
  }

  // 일반 레벨업 3지선다 모달 UI 표시
  showLevelUpModal(candidates) {
    if (this.levelUpContainer) {
      this.levelUpContainer.destroy();
      this.levelUpContainer = null;
    }

    const sect = SECT_DATA[this.selectedSect] || SECT_DATA.hwasan;
    const cx = ARENA.x + ARENA.width / 2;
    const targetDisplayLevel = this.runLevel + 1;

    this.levelUpContainer = this.add.container(0, 0);
    this.levelUpContainer.setDepth(59);

    // 1) 반투명 배경 (뒤쪽 입력 차단)
    const overlay = this.add.graphics();
    overlay.fillStyle(0x090706, 0.84);
    overlay.fillRect(0, 0, 480, 800);
    overlay.setInteractive(new Phaser.Geom.Rectangle(0, 0, 480, 800), Phaser.Geom.Rectangle.Contains);
    this.levelUpContainer.add(overlay);

    // 2) 상단 헤더
    const queueSuffix = this.pendingLevelUps > 1 ? ` (대기 ${this.pendingLevelUps}회)` : '';
    const headerSub = this.add.text(cx, 88, `―  ${sect.name} · 제 ${targetDisplayLevel} 경지 돌파${queueSuffix}  ―`, {
      fontSize: '14px',
      fontStyle: 'bold',
      fontFamily: "'Song Myung', 'Noto Serif KR', serif",
      fill: '#ffd700',
      stroke: '#0c0a08',
      strokeThickness: 3
    }).setOrigin(0.5, 0.5);

    const headerTitle = this.add.text(cx, 122, '익힐 무공을 선택하십시오', {
      fontSize: '27px',
      fontStyle: 'bold',
      fontFamily: "'Song Myung', 'Noto Serif KR', serif",
      fill: sect.lightHex,
      stroke: '#0c0a08',
      strokeThickness: 5
    }).setOrigin(0.5, 0.5);

    this.levelUpContainer.add([headerSub, headerTitle]);

    // 3) 카드 3개 세로 배치 (396 x 154, 간격 16px)
    const cardW = 396;
    const cardH = 150;
    const startY = 248;
    const gapY = 168;

    candidates.forEach((choice, idx) => {
      const cardY = startY + idx * gapY;
      const leftX = cx - cardW / 2;
      const topY = cardY - cardH / 2;

      const cardGroup = this.add.container(0, 0);
      const cardBg = this.add.graphics();

      const drawCard = (isHover = false) => {
        cardBg.clear();
        cardBg.fillStyle(sect.bgColor, 0.96);
        cardBg.fillRect(leftX, topY, cardW, cardH);

        const bCol = isHover ? 0xfef3c7 : sect.accentColor;
        cardBg.lineStyle(isHover ? 3 : 2, bCol, 0.95);
        cardBg.strokeRect(leftX, topY, cardW, cardH);

        cardBg.lineStyle(1, sect.primaryColor, 0.85);
        cardBg.strokeRect(leftX + 4, topY + 4, cardW - 8, cardH - 8);
      };
      drawCard(false);
      cardGroup.add(cardBg);

      const badgeColor = choice.kind === 'learn' ? '#ffd700' :
                         choice.kind === 'upgrade' ? sect.accentHex : '#a7f3d0';
      const badgeText = this.add.text(leftX + 20, topY + 18, choice.badge, {
        fontSize: '12px',
        fontStyle: 'bold',
        fontFamily: "'Noto Serif KR', serif",
        fill: badgeColor,
        stroke: '#0c0a08',
        strokeThickness: 3
      }).setOrigin(0, 0);

      const titleText = this.add.text(leftX + 20, topY + 40, choice.title, {
        fontSize: '20px',
        fontStyle: 'bold',
        fontFamily: "'Song Myung', 'Noto Serif KR', serif",
        fill: '#ffffff',
        stroke: '#0c0a08',
        strokeThickness: 4
      }).setOrigin(0, 0);

      const descText = this.add.text(leftX + 20, topY + 74, choice.desc, {
        fontSize: '13px',
        fontFamily: "'Noto Serif KR', serif",
        fill: '#e2e8f0',
        lineSpacing: 5,
        wordWrap: { width: cardW - 40 }
      }).setOrigin(0, 0);

      cardGroup.add([badgeText, titleText, descText]);

      const hitZone = this.add.zone(cx, cardY, cardW, cardH).setOrigin(0.5, 0.5).setInteractive({ useHandCursor: true });
      hitZone.on('pointerover', () => {
        drawCard(true);
        cardGroup.setScale(1.015);
      });
      hitZone.on('pointerout', () => {
        drawCard(false);
        cardGroup.setScale(1.0);
      });
      hitZone.on('pointerdown', () => {
        this.levelUpContainer.iterate(child => {
          if (child.disableInteractive) child.disableInteractive();
        });
        this.cameras.main.flash(110, 255, 255, 255);
        if (choice.skill?.id) {
          this.playSfx(`sfx_${choice.skill.id}`, 0.34, 1.08);
        } else {
          this.playSfx('sfx_button_jachul', 0.4, 1.08);
        }
        this.applyLevelUpChoice(choice);
      });

      this.levelUpContainer.add([cardGroup, hitZone]);
    });

    this.levelUpContainer.setAlpha(0);
    this.tweens.add({
      targets: this.levelUpContainer,
      alpha: 1,
      duration: 200,
      ease: 'Power2'
    });
  }

  // 선택한 레벨업 보상/기술을 즉시 적용하고 다음 대기 레벨업 또는 플레이어 턴으로 복귀
  applyLevelUpChoice(choice) {
    if (choice.kind === 'learn') {
      const newSkill = { ...choice.skill, tier: 1 };
      this.learnedSkills.push(newSkill);
      if (newSkill.type === 'attack') {
        this.attackSkillQueue.push(newSkill);
      }
      this.showFloatNotice(this.player.x, this.player.y - 38, `${newSkill.name} 습득!`, '#ffd700', 950);
    } else if (choice.kind === 'upgrade') {
      const targetSkill = this.learnedSkills.find(s => s.id === choice.skill.id);
      if (targetSkill) {
        targetSkill.tier = Math.min(targetSkill.maxTier || 3, targetSkill.tier + 1);
        this.showFloatNotice(
          this.player.x,
          this.player.y - 38,
          `${targetSkill.name} ${targetSkill.tier}성 강화!`,
          '#ffd700',
          950
        );
      }
    } else if (choice.kind === 'fallback_heal') {
      const healed = this.healPlayer(1, '내공 조식');
      if (!healed) {
        this.addScore(300);
        this.showFloatNotice(this.player.x, this.player.y - 38, '기운 만충 (+300점)', '#ffd700', 850);
      }
    } else if (choice.kind === 'fallback_score') {
      this.addScore(500);
      this.showFloatNotice(this.player.x, this.player.y - 38, '검의 명성 (+500점)', '#ffd700', 850);
    } else if (choice.kind === 'fallback_shield') {
      this.activateWindShield();
    }

    // 레벨 1 증가 및 대기 카운트 차감
    this.runLevel += 1;
    this.pendingLevelUps = Math.max(0, this.pendingLevelUps - 1);
    this.updateExpHUD();

    // 현재 선택 창 닫기
    if (this.levelUpContainer) {
      const closing = this.levelUpContainer;
      this.levelUpContainer = null;
      this.tweens.add({
        targets: closing,
        alpha: 0,
        duration: 160,
        ease: 'Power2',
        onComplete: () => closing.destroy()
      });
    }

    // 대기 중인 레벨업이 남아있으면 순서대로 다음 선택 창 표시, 모두 끝났으면 조작 오픈
    this.time.delayedCall(180, () => {
      if (this.isGameOver) return;
      if (this.pendingLevelUps > 0) {
        this.openNextLevelUpChoice();
      } else {
        this.turnState = 'PLAYER_INPUT';
        this.trySpawnTurnItem();
      }
    });
  }

  // 현재 선택 문파에 맞는 체력 문양 텍스처 키 반환 (선택 전에는 중립 원형 인장)
  getHpTextureKey(isActive) {
    const suffix = isActive ? 'active' : 'lost';
    if (this.selectedSect === 'hwasan') return `hp_plum_${suffix}`;
    if (this.selectedSect === 'mudang') return `hp_mudang_${suffix}`;
    if (this.selectedSect === 'jongnam') return `hp_jongnam_${suffix}`;
    return `hp_neutral_${suffix}`;
  }

  // 현재 체력 상태에 맞춰 상단 체력 배지 5개 텍스처 즉시 동기화
  refreshHpBlossomTextures() {
    if (!this.hpBlossoms) return;
    for (let i = 0; i < this.hpBlossoms.length; i++) {
      // 인덱스 0(맨 왼쪽)부터 소모되므로 active 조건은 i >= (maxHp - hp)
      const isActive = i >= (this.maxHp - this.hp);
      this.hpBlossoms[i].setTexture(this.getHpTextureKey(isActive));
    }
  }

  // 중립 및 문파별(화산 매화 / 무당 태극 / 종남 별자리) 체력 문양 텍스처 생성
  createPlumBlossomTextures() {
    const size = 32;
    const cx = 16;
    const cy = 16;

    // 1) 중립 기운 인장 (문파 선택 전 기본 체력 표식)
    [
      { key: 'hp_neutral_active', bg: 0x2e1a12, ring: 0xd4af37, core: 0xf2ebdd },
      { key: 'hp_neutral_lost', bg: 0x1e2026, ring: 0x4b5563, core: 0x374151 }
    ].forEach(cfg => {
      const g = this.make.graphics({ x: 0, y: 0, add: false });
      g.fillStyle(cfg.bg, 1);
      g.fillCircle(cx, cy, 12);
      g.lineStyle(2, cfg.ring, 1);
      g.strokeCircle(cx, cy, 12);
      g.lineStyle(1, cfg.core, 0.75);
      g.strokeCircle(cx, cy, 7.5);
      g.fillStyle(cfg.core, 1);
      g.fillCircle(cx, cy, 3.2);
      g.generateTexture(cfg.key, size, size);
      g.destroy();
    });

    // 2) 화산파: 오엽 매화 문양
    const configs = [
      {
        key: 'hp_plum_active',
        petalFill: 0xc91834,
        petalHi: 0xdf2b4c,
        trimColor: 0xd4af37,
        centerColor: 0xd4af37,
        coreDot: 0x8c6d1f
      },
      {
        key: 'hp_plum_lost',
        petalFill: 0x2b2e35,
        petalHi: 0x383c45,
        trimColor: 0x555e6d,
        centerColor: 0x3d4450,
        coreDot: 0x1a1c22
      }
    ];

    const petR = 6.8;
    const dist = 5.8;

    configs.forEach(cfg => {
      const g = this.make.graphics({ x: 0, y: 0, add: false });

      for (let i = 0; i < 5; i++) {
        const angle = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
        const px = cx + Math.cos(angle) * dist;
        const py = cy + Math.sin(angle) * dist;

        g.fillStyle(cfg.petalFill, 1);
        g.fillCircle(px, py, petR);
        g.fillStyle(cfg.petalHi, 0.7);
        g.fillCircle(px, py, petR * 0.65);
        g.lineStyle(1.5, cfg.trimColor, 1);
        g.strokeCircle(px, py, petR);
      }

      g.fillStyle(cfg.centerColor, 1);
      g.fillCircle(cx, cy, 4.0);
      for (let i = 0; i < 5; i++) {
        const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5 + 0.3;
        const sx = cx + Math.cos(a) * 3.4;
        const sy = cy + Math.sin(a) * 3.4;
        g.fillStyle(cfg.centerColor, 1);
        g.fillCircle(sx, sy, 1.6);
      }
      g.lineStyle(1, cfg.trimColor, 0.9);
      g.strokeCircle(cx, cy, 4.0);
      g.fillStyle(cfg.coreDot, 1);
      g.fillCircle(cx, cy, 1.8);

      g.generateTexture(cfg.key, size, size);
      g.destroy();
    });

    // 3) 무당파: 흑백 태극 원반
    [
      { key: 'hp_mudang_active', white: 0xf2f1ec, black: 0x17191c, ring: 0x9298a1, lost: false },
      { key: 'hp_mudang_lost', white: 0x4b5563, black: 0x1f242c, ring: 0x374151, lost: true }
    ].forEach(cfg => {
      const g = this.make.graphics({ x: 0, y: 0, add: false });
      const r = 12;
      g.fillStyle(cfg.white, 1);
      g.slice(cx, cy, r, -Math.PI / 2, Math.PI / 2, false);
      g.fillPath();
      g.fillStyle(cfg.black, 1);
      g.slice(cx, cy, r, Math.PI / 2, (Math.PI * 3) / 2, false);
      g.fillPath();

      g.fillStyle(cfg.white, 1);
      g.fillCircle(cx, cy - r / 2, r / 2);
      g.fillStyle(cfg.black, 1);
      g.fillCircle(cx, cy + r / 2, r / 2);

      g.fillStyle(cfg.black, 1);
      g.fillCircle(cx, cy - r / 2, 2.1);
      g.fillStyle(cfg.white, 1);
      g.fillCircle(cx, cy + r / 2, 2.1);

      g.lineStyle(cfg.lost ? 1.2 : 1.8, cfg.ring, cfg.lost ? 0.65 : 1);
      g.strokeCircle(cx, cy, r);
      g.generateTexture(cfg.key, size, size);
      g.destroy();
    });

    // 4) 종남파: 푸른 별빛 & 별자리 연결선
    [
      { key: 'hp_jongnam_active', bg: 0x080f22, star: 0x60a5fa, core: 0xe4f0ff, line: 0x3478d4, lost: false },
      { key: 'hp_jongnam_lost', bg: 0x161922, star: 0x374151, core: 0x4b5563, line: 0x2d3340, lost: true }
    ].forEach(cfg => {
      const g = this.make.graphics({ x: 0, y: 0, add: false });
      g.fillStyle(cfg.bg, 1);
      g.fillCircle(cx, cy, 12);
      g.lineStyle(1.4, cfg.line, cfg.lost ? 0.45 : 0.9);
      g.strokeCircle(cx, cy, 12);

      // 별자리 3점 연결선
      const pts = [[cx - 6, cy + 4], [cx, cy - 6], [cx + 6, cy + 3]];
      if (!cfg.lost) {
        g.lineStyle(1.4, cfg.star, 0.9);
        g.lineBetween(pts[0][0], pts[0][1], pts[1][0], pts[1][1]);
        g.lineBetween(pts[1][0], pts[1][1], pts[2][0], pts[2][1]);
      } else {
        g.lineStyle(1, cfg.line, 0.5);
        g.lineBetween(pts[0][0], pts[0][1], cx - 2, cy - 2);
      }

      pts.forEach(([sx, sy], idx) => {
        g.fillStyle(idx === 1 ? cfg.core : cfg.star, 1);
        g.fillCircle(sx, sy, idx === 1 ? 3.2 : 2.1);
      });

      g.generateTexture(cfg.key, size, size);
      g.destroy();
    });
  }

  // 바닥 드롭 아이템 3종 텍스처 생성 (직경 32px 원형: 캐릭터/적보다 약간 작은 크기)
  createItemTextures() {
    const size = 32;
    const cx = 16;
    const cy = 16;

    // 1. 체력 1 리필 아이템 (문파 공통의 중립 내공 구슬)
    {
      const g = this.make.graphics({ x: 0, y: 0, add: false });
      g.fillStyle(0xd4af37, 1);
      g.fillCircle(cx, cy, 14.5);
      g.fillStyle(0x162a2b, 1);
      g.fillCircle(cx, cy, 12.8);
      g.lineStyle(1.5, 0xa7f3d0, 0.95);
      g.strokeCircle(cx, cy, 8.5);
      g.fillStyle(0xecfdf5, 1);
      g.fillCircle(cx, cy, 4.2);
      g.fillStyle(0x6ee7b7, 0.9);
      g.fillCircle(cx + 5, cy - 5, 2);

      g.generateTexture('item_heal', size, size);
      g.destroy();
    }

    // 2. 화면 적 전체 처치 아이템 (검 모양 아이콘 + 중립 검기)
    {
      const g = this.make.graphics({ x: 0, y: 0, add: false });
      // 외곽 금도금 림
      g.fillStyle(0xd4af37, 1);
      g.fillCircle(cx, cy, 14.5);
      // 내부 흑요석 바탕
      g.fillStyle(0x111827, 1);
      g.fillCircle(cx, cy, 12.8);

      // 대각선 환도 (좌하단 -> 우상단)
      // 칼자루
      g.lineStyle(2.8, 0x4a1d24, 1);
      g.lineBetween(7, 25, 10, 22);
      // 금빛 코등이
      g.fillStyle(0xd4af37, 1);
      g.fillCircle(11, 21, 2.4);
      // 은빛 칼날
      g.lineStyle(2.8, 0xe2e8f0, 1);
      g.lineBetween(12, 20, 24, 8);
      g.lineStyle(1.2, 0xffffff, 1);
      g.lineBetween(12, 20, 25, 7);

      // 검기 파편 2점
      g.fillStyle(0xe2e8f0, 0.95);
      g.fillCircle(20, 21, 1.8);
      g.fillCircle(10, 10, 1.4);

      g.generateTexture('item_nuke', size, size);
      g.destroy();
    }

    // 3. 이번 턴 1회 방어막 아이템 (감싸는 바람 이펙트 모양: 비취/에메랄드 회오리)
    {
      const g = this.make.graphics({ x: 0, y: 0, add: false });
      // 외곽 에메랄드 림
      g.fillStyle(0x34d399, 1);
      g.fillCircle(cx, cy, 14.5);
      // 내부 깊은 청록빛 바탕
      g.fillStyle(0x064e3b, 1);
      g.fillCircle(cx, cy, 12.8);

      // 감싸는 비취색 바람 호 3가닥
      for (let i = 0; i < 3; i++) {
        const startAng = (i * Math.PI * 2) / 3;
        const endAng = startAng + Math.PI * 0.46;
        g.lineStyle(2.4, 0x6ee7b7, 0.95);
        g.beginPath();
        g.arc(cx, cy, 7.8, startAng, endAng, false);
        g.strokePath();

        g.lineStyle(1.2, 0xa7f3d0, 1);
        g.beginPath();
        g.arc(cx, cy, 5.2, startAng + 0.2, endAng + 0.1, false);
        g.strokePath();
      }

      // 중심 바람 기운 핵
      g.fillStyle(0xecfdf5, 0.9);
      g.fillCircle(cx, cy, 1.8);

      g.generateTexture('item_shield', size, size);
      g.destroy();
    }
  }

  // 점수 갱신 헬퍼
  addScore(points) {
    this.score += points;
    this.scoreText.setText(this.score.toLocaleString());

    // 점수 획득 시 미세 팝 애니메이션
    this.tweens.add({
      targets: this.scoreText,
      scaleX: 1.15,
      scaleY: 1.15,
      duration: 120,
      yoyo: true,
      ease: 'Cubic.easeOut'
    });
  }

  // 연참 UI 갱신 헬퍼
  updateComboHUD() {
    if (this.turnComboCount > 0) {
      this.comboText.setText(`${this.turnComboCount} 연참`);

      // 연참 수에 따라 선택 문파의 강조색 격상
      let comboColors = ['#ff85a0', '#ff4d79', '#ff1144'];
      if (this.selectedSect === 'mudang') {
        comboColors = ['#9298a1', '#f2f1ec', '#b59b64'];
      } else if (this.selectedSect === 'jongnam') {
        comboColors = ['#60a5fa', '#3478d4', '#e4f0ff'];
      }
      const comboColor = this.turnComboCount >= 4 ? comboColors[2] :
                         this.turnComboCount >= 2 ? comboColors[1] : comboColors[0];
      this.comboText.setStyle({ fill: comboColor });

      this.tweens.add({
        targets: this.comboText,
        scaleX: 1.25,
        scaleY: 1.25,
        duration: 140,
        yoyo: true,
        ease: 'Back.easeOut'
      });
    } else {
      this.comboText.setText('');
    }
  }

  // 매화/벚꽃 꽃잎 동적 텍스처 생성
  createPetalTextures() {
    const petalColors = [
      { key: 'petal_pink', fill: 0xffa8c0, stroke: 0xff7096 },
      { key: 'petal_red', fill: 0xff3b6f, stroke: 0xd91448 },
      { key: 'petal_white', fill: 0xfff0f5, stroke: 0xffb6c1 }
    ];

    petalColors.forEach(cfg => {
      const g = this.make.graphics({ x: 0, y: 0, add: false });
      
      // 유려한 타원형 꽃잎 실루엣
      g.fillStyle(cfg.fill, 1);
      g.beginPath();
      g.moveTo(4.5, 1);
      g.lineTo(7.5, 4.5);
      g.lineTo(8, 8.5);
      g.lineTo(6, 12);
      g.lineTo(4.5, 13);
      g.lineTo(3, 12);
      g.lineTo(1, 8.5);
      g.lineTo(1.5, 4.5);
      g.closePath();
      g.fillPath();

      g.lineStyle(1, cfg.stroke, 0.9);
      g.strokePath();

      g.lineStyle(0.8, 0xffffff, 0.7);
      g.lineBetween(4.5, 3, 4.5, 9);

      g.generateTexture(cfg.key, 10, 14);
      g.destroy();
    });
  }

  // 시작 시 4군데(4분면 사각형 중앙)에 고정 스폰 (기본 3마리 + 강화 1마리)
  spawnInitialEnemies() {
    const qPositions = [
      { x: ARENA.x + ARENA.width * 0.25, y: ARENA.y + ARENA.height * 0.25, type: 'basic' },    // 좌상
      { x: ARENA.x + ARENA.width * 0.75, y: ARENA.y + ARENA.height * 0.25, type: 'enhanced' }, // 우상 (2타 강화 적)
      { x: ARENA.x + ARENA.width * 0.25, y: ARENA.y + ARENA.height * 0.75, type: 'basic', behavior: 'rusher' }, // 좌하 (돌진형)
      { x: ARENA.x + ARENA.width * 0.75, y: ARENA.y + ARENA.height * 0.75, type: 'basic' }     // 우하
    ];

    qPositions.forEach(pos => {
      this.createEnemy(pos.x, pos.y, { type: pos.type, behavior: pos.behavior });
    });
  }

  // 스폰 시 내구도/행동 유형 결정 (기본 65%, 강화 25%, 정예 중장갑 10%; 기본 중 15%는 돌진형)
  rollEnemyConfig() {
    const roll = Phaser.Math.Between(1, 100);
    if (roll <= 10) {
      return { type: 'elite', maxHp: 3, behavior: 'armored' };
    } else if (roll <= 35) {
      return { type: 'enhanced', maxHp: 2 };
    }
    if (roll > 85) {
      return { type: 'basic', maxHp: 1, behavior: 'rusher' };
    }
    return { type: 'basic', maxHp: 1 };
  }

  // 적 등급 및 남은 타격 횟수에 대응하는 텍스처 키 반환
  getEnemyTextureKey(enemyType, currentHp) {
    if (enemyType === 'elite') {
      const hp = Phaser.Math.Clamp(currentHp, 1, 3);
      return `enemy_elite_${hp}`;
    } else if (enemyType === 'enhanced') {
      const hp = Phaser.Math.Clamp(currentHp, 1, 2);
      return `enemy_enhanced_${hp}`;
    }
    return 'enemy_basic_1';
  }

  // 개별 적 생성 헬퍼 (등급별 필요 타격 횟수 및 피격 상태 관리)
  createEnemy(x, y, config = {}) {
    const enemyType = config.type || 'basic';
    const maxHp = config.maxHp || (enemyType === 'elite' ? 3 : enemyType === 'enhanced' ? 2 : 1);
    const textureKey = config.texture || this.getEnemyTextureKey(enemyType, maxHp);

    const enemy = this.enemies.create(x, y, textureKey);
    enemy.setCircle(20, 6, 6);
    enemy.setCollideWorldBounds(true);
    enemy.setBounce(0.65);
    enemy.body.useDamping = true;
    enemy.body.setDrag(0.80);
    enemy.isAlive = true;
    enemy.hasHitPlayerThisTurn = false; // 이번 턴 플레이어 타격 여부 플래그 (동일 턴 중복 피격 방지)
    enemy.hitImmunityUntil = 0; // 동일 공격 이벤트/접촉 중 중복 타격 방지 타임스탬프

    // 적 등급 및 남은 내구도 (HP 숫자/바 없이 갑옷 띠·균열로 표현)
    enemy.behavior = config.behavior || 'standard';
    enemy.enemyType = enemyType;
    enemy.maxHp = maxHp;
    enemy.currentHp = maxHp;

    // 적 환도 컨테이너 (우측 허리춤 패용)
    const swordContainer = this.add.container(x, y);
    const scabbard = this.add.sprite(0, 16, config.scabbardTexture || 'enemy_hwando_scabbard');
    scabbard.setOrigin(0.5, 0.5);
    swordContainer.add(scabbard);
    if (enemy.behavior === 'armored' || enemy.behavior === 'rusher') {
      const roleMark = this.add.graphics();
      if (enemy.behavior === 'armored') {
        roleMark.fillStyle(0x8d6426, 0.92);
        roleMark.lineStyle(1.5, 0xf3d07b, 1);
        roleMark.beginPath();
        roleMark.moveTo(-7, -33);
        roleMark.lineTo(7, -33);
        roleMark.lineTo(6, -25);
        roleMark.lineTo(0, -20);
        roleMark.lineTo(-6, -25);
        roleMark.closePath();
        roleMark.fillPath();
        roleMark.strokePath();
      } else {
        roleMark.lineStyle(2, 0xf87171, 0.98);
        for (let i = 0; i < 3; i++) {
          const y = -31 + i * 4;
          roleMark.lineBetween(-7, y, -2, y + 2);
          roleMark.lineBetween(-2, y + 2, 3, y);
          roleMark.lineBetween(3, y, 8, y + 2);
        }
      }
      swordContainer.add(roleMark);
    }
    swordContainer.setDepth(8);
    enemy.setDepth(7);

    // 플레이어를 바라보는 시선으로 초기화
    const toPlayer = Phaser.Math.Angle.Between(x, y, this.player.x, this.player.y);
    enemy.setRotation(toPlayer);
    swordContainer.setRotation(toPlayer);

    enemy.swordContainer = swordContainer;

    // 등장 스케일 애니메이션
    enemy.setScale(0);
    swordContainer.setScale(0);
    this.tweens.add({
      targets: [enemy, swordContainer],
      scaleX: 1,
      scaleY: 1,
      duration: 250,
      ease: 'Back.easeOut'
    });

    return enemy;
  }

  // 플레이어 캐릭터 본체 (삿갓 + 비취/청록 도포)
  createPlayerTexture() {
    const size = 52;
    const cx = size / 2;
    const cy = size / 2;
    const g = this.make.graphics({ x: 0, y: 0, add: false });

    g.fillStyle(0x0c0a08, 0.55);
    g.fillCircle(cx, cy + 2, 22);

    g.fillStyle(0x1a3c48, 1);
    g.fillCircle(cx, cy, 21);
    g.lineStyle(1.5, 0x112832, 0.8);
    g.strokeCircle(cx, cy, 21);

    const hatRadius = 18;
    g.fillStyle(0xc89d58, 1);
    g.fillCircle(cx, cy, hatRadius);
    g.lineStyle(2, 0x4a3212, 1);
    g.strokeCircle(cx, cy, hatRadius);

    g.lineStyle(1, 0x8c6630, 0.7);
    for (let i = 0; i < 8; i++) {
      const angle = (i * Math.PI) / 4;
      g.lineBetween(cx, cy, cx + Math.cos(angle) * hatRadius, cy + Math.sin(angle) * hatRadius);
    }

    g.fillStyle(0x5a3e18, 1);
    g.fillCircle(cx, cy, 4.5);
    g.fillStyle(0x2d1b08, 1);
    g.fillCircle(cx, cy, 2);

    g.fillStyle(0xb83b2e, 1);
    g.fillCircle(cx + 8, cy, 2.5);

    g.generateTexture('player', size, size);
    g.destroy();

    // 2) 화산파 캐릭터: 상아색 안옷 + 진홍 겉깃 + 먹색 외곽 + 오엽 매화 중심 문양
    {
      const hg = this.make.graphics({ x: 0, y: 0, add: false });
      hg.fillStyle(0x0c0a08, 0.55);
      hg.fillCircle(cx, cy + 2, 22);
      hg.fillStyle(0xc91834, 1);
      hg.fillCircle(cx, cy, 21);
      hg.lineStyle(1.8, 0x211218, 0.95);
      hg.strokeCircle(cx, cy, 21);

      const hatR = 17.5;
      hg.fillStyle(0xffe6ee, 1);
      hg.fillCircle(cx, cy, hatR);
      hg.lineStyle(2, 0x8f1d2c, 1);
      hg.strokeCircle(cx, cy, hatR);

      // 매화 꽃받침 5선
      hg.lineStyle(1.2, 0xff7096, 0.85);
      for (let i = 0; i < 5; i++) {
        const ang = (i * 2 * Math.PI) / 5;
        hg.lineBetween(cx, cy, cx + Math.cos(ang) * hatR, cy + Math.sin(ang) * hatR);
      }
      // 중심 작은 5엽 매화 문장
      for (let i = 0; i < 5; i++) {
        const ang = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
        hg.fillStyle(0xc91834, 1);
        hg.fillCircle(cx + Math.cos(ang) * 3.8, cy + Math.sin(ang) * 3.8, 3.1);
      }
      hg.fillStyle(0xffd700, 1);
      hg.fillCircle(cx, cy, 2.2);

      // 정면 진홍 갓끈 표식
      hg.fillStyle(0xc91834, 1);
      hg.fillCircle(cx + 9, cy, 2.8);

      hg.generateTexture('player_hwasan', size, size);
      hg.destroy();
    }

    // 3) 무당파 캐릭터: 화산파와 같은 균형의 원형 도포, 흑백 태극 문장
    {
      const mg = this.make.graphics({ x: 0, y: 0, add: false });
      mg.fillStyle(0x0c0a08, 0.55);
      mg.fillCircle(cx, cy + 2, 22);

      // 화산파와 동일한 외곽 원·안쪽 원 비율로 세 문파 형태를 통일
      mg.fillStyle(0x17191c, 1);
      mg.fillCircle(cx, cy, 21);
      mg.lineStyle(1.8, 0xf2f1ec, 1);
      mg.strokeCircle(cx, cy, 21);
      mg.fillStyle(0xf2f1ec, 1);
      mg.fillCircle(cx, cy, 17.5);
      mg.lineStyle(1.8, 0x454a52, 1);
      mg.strokeCircle(cx, cy, 17.5);

      // 태극을 큼직한 흑백 반원과 서로 마주 보는 두 점으로 단순화
      mg.fillStyle(0x17191c, 1);
      mg.beginPath();
      mg.moveTo(cx, cy - 10);
      mg.arc(cx, cy, 10, -Math.PI / 2, Math.PI / 2, false);
      mg.lineTo(cx, cy - 10);
      mg.closePath();
      mg.fillPath();
      mg.fillStyle(0x17191c, 1);
      mg.fillCircle(cx - 2.5, cy - 5, 5);
      mg.fillStyle(0xf2f1ec, 1);
      mg.fillCircle(cx + 2.5, cy + 5, 5);
      mg.fillStyle(0xf2f1ec, 1);
      mg.fillCircle(cx - 2.5, cy - 5, 1.7);
      mg.fillStyle(0x17191c, 1);
      mg.fillCircle(cx + 2.5, cy + 5, 1.7);

      // 얇은 금색 가장자리만 둘러 화산파의 진홍·분홍 강조와 구별
      mg.lineStyle(1.1, 0xb59b64, 0.9);
      mg.strokeCircle(cx, cy, 15.2);

      mg.generateTexture('player_mudang', size, size);
      mg.destroy();
    }

    // 4) 종남파 캐릭터: 화산파와 같은 원형 도포 구성에 청색 별자리 문장
    {
      const jg = this.make.graphics({ x: 0, y: 0, add: false });
      jg.fillStyle(0x0c0a08, 0.55);
      jg.fillCircle(cx, cy + 2, 22);

      // 진한 청색 외곽과 밝은 청색 안쪽 원으로 무당·화산과 동일한 비율 유지
      jg.fillStyle(0x123b91, 1);
      jg.fillCircle(cx, cy, 21);
      jg.lineStyle(1.8, 0xeaf7ff, 1);
      jg.strokeCircle(cx, cy, 21);
      jg.fillStyle(0x4aa8ff, 1);
      jg.fillCircle(cx, cy, 17.5);
      jg.lineStyle(1.8, 0x123b91, 1);
      jg.strokeCircle(cx, cy, 17.5);

      // 대칭으로 뻗는 별빛 방위선과 여덟 개 별점
      jg.lineStyle(1.25, 0xc8edff, 0.95);
      for (let i = 0; i < 8; i++) {
        const angle = (i * Math.PI) / 4;
        jg.lineBetween(
          cx + Math.cos(angle) * 6.5,
          cy + Math.sin(angle) * 6.5,
          cx + Math.cos(angle) * 14.5,
          cy + Math.sin(angle) * 14.5
        );
        jg.fillStyle(0xffffff, 1);
        jg.fillCircle(cx + Math.cos(angle) * 14.5, cy + Math.sin(angle) * 14.5, 1.6);
      }

      // 중앙 은하성은 밝은 십자와 푸른 핵으로 단순하게 강조
      jg.fillStyle(0xeaf7ff, 1);
      jg.fillCircle(cx, cy, 5.5);
      jg.lineStyle(2.2, 0xffffff, 1);
      jg.lineBetween(cx - 5, cy, cx + 5, cy);
      jg.lineBetween(cx, cy - 5, cx, cy + 5);
      jg.lineStyle(1, 0x123b91, 1);
      jg.lineBetween(cx - 3.5, cy - 3.5, cx + 3.5, cy + 3.5);
      jg.lineBetween(cx + 3.5, cy - 3.5, cx - 3.5, cy + 3.5);
      jg.fillStyle(0x1674e8, 1);
      jg.fillCircle(cx, cy, 1.8);

      jg.generateTexture('player_jongnam', size, size);
      jg.destroy();
    }
  }

  // 플레이어 비취 환도 텍스처
  createHwandoTextures() {
    const getCurveY = (x, totalLen, baseY, maxSag) => {
      const t = x / totalLen;
      return baseY + maxSag * Math.sin(Math.PI * t);
    };

    const scabbardW = 68;
    const scabbardH = 26;
    const baseY = 8;
    const sag = 5.5;
    const sg = this.make.graphics({ x: 0, y: 0, add: false });

    sg.lineStyle(5, 0x0c0a08, 0.35);
    sg.beginPath();
    for (let x = 3; x <= 64; x += 3) {
      const cy = getCurveY(x, scabbardW, baseY + 3, sag);
      if (x === 3) sg.moveTo(x, cy);
      else sg.lineTo(x, cy);
    }
    sg.strokePath();

    const topPoints = [];
    const bottomPoints = [];
    for (let x = 3; x <= 48; x += 2) {
      const cy = getCurveY(x, scabbardW, baseY, sag);
      topPoints.push({ x, y: cy - 2.5 });
      bottomPoints.push({ x, y: cy + 2.5 });
    }

    sg.fillStyle(0x327a69, 1);
    sg.beginPath();
    sg.moveTo(topPoints[0].x, topPoints[0].y);
    for (let i = 1; i < topPoints.length; i++) sg.lineTo(topPoints[i].x, topPoints[i].y);
    for (let i = bottomPoints.length - 1; i >= 0; i--) sg.lineTo(bottomPoints[i].x, bottomPoints[i].y);
    sg.closePath();
    sg.fillPath();

    sg.lineStyle(1, 0x1d4d41, 0.85);
    sg.strokePath();

    sg.fillStyle(0x59b5a0, 0.9);
    for (let x = 10; x <= 42; x += 5) {
      const cy = getCurveY(x, scabbardW, baseY, sag);
      sg.fillCircle(x, cy - 0.7, 0.9);
      sg.fillCircle(x + 2.5, cy + 1.2, 0.9);
    }

    sg.fillStyle(0xd4af37, 1);
    for (let x = 3; x <= 9; x += 2) {
      const cy = getCurveY(x, scabbardW, baseY, sag);
      sg.fillRect(x, cy - 2.5, 2, 5);
    }
    sg.lineStyle(1, 0x8a6f20, 1);
    const endY = getCurveY(3, scabbardW, baseY, sag);
    sg.strokeRect(3, endY - 2.5, 6, 5);

    sg.fillStyle(0xd4af37, 1);
    const lipY = getCurveY(47, scabbardW, baseY, sag);
    sg.fillRect(46, lipY - 3.5, 3, 7);

    const ringY = getCurveY(25, scabbardW, baseY, sag);
    sg.fillStyle(0xd4af37, 1);
    sg.fillRect(24, ringY - 3.5, 4, 7);
    sg.fillStyle(0x8a6f20, 1);
    sg.fillCircle(26, ringY + 3.5, 1.8);

    sg.lineStyle(1.5, 0xb83b2e, 1);
    sg.lineBetween(25, ringY + 4, 23, ringY + 12);
    sg.lineBetween(27, ringY + 4, 29, ringY + 13);
    sg.fillStyle(0xb83b2e, 1);
    sg.fillCircle(23, ringY + 12, 1.8);
    sg.fillCircle(29, ringY + 13, 1.8);

    const guardY = getCurveY(49, scabbardW, baseY, sag);
    sg.fillStyle(0xd4af37, 1);
    sg.fillCircle(49, guardY, 4.5);
    sg.lineStyle(1, 0x8a6f20, 1);
    sg.strokeCircle(49, guardY, 4.5);

    for (let x = 50; x <= 61; x += 2) {
      const cy = getCurveY(x, scabbardW, baseY, sag);
      sg.fillStyle(0x276153, 1);
      sg.fillRect(x, cy - 2, 2, 4);
    }

    const hiltY = getCurveY(62, scabbardW, baseY, sag);
    sg.fillStyle(0xd4af37, 1);
    sg.fillRect(62, hiltY - 2.5, 3, 5);

    sg.generateTexture('hwando_scabbard', scabbardW, scabbardH);
    sg.destroy();

    // 2) 칼날 (78 x 26)
    const bladeW = 78;
    const bladeH = 26;
    const bg = this.make.graphics({ x: 0, y: 0, add: false });
    const bladeBaseY = 12;
    const bladeSag = 5.5;

    const hiltEndY = getCurveY(0, bladeW, bladeBaseY, bladeSag);
    bg.fillStyle(0xd4af37, 1);
    bg.fillRect(0, hiltEndY - 2.5, 3, 5);

    for (let x = 3; x <= 15; x += 2) {
      const cy = getCurveY(x, bladeW, bladeBaseY, bladeSag);
      bg.fillStyle(0x276153, 1);
      bg.fillRect(x, cy - 2, 2, 4);
    }

    const bGuardY = getCurveY(16, bladeW, bladeBaseY, bladeSag);
    bg.fillStyle(0xd4af37, 1);
    bg.fillCircle(16, bGuardY, 4.5);
    bg.lineStyle(1, 0x8a6f20, 1);
    bg.strokeCircle(16, bGuardY, 4.5);

    const bTopPoints = [];
    const bBottomPoints = [];
    for (let x = 16; x <= 75; x += 2) {
      const cy = getCurveY(x, bladeW, bladeBaseY, bladeSag);
      const halfThick = x > 65 ? 1.8 * (1 - (x - 65) / 10) + 0.3 : 1.8;
      bTopPoints.push({ x, y: cy - halfThick });
      bBottomPoints.push({ x, y: cy + halfThick });
    }

    bg.fillStyle(0xf0f5fa, 1);
    bg.beginPath();
    bg.moveTo(bTopPoints[0].x, bTopPoints[0].y);
    for (let i = 1; i < bTopPoints.length; i++) bg.lineTo(bTopPoints[i].x, bTopPoints[i].y);
    for (let i = bBottomPoints.length - 1; i >= 0; i--) bg.lineTo(bBottomPoints[i].x, bBottomPoints[i].y);
    bg.closePath();
    bg.fillPath();

    bg.lineStyle(1, 0xffffff, 1);
    bg.beginPath();
    for (let i = 0; i < bTopPoints.length; i++) {
      if (i === 0) bg.moveTo(bTopPoints[i].x, bTopPoints[i].y);
      else bg.lineTo(bTopPoints[i].x, bTopPoints[i].y);
    }
    bg.strokePath();

    bg.lineStyle(1, 0x8898a8, 0.85);
    bg.beginPath();
    for (let x = 18; x <= 62; x += 3) {
      const cy = getCurveY(x, bladeW, bladeBaseY, bladeSag);
      if (x === 18) bg.moveTo(x, cy);
      else bg.lineTo(x, cy);
    }
    bg.strokePath();

    bg.generateTexture('hwando_blade', bladeW, bladeH);
    bg.destroy();
  }

  // 문파별 옻칠 색과 장식이 다른 허리 패용 환도 칼집 텍스처
  createSectScabbardTextures() {
    const palettes = {
      hwasan: { body: 0x9f1830, outline: 0x4f1020, inlay: 0xff9bb9, fitting: 0xd4af37, wrap: 0xc91834 },
      mudang: { body: 0x25282d, outline: 0x101113, inlay: 0xf2f1ec, fitting: 0xd4af37, wrap: 0x9298a1 },
      jongnam: { body: 0x164b9e, outline: 0x08275f, inlay: 0x7dd3fc, fitting: 0xeaf7ff, wrap: 0x38bdf8 }
    };
    const width = 68;
    const height = 26;
    const baseY = 8;
    const sag = 5.5;
    const curveY = x => baseY + sag * Math.sin(Math.PI * (x / width));

    Object.entries(palettes).forEach(([sectId, colors]) => {
      const g = this.make.graphics({ x: 0, y: 0, add: false });
      const top = [];
      const bottom = [];

      g.lineStyle(5, 0x0c0a08, 0.4);
      g.beginPath();
      for (let x = 3; x <= 64; x += 3) {
        const y = curveY(x) + 3;
        if (x === 3) g.moveTo(x, y);
        else g.lineTo(x, y);
      }
      g.strokePath();

      for (let x = 3; x <= 48; x += 2) {
        const y = curveY(x);
        top.push({ x, y: y - 2.5 });
        bottom.push({ x, y: y + 2.5 });
      }
      g.fillStyle(colors.body, 1);
      g.beginPath();
      g.moveTo(top[0].x, top[0].y);
      top.slice(1).forEach(point => g.lineTo(point.x, point.y));
      bottom.slice().reverse().forEach(point => g.lineTo(point.x, point.y));
      g.closePath();
      g.fillPath();
      g.lineStyle(1, colors.outline, 1);
      g.beginPath();
      top.forEach((point, index) => index === 0 ? g.moveTo(point.x, point.y) : g.lineTo(point.x, point.y));
      bottom.slice().reverse().forEach(point => g.lineTo(point.x, point.y));
      g.closePath();
      g.strokePath();

      // 칼집을 따라가는 문파색 장식 띠와 금속 마감 고리
      g.lineStyle(1.2, colors.inlay, 0.95);
      g.beginPath();
      for (let x = 10; x <= 42; x += 2) {
        const y = curveY(x) - 0.2;
        if (x === 10) g.moveTo(x, y);
        else g.lineTo(x, y);
      }
      g.strokePath();
      [5, 7, 24, 27, 46, 48].forEach(x => {
        const y = curveY(x);
        g.lineStyle(1.6, colors.fitting, 1);
        g.lineBetween(x, y - 3, x, y + 3);
      });

      // 중앙 장식은 작고 단순하게 두어 칼집의 문파색이 먼저 보이게 한다.
      const emblemX = 35;
      const emblemY = curveY(emblemX);
      if (sectId === 'hwasan') {
        g.fillStyle(colors.inlay, 1);
        for (let i = 0; i < 5; i++) {
          const angle = -Math.PI / 2 + (i * Math.PI * 2) / 5;
          g.fillCircle(emblemX + Math.cos(angle) * 1.5, emblemY + Math.sin(angle) * 1.5, 0.9);
        }
      } else if (sectId === 'mudang') {
        g.fillStyle(colors.inlay, 1);
        g.fillCircle(emblemX, emblemY, 2.1);
        g.fillStyle(colors.outline, 1);
        g.fillCircle(emblemX + 0.6, emblemY - 0.3, 1.5);
        g.fillStyle(colors.fitting, 1);
        g.fillCircle(emblemX, emblemY, 0.6);
      } else {
        [[31, -1.2], [35, 0.4], [39, 1.1]].forEach(([x, dy], index) => {
          g.fillStyle(index === 1 ? 0xffffff : colors.inlay, 1);
          g.fillCircle(x, curveY(x) + dy, index === 1 ? 1.2 : 0.9);
        });
      }

      // 손잡이와 고리는 칼집마다 별도 배색해 옆에 맨 상태에서도 차이를 보인다.
      g.fillStyle(colors.fitting, 1);
      g.fillCircle(49, curveY(49), 4.2);
      g.lineStyle(1, colors.outline, 1);
      g.strokeCircle(49, curveY(49), 4.2);
      g.fillStyle(colors.body, 1);
      g.fillCircle(49, curveY(49), 2.5);
      for (let x = 52; x <= 61; x += 3) {
        const y = curveY(x);
        g.lineStyle(1.4, colors.wrap, 1);
        g.lineBetween(x, y - 2.2, x + 1.5, y + 2.2);
      }
      const endY = curveY(62);
      g.fillStyle(colors.fitting, 1);
      g.fillRoundedRect(61, endY - 2.7, 5, 5.4, 1.5);
      g.generateTexture(`hwando_scabbard_${sectId}`, width, height);
      g.destroy();
    });
  }

  // 문파별 금속색과 손잡이 장식이 다른 환도 칼날 텍스처
  createSectBladeTextures() {
    const palettes = {
      hwasan: { grip: 0x8f1d2c, wrap: 0xff7096, guard: 0xd4af37, blade: 0xc91834, edge: 0xff7096, core: 0xfff1f5, ridge: 0x8f1d2c, outline: 0x681426, thickness: 1.8 },
      mudang: { grip: 0x17191c, wrap: 0xd4af37, guard: 0xd4af37, blade: 0xf8fafc, edge: 0xffffff, core: 0x25282d, ridge: 0xb59b64, outline: 0x17191c, thickness: 3.5, coreWidth: 2.1 },
      jongnam: { grip: 0x123b91, wrap: 0x7dd3fc, guard: 0xf0f9ff, blade: 0xf8fdff, edge: 0xffffff, core: 0x38bdf8, ridge: 0x1d4ed8, outline: 0x1d4ed8, thickness: 4, coreWidth: 2.2 }
    };
    const width = 78;
    const height = 26;
    const baseY = 12;
    const curveY = x => baseY + 5.5 * Math.sin(Math.PI * (x / width));

    Object.entries(palettes).forEach(([sectId, colors]) => {
      const g = this.make.graphics({ x: 0, y: 0, add: false });
      const hiltY = curveY(0);

      // 문파색 손잡이와 감개
      g.fillStyle(colors.grip, 1);
      g.fillRoundedRect(0, hiltY - 3, 16, 6, 2);
      for (let x = 3; x <= 13; x += 4) {
        g.lineStyle(1.2, colors.wrap, 0.95);
        g.lineBetween(x, hiltY - 2.5, x + 3, hiltY + 2.5);
      }

      // 칼코와 가드
      g.fillStyle(colors.guard, 1);
      g.fillCircle(16, curveY(16), 4.4);
      g.lineStyle(1, colors.core, 0.9);
      g.strokeCircle(16, curveY(16), 4.4);
      if (sectId === 'mudang') {
        // 무당 검은 금테 태극 가드와 먹색 가로 날개로 구분
        g.lineStyle(2.4, 0x17191c, 1);
        g.lineBetween(12, curveY(16), 20, curveY(16));
        g.lineStyle(1.1, 0xd4af37, 1);
        g.lineBetween(12, curveY(16), 20, curveY(16));
        g.fillStyle(0xf8fafc, 1);
        g.fillCircle(16, curveY(16), 1.6);
        g.fillStyle(0x17191c, 1);
        g.fillCircle(16, curveY(16), 0.8);
      } else if (sectId === 'jongnam') {
        // 종남 검은 별빛이 네 방향으로 뻗는 은청색 가드
        g.lineStyle(2.1, 0x1d4ed8, 1);
        g.lineBetween(16, curveY(16) - 5, 16, curveY(16) + 5);
        g.lineBetween(12, curveY(16) - 3, 20, curveY(16) + 3);
        g.lineStyle(1, 0xffffff, 1);
        g.lineBetween(16, curveY(16) - 4, 16, curveY(16) + 4);
      }

      // 휘어진 칼날 몸체
      const upper = [];
      const lower = [];
      for (let x = 16; x <= 75; x += 2) {
        const thickness = x > 65 ? colors.thickness * (1 - (x - 65) / 10) + 0.3 : colors.thickness;
        upper.push({ x, y: curveY(x) - thickness });
        lower.push({ x, y: curveY(x) + thickness });
      }
      g.fillStyle(colors.blade, 1);
      g.beginPath();
      g.moveTo(upper[0].x, upper[0].y);
      upper.slice(1).forEach(point => g.lineTo(point.x, point.y));
      lower.reverse().forEach(point => g.lineTo(point.x, point.y));
      g.closePath();
      g.fillPath();

      // 양쪽 날끝에 대비색을 넣어 작은 화면에서도 칼날 윤곽을 분리
      g.lineStyle(1.1, colors.outline, 1);
      g.beginPath();
      lower.slice().reverse().forEach((point, index) => index === 0 ? g.moveTo(point.x, point.y) : g.lineTo(point.x, point.y));
      g.strokePath();
      // 문파별 밝은 날과 중앙 검령
      g.lineStyle(1.4, colors.edge, 1);
      g.beginPath();
      upper.forEach((point, index) => index === 0 ? g.moveTo(point.x, point.y) : g.lineTo(point.x, point.y));
      g.strokePath();
      g.lineStyle(colors.coreWidth || 1.3, colors.core, 0.98);
      g.beginPath();
      for (let x = 20; x <= 62; x += 3) {
        if (x === 20) g.moveTo(x, curveY(x));
        else g.lineTo(x, curveY(x));
      }
      g.strokePath();
      g.lineStyle(0.8, colors.ridge, 0.85);
      g.lineBetween(20, curveY(20) + 1, 61, curveY(61) + 1);

      g.generateTexture(`hwando_blade_${sectId}`, width, height);
      g.destroy();
    });
  }

  // 적 등급별(기본 1타 은회색 / 강화 2타 황동색 / 정예 3타 먹보라색) 및 피격 단계별 텍스처 생성
  createEnemyTexture() {
    const size = 52;
    const cx = size / 2;
    const cy = size / 2;

    const specs = [
      // 기본 적 (1타): 은회색 단일 띠
      { key: 'enemy_basic_1', bandColor: 0x9ca3af, bandHi: 0xd1d5db, segments: 1, maxSeg: 1, crackLevel: 0 },
      { key: 'enemy', bandColor: 0x9ca3af, bandHi: 0xd1d5db, segments: 1, maxSeg: 1, crackLevel: 0 },
      // 강화 적 (2타): 황동색 2분할 띠 + 리벳
      { key: 'enemy_enhanced_2', bandColor: 0xb48a3e, bandHi: 0xe0b85c, segments: 2, maxSeg: 2, crackLevel: 0 },
      { key: 'enemy_enhanced_1', bandColor: 0xb48a3e, bandHi: 0xe0b85c, segments: 1, maxSeg: 2, crackLevel: 1 },
      // 정예 적 (3타): 먹보라색 3분할 띠 + 장식
      { key: 'enemy_elite_3', bandColor: 0x6b21a8, bandHi: 0xa855f7, segments: 3, maxSeg: 3, crackLevel: 0 },
      { key: 'enemy_elite_2', bandColor: 0x6b21a8, bandHi: 0xa855f7, segments: 2, maxSeg: 3, crackLevel: 1 },
      { key: 'enemy_elite_1', bandColor: 0x6b21a8, bandHi: 0xa855f7, segments: 1, maxSeg: 3, crackLevel: 2 }
    ];

    specs.forEach(spec => {
      const g = this.make.graphics({ x: 0, y: 0, add: false });

      // 바닥 그림자
      g.fillStyle(0x0c0a08, 0.6);
      g.fillCircle(cx, cy + 2, 22);

      // 흑철 갑옷 본체
      g.fillStyle(0x13171d, 1);
      g.fillCircle(cx, cy, 21);

      // 외곽 갑옷 띠 (등급별 색 + 분할 수 + 남은 내구도만큼 표시)
      const bandRadius = 20;
      if (spec.maxSeg === 1) {
        g.lineStyle(2.2, spec.bandColor, 0.95);
        g.strokeCircle(cx, cy, bandRadius);
        g.lineStyle(1, spec.bandHi, 0.8);
        g.strokeCircle(cx, cy, bandRadius + 0.5);
      } else {
        const stepAngle = (Math.PI * 2) / spec.maxSeg;
        const gap = 0.28;
        for (let s = 0; s < spec.maxSeg; s++) {
          const startA = -Math.PI / 2 + s * stepAngle + gap * 0.5;
          const endA = -Math.PI / 2 + (s + 1) * stepAngle - gap * 0.5;
          if (s < spec.segments) {
            // 온전한 띠 구간
            g.lineStyle(3.2, spec.bandColor, 1);
            g.beginPath();
            g.arc(cx, cy, bandRadius, startA, endA, false);
            g.strokePath();

            g.lineStyle(1.2, spec.bandHi, 0.95);
            g.beginPath();
            g.arc(cx, cy, bandRadius, startA, endA, false);
            g.strokePath();

            // 색각 차이 보완용 갑옷 띠 리벳 장식
            const midA = (startA + endA) / 2;
            g.fillStyle(spec.bandHi, 1);
            g.fillCircle(cx + Math.cos(midA) * bandRadius, cy + Math.sin(midA) * bandRadius, 1.8);
          } else {
            // 소실(파괴)된 띠 흔적 (어두운 끊김 점선)
            g.lineStyle(1.5, 0x2a2f3a, 0.55);
            g.beginPath();
            g.arc(cx, cy, bandRadius, startA, endA, false);
            g.strokePath();
          }
        }
      }

      // 흑칠 삿갓
      const hatRadius = 17.2;
      g.fillStyle(0x1a202c, 1);
      g.fillCircle(cx, cy, hatRadius);
      g.lineStyle(1.8, 0x0f131a, 1);
      g.strokeCircle(cx, cy, hatRadius);

      // 대살 라인 (등급별 색조 미세 반영)
      const spokeColor = spec.maxSeg === 1 ? 0x4b5563 : spec.bandColor;
      g.lineStyle(1, spokeColor, 0.85);
      for (let i = 0; i < 8; i++) {
        const angle = (i * Math.PI) / 4;
        g.lineBetween(cx, cy, cx + Math.cos(angle) * hatRadius, cy + Math.sin(angle) * hatRadius);
      }

      // 피격 단계별 갑옷/삿갓 균열선 (crackLevel 1, 2)
      if (spec.crackLevel >= 1) {
        g.lineStyle(1.6, 0x090b0f, 0.95);
        g.lineBetween(cx - 12, cy - 8, cx - 3, cy - 2);
        g.lineBetween(cx - 3, cy - 2, cx - 7, cy + 5);
        g.lineStyle(1, spec.bandHi, 0.75);
        g.lineBetween(cx - 11, cy - 7, cx - 3, cy - 1);
      }
      if (spec.crackLevel >= 2) {
        g.lineStyle(1.8, 0x090b0f, 0.98);
        g.lineBetween(cx + 11, cy - 9, cx + 4, cy + 1);
        g.lineBetween(cx + 4, cy + 1, cx + 9, cy + 10);
        g.lineBetween(cx - 6, cy + 12, cx + 2, cy + 4);
        g.lineStyle(1, spec.bandHi, 0.85);
        g.lineBetween(cx + 10, cy - 8, cx + 4, cy + 1);
      }

      // 삿갓 꼭지 및 정면 시선 표식
      g.fillStyle(0x10141a, 1);
      g.fillCircle(cx, cy, 4.4);
      g.fillStyle(spec.bandHi, 1);
      g.fillCircle(cx, cy, 2);

      // 정면 방향 표식 점
      g.fillStyle(spec.maxSeg === 1 ? 0xd1d5db : spec.bandHi, 1);
      g.fillCircle(cx + 8, cy, 2.6);

      g.generateTexture(spec.key, size, size);
      g.destroy();
    });
  }

  // 적의 흑청 환도 칼집 텍스처
  createEnemyHwandoTextures() {
    const getCurveY = (x, totalLen, baseY, maxSag) => {
      const t = x / totalLen;
      return baseY + maxSag * Math.sin(Math.PI * t);
    };

    const scabbardW = 68;
    const scabbardH = 26;
    const baseY = 8;
    const sag = 5.5;
    const sg = this.make.graphics({ x: 0, y: 0, add: false });

    sg.lineStyle(5, 0x0c0a08, 0.35);
    sg.beginPath();
    for (let x = 3; x <= 64; x += 3) {
      const cy = getCurveY(x, scabbardW, baseY + 3, sag);
      if (x === 3) sg.moveTo(x, cy);
      else sg.lineTo(x, cy);
    }
    sg.strokePath();

    const topPoints = [];
    const bottomPoints = [];
    for (let x = 3; x <= 48; x += 2) {
      const cy = getCurveY(x, scabbardW, baseY, sag);
      topPoints.push({ x, y: cy - 2.5 });
      bottomPoints.push({ x, y: cy + 2.5 });
    }

    sg.fillStyle(0x151b24, 1);
    sg.beginPath();
    sg.moveTo(topPoints[0].x, topPoints[0].y);
    for (let i = 1; i < topPoints.length; i++) sg.lineTo(topPoints[i].x, topPoints[i].y);
    for (let i = bottomPoints.length - 1; i >= 0; i--) sg.lineTo(bottomPoints[i].x, bottomPoints[i].y);
    sg.closePath();
    sg.fillPath();

    sg.lineStyle(1, 0x2b6cb0, 0.8);
    sg.strokePath();

    sg.fillStyle(0x4299e1, 0.95);
    for (let x = 10; x <= 42; x += 5) {
      const cy = getCurveY(x, scabbardW, baseY, sag);
      sg.fillCircle(x, cy - 0.7, 0.9);
      sg.fillCircle(x + 2.5, cy + 1.2, 0.9);
    }

    sg.fillStyle(0x718096, 1);
    for (let x = 3; x <= 9; x += 2) {
      const cy = getCurveY(x, scabbardW, baseY, sag);
      sg.fillRect(x, cy - 2.5, 2, 5);
    }
    sg.lineStyle(1, 0x4a5568, 1);
    const endY = getCurveY(3, scabbardW, baseY, sag);
    sg.strokeRect(3, endY - 2.5, 6, 5);

    sg.fillStyle(0x718096, 1);
    const lipY = getCurveY(47, scabbardW, baseY, sag);
    sg.fillRect(46, lipY - 3.5, 3, 7);

    const ringY = getCurveY(25, scabbardW, baseY, sag);
    sg.fillStyle(0x718096, 1);
    sg.fillRect(24, ringY - 3.5, 4, 7);
    sg.fillStyle(0x4a5568, 1);
    sg.fillCircle(26, ringY + 3.5, 1.8);

    sg.lineStyle(1.5, 0x3182ce, 1);
    sg.lineBetween(25, ringY + 4, 23, ringY + 12);
    sg.lineBetween(27, ringY + 4, 29, ringY + 13);
    sg.fillStyle(0x3182ce, 1);
    sg.fillCircle(23, ringY + 12, 1.8);
    sg.fillCircle(29, ringY + 13, 1.8);

    const guardY = getCurveY(49, scabbardW, baseY, sag);
    sg.fillStyle(0xd4af37, 1);
    sg.fillCircle(49, guardY, 4.5);
    sg.lineStyle(1, 0x4a5568, 1);
    sg.strokeCircle(49, guardY, 4.5);

    for (let x = 50; x <= 61; x += 2) {
      const cy = getCurveY(x, scabbardW, baseY, sag);
      sg.fillStyle(0x1a202c, 1);
      sg.fillRect(x, cy - 2, 2, 4);
    }

    const hiltY = getCurveY(62, scabbardW, baseY, sag);
    sg.fillStyle(0x718096, 1);
    sg.fillRect(62, hiltY - 2.5, 3, 5);

    sg.generateTexture('enemy_hwando_scabbard', scabbardW, scabbardH);
    sg.destroy();
  }

  setupInput() {
    this.input.on('pointerdown', (pointer) => {
      if (this.turnState !== 'PLAYER_INPUT' || this.isGameOver) return;

      const dist = Phaser.Math.Distance.Between(pointer.x, pointer.y, this.player.x, this.player.y);
      if (dist <= 48) {
        this.isDragging = true;
      }
    });

    this.input.on('pointermove', (pointer) => {
      if (!this.isDragging || this.turnState !== 'PLAYER_INPUT' || this.isGameOver) return;

      this.aimGraphics.clear();

      const dx = pointer.x - this.player.x;
      const dy = pointer.y - this.player.y;
      const pullDist = Math.min(Math.hypot(dx, dy), this.maxDragDistance);
      const pullAngle = Math.atan2(dy, dx);
      const launchAngle = pullAngle + Math.PI;

      this.player.setRotation(launchAngle);

      const lineLen = pullDist * 1.5;
      const endX = this.player.x + Math.cos(launchAngle) * lineLen;
      const endY = this.player.y + Math.sin(launchAngle) * lineLen;

      this.aimGraphics.lineStyle(2, 0xd4af37, 0.6);
      this.aimGraphics.lineBetween(this.player.x, this.player.y, pointer.x, pointer.y);

      const steps = 8;
      for (let i = 1; i <= steps; i++) {
        const t = i / steps;
        const px = this.player.x + Math.cos(launchAngle) * (lineLen * t);
        const py = this.player.y + Math.sin(launchAngle) * (lineLen * t);
        const dotAlpha = 1 - t * 0.4;
        const dotRadius = 3.5 * (1 - t * 0.3);

        this.aimGraphics.fillStyle(0x8f2d24, dotAlpha);
        this.aimGraphics.fillCircle(px, py, dotRadius);
      }

      this.aimGraphics.fillStyle(0xd4af37, 1);
      this.aimGraphics.fillCircle(endX, endY, 5);
    });

    this.input.on('pointerup', (pointer) => {
      if (!this.isDragging || this.turnState !== 'PLAYER_INPUT' || this.isGameOver) return;
      this.isDragging = false;
      this.aimGraphics.clear();

      const dx = pointer.x - this.player.x;
      const dy = pointer.y - this.player.y;
      const pullDist = Math.min(Math.hypot(dx, dy), this.maxDragDistance);

      if (pullDist > 15) {
        const pullAngle = Math.atan2(dy, dx);
        const launchAngle = pullAngle + Math.PI;
        const speed = (pullDist / this.maxDragDistance) * this.maxSpeed;

        // 발사 시 연참 리셋 및 정상 마찰력 설정
        this.turnComboCount = 0;
        this.turnComboKillCount = 0;
        this.turnComboBonusGranted = false;
        this.updateComboHUD();
        this.player.clearTint();
        this.blade.clearTint();
        if (this.selectedSect) this.applySectVisualTheme(SECT_DATA[this.selectedSect]);
        this.player.body.setDrag(0.75);

        this.player.setRotation(launchAngle);
        this.player.setVelocity(
          Math.cos(launchAngle) * speed,
          Math.sin(launchAngle) * speed
        );
        this.player.setRotation(launchAngle);
        this.player.setVelocity(
          Math.cos(launchAngle) * speed,
          Math.sin(launchAngle) * speed
        );
        // 발사 시 이전 턴 잔상을 비우고 출발 좌표를 첫 꼭짓점(isVertex: true)으로 기록
        this.sectTrailGraphics.clear();
        this.sectTrailPoints = [{
          x: this.player.x,
          y: this.player.y,
          angle: launchAngle,
          time: this.time.now,
          isVertex: true
        }];
        this.lastTrailSamplePos = { x: this.player.x, y: this.player.y };
        this.lastTrailSampleAngle = launchAngle;
        this.jongnamDistSinceStar = 0;
        this.turnState = 'PLAYER_MOVING';
      }
    });
  }

  capturePlayerImpactSpeed(player, enemy) {
    if (this.turnState === 'PLAYER_MOVING') {
      if (this.isHitStopping) return false;
      const normalX = player.body.center.x - enemy.body.center.x;
      const normalY = player.body.center.y - enemy.body.center.y;
      const normalLength = Math.hypot(normalX, normalY);
      this.preImpact = {
        speed: player.body.velocity.length(),
        velocityX: player.body.velocity.x,
        velocityY: player.body.velocity.y,
        enemyVelocityX: enemy.body.velocity.x,
        enemyVelocityY: enemy.body.velocity.y,
        normalX: normalLength > 0 ? normalX / normalLength : 0,
        normalY: normalLength > 0 ? normalY / normalLength : 0
      };
    }
    return true;
  }

  // 물리 충돌 이벤트 핸들러 (턴 상태에 따라 플레이어 공격 또는 적 피격 분기)
  handleCombatCollision(player, enemy) {
    if (this.turnState === 'PLAYER_MOVING') {
      this.handlePlayerAttackCollision(player, enemy);
    } else if (this.turnState === 'ENEMY_TURN') {
      this.handleEnemyAttackCollision(player, enemy);
    }
  }

  // 참격 범위 내 적 판정 헬퍼 (직접 터치되지 않았어도 검기 범위 내에 있으면 처치)
  isEnemyInSlashArea(player, directEnemy, hitAngle, tier, otherEnemy, skill = null) {
    const distP = Phaser.Math.Distance.Between(player.x, player.y, otherEnemy.x, otherEnemy.y);
    const distI = Phaser.Math.Distance.Between(directEnemy.x, directEnemy.y, otherEnemy.x, otherEnemy.y);
    const ang = Phaser.Math.Angle.Between(player.x, player.y, otherEnemy.x, otherEnemy.y);
    const angDiff = Math.abs(Phaser.Math.Angle.Wrap(ang - hitAngle));

    // 적의 피격 판정 반경(20px) 여유치
    const bodyMargin = 16;

    if (skill?.sect === 'jongnam') {
      const dx = otherEnemy.x - player.x;
      const dy = otherEnemy.y - player.y;
      const along = dx * Math.cos(hitAngle) + dy * Math.sin(hitAngle);
      const across = Math.abs(-dx * Math.sin(hitAngle) + dy * Math.cos(hitAngle));
      return along > 0 && along <= 390 && across <= 24 + bodyMargin;
    }

    if (skill?.sect === 'mudang') {
      const dx = directEnemy.x - player.x;
      const dy = directEnemy.y - player.y;
      const length = Math.max(1, Math.hypot(dx, dy));
      const normalX = -dy / length;
      const normalY = dx / length;
      const side = skill.effectType === 'mudang_homing' ? 32 : 22;
      const controlX = (player.x + directEnemy.x) / 2 + normalX * side;
      const controlY = (player.y + directEnemy.y) / 2 + normalY * side;
      for (let step = 1; step <= 12; step++) {
        const t = step / 12;
        const inv = 1 - t;
        const curveX = inv * inv * player.x + 2 * inv * t * controlX + t * t * directEnemy.x;
        const curveY = inv * inv * player.y + 2 * inv * t * controlY + t * t * directEnemy.y;
        if (Phaser.Math.Distance.Between(curveX, curveY, otherEnemy.x, otherEnemy.y) <= 42 + bodyMargin) return true;
      }
      return distI <= 42 + bodyMargin;
    }

    if (tier === 1) {
      // 1단계: 기검(起劍) - 전방 부채꼴(반경 95px, 호 75도) 또는 충격점 근접(52px)
      return (distP <= 95 + bodyMargin && angDiff <= Math.PI * 0.42) || (distI <= 52 + bodyMargin);
    } else if (tier === 2) {
      // 2단계: 쾌검(快劍) - 캐릭터 중심 X자 두 검로 또는 충격점 근접(65px)
      const dx = otherEnemy.x - player.x;
      const dy = otherEnemy.y - player.y;
      const slashLength = 112 + bodyMargin;
      const slashWidth = 24 + bodyMargin;
      const crossAngles = [hitAngle - Math.PI / 4, hitAngle + Math.PI / 4];
      const crossed = crossAngles.some(angle => {
        const along = Math.abs(dx * Math.cos(angle) + dy * Math.sin(angle));
        const across = Math.abs(-dx * Math.sin(angle) + dy * Math.cos(angle));
        return along <= slashLength && across <= slashWidth;
      });
      return crossed || (distI <= 65 + bodyMargin);
    } else if (tier === 3) {
      // 3단계: 중검(重劍) - 3중 부채꼴 파동(반경 135px, 호 95도) 또는 충격점 근접(78px)
      return (distP <= 135 + bodyMargin && angDiff <= Math.PI * 0.52) || (distI <= 78 + bodyMargin);
    } else if (tier === 4) {
      // 4단계: 난무(亂舞) - 360도 전방위 회전 참격(반경 115px 전 방향)
      return (distP <= 115 + bodyMargin) || (distI <= 85 + bodyMargin);
    } else if (tier === 5) {
      // 5단계: 화경(化境) - 전방 대일섬(반경 160px) 및 수직 절단선 관통
      const dx = otherEnemy.x - directEnemy.x;
      const dy = otherEnemy.y - directEnemy.y;
      const perpDist = Math.abs(dx * Math.cos(hitAngle) + dy * Math.sin(hitAngle));
      const alongDist = Math.abs(-dx * Math.sin(hitAngle) + dy * Math.cos(hitAngle));
      return (distP <= 160 + bodyMargin) || (perpDist <= 45 && alongDist <= 145) || (distI <= 95 + bodyMargin);
    } else {
      // 6단계: 극의(極意) [24초식 매화만리향] - 전장 전역 천지개벽 진공 만리참 (초광역 전멸)
      const dx = otherEnemy.x - directEnemy.x;
      const dy = otherEnemy.y - directEnemy.y;
      const crossX = Math.abs(dx * Math.cos(hitAngle) + dy * Math.sin(hitAngle));
      const crossY = Math.abs(-dx * Math.sin(hitAngle) + dy * Math.cos(hitAngle));
      return (distP <= 220 + bodyMargin) || (crossX <= 55 + bodyMargin || crossY <= 55 + bodyMargin) || (distI <= 130 + bodyMargin);
    }
  }

  // 단일/범위 공격 대상에게 유효 타격 횟수만큼 내구도를 차감하고 생존/처치 여부를 반환
  applyHitToEnemy(enemy, hitCount = 1) {
    if (!enemy || !enemy.isAlive) return { hitApplied: false, killed: false };

    const damage = Math.max(1, hitCount);
    const hitsApplied = Math.min(enemy.currentHp, damage);
    enemy.currentHp = Math.max(0, enemy.currentHp - hitsApplied);

    if (enemy.currentHp <= 0) {
      enemy.isAlive = false;
      return { hitApplied: hitsApplied > 0, hitsApplied, killed: true };
    }
    return { hitApplied: hitsApplied > 0, hitsApplied, killed: false };
  }

  // 적이 유효 타격을 견디고 살아남았을 때의 피격 단계 시각 갱신 및 파편/넉백 연출
  triggerEnemyHitEffects(enemy, hitAngle) {
    if (!enemy || !enemy.active) return;

    // 1) 남은 내구도에 맞는 갑옷 띠·균열 텍스처로 즉시 교체 (HP 숫자/바 없음)
    const nextTex = this.getEnemyTextureKey(enemy.enemyType, enemy.currentHp);
    enemy.setTexture(nextTex);

    // 2) 피격 백색 섬광 & 탄성 스케일 펀치
    enemy.setTint(0xffe082);
    this.time.delayedCall(110, () => {
      if (enemy.active && enemy.isAlive) enemy.clearTint();
    });

    enemy.setScale(1.16);
    this.tweens.add({
      targets: [enemy, enemy.swordContainer].filter(Boolean),
      scaleX: 1,
      scaleY: 1,
      duration: 140,
      ease: 'Back.easeOut'
    });

    // 3) 피격 갑옷 파편 비산 + 충격 스파크
    const ex = enemy.x;
    const ey = enemy.y;
    this.createImpactSpark(ex, ey);

    const shardColor = enemy.enemyType === 'elite' ? 0xa855f7 :
                       enemy.enemyType === 'enhanced' ? 0xe0b85c : 0xd1d5db;
    const shardG = this.add.graphics().setDepth(18);
    const shards = [];
    for (let i = 0; i < 8; i++) {
      const ang = hitAngle + Phaser.Math.FloatBetween(-1.1, 1.1);
      const spd = Phaser.Math.Between(55, 130);
      shards.push({
        x: ex,
        y: ey,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        size: Phaser.Math.FloatBetween(2, 3.6),
        color: i % 2 === 0 ? shardColor : 0x1f2937
      });
    }
    this.tweens.addCounter({
      from: 0,
      to: 1,
      duration: 240,
      onUpdate: (tw) => {
        const t = tw.getValue();
        shardG.clear();
        shards.forEach(s => {
          shardG.fillStyle(s.color, (1 - t) * 0.95);
          shardG.fillRect(s.x + s.vx * t * 0.7, s.y + s.vy * t * 0.7, s.size, s.size);
        });
      },
      onComplete: () => shardG.destroy()
    });

    // 4) 피격 넉백 (겹침 해소 및 타격감)
    if (enemy.body) {
      enemy.body.setDrag(0.76);
      enemy.setVelocity(Math.cos(hitAngle) * 230, Math.sin(hitAngle) * 230);
    }
    this.cameras.main.shake(65, 0.005);
  }

  // 플레이어 돌진 공격: 직접 부딪힌 적 + 참격 범위 내 복수 적 타격 및 내구도 소진 시 처치/보상 반영
  handlePlayerAttackCollision(player, directEnemy, attackHitCount = 1) {
    const now = this.time.now;
    if (!directEnemy.isAlive || this.isHitStopping) return;
    // 같은 충돌 콜백/겹침 상태에서 중복 타격 방지
    if (now < (directEnemy.hitImmunityUntil || 0)) return;

    // 공격 충돌 이벤트마다 선택 문파의 보유 공격 기술을 순환 발동
    const attackSkill = this.getNextAttackSkill();
    if (attackSkill) {
      attackHitCount = Math.max(1, attackSkill.hits || 1) + Math.max(0, (attackSkill.tier || 1) - 1);
    }

    // 1. 충돌 전 플레이어 속도 및 반사 각도 측정
    const impact = this.preImpact;
    const prevSpeed = impact ? impact.speed : player.body.velocity.length();
    this.preImpact = null;
    let bounceAngle = Math.atan2(player.body.velocity.y, player.body.velocity.x);
    if (impact && (impact.normalX !== 0 || impact.normalY !== 0)) {
      const relativeVX = impact.velocityX - impact.enemyVelocityX;
      const relativeVY = impact.velocityY - impact.enemyVelocityY;
      const normalSpeed = relativeVX * impact.normalX + relativeVY * impact.normalY;
      if (normalSpeed < 0) {
        const restitution = player.body.bounce.x;
        const reflectedVX = impact.enemyVelocityX + relativeVX - (1 + restitution) * normalSpeed * impact.normalX;
        const reflectedVY = impact.enemyVelocityY + relativeVY - (1 + restitution) * normalSpeed * impact.normalY;
        if (Math.hypot(reflectedVX, reflectedVY) > 0.001) {
          bounceAngle = Math.atan2(reflectedVY, reflectedVX);
        }
      }
    }
    const hitAngle = Phaser.Math.Angle.Between(player.x, player.y, directEnemy.x, directEnemy.y);

    // 2. 처치 연참 기준 발동될 기존 참격 경지(Tier 1~6) 계산
    const currentTier = this.turnComboKillCount + 1 >= 24 ? 6 :
                        this.turnComboKillCount + 1 >= 17 ? 5 :
                        this.turnComboKillCount + 1 >= 12 ? 4 :
                        this.turnComboKillCount + 1 >= 8  ? 3 :
                        this.turnComboKillCount + 1 >= 4  ? 2 : 1;

    // 3. 참격 범위 안에 있는 모든 살아있는 적 탐색 (직접 부딪힌 적 + 검기 범위 내 적들, 중복 쿨타임 제외)
    const targets = [directEnemy];
    const otherLiving = this.enemies.getChildren().filter(
      e => e.isAlive && e !== directEnemy && now >= (e.hitImmunityUntil || 0)
    );

    if (attackSkill?.sect === 'mudang' && attackSkill.effectType === 'mudang_homing') {
      let routeTarget = directEnemy;
      const maxTargets = Math.min(4, 2 + Math.max(0, (attackSkill.tier || 1) - 1));
      while (targets.length < maxTargets) {
        const nextTarget = otherLiving
          .filter(enemy => !targets.includes(enemy))
          .map(enemy => ({ enemy, distance: Phaser.Math.Distance.Between(routeTarget.x, routeTarget.y, enemy.x, enemy.y) }))
          .filter(item => item.distance <= 170)
          .sort((a, b) => a.distance - b.distance)[0];
        if (!nextTarget) break;
        targets.push(nextTarget.enemy);
        routeTarget = nextTarget.enemy;
      }
    } else {
      otherLiving.forEach(otherEnemy => {
        if (this.isEnemyInSlashArea(player, directEnemy, hitAngle, currentTier, otherEnemy, attackSkill)) {
          targets.push(otherEnemy);
        }
      });
    }

    // 4. 통일된 타격 규칙으로 각 대상의 필요 타격 횟수 차감 (처치/생존 분류)
    const hitCount = Math.max(1, attackHitCount);
    const killedTargets = [];
    const survivedTargets = [];
    let comboHitCount = 0;

    const markBursts = new Set();
    targets.forEach(t => {
      let targetHitCount = hitCount;
      if (attackSkill?.sect === 'jongnam') {
        t.jongnamMarkCount = (t.jongnamMarkCount || 0) + 1;
        if (t.jongnamMarkCount >= 2) {
          t.jongnamMarkCount = 0;
          targetHitCount += 1;
          markBursts.add(t);
        }
        this.triggerJongnamMarkEffect(t, markBursts.has(t));
      }
      const result = this.applyHitToEnemy(t, targetHitCount);
      comboHitCount += result.hitsApplied || 0;
      if (result.killed) {
        killedTargets.push(t);
      } else if (result.hitApplied) {
        survivedTargets.push(t);
      }
    });

    const killCount = killedTargets.length;
    const startCombo = this.turnComboCount;
    const startKillCombo = this.turnComboKillCount;

    this.prepareSectPassive(killCount, comboHitCount);

    // 적이 살아남아도 실제로 적용된 타격 수를 연참에 반영한다.
    if (comboHitCount > 0) {
      this.turnComboCount += comboHitCount;
      this.updateComboHUD();
      if (attackSkill) {
        const sect = SECT_DATA[this.selectedSect];
        this.showFloatNotice(
          player.x,
          player.y - 58,
          `${attackSkill.name} · ${hitCount}타`,
          sect ? sect.accentHex : '#ffffff',
          700
        );
      }
    }

    // 5. 점수와 경험치, 속도 보상은 기존처럼 실제 처치 수를 기준으로 유지한다.
    if (killCount > 0) {
      let newlyExpCount = 0;
      killedTargets.forEach(t => {
        if (!t.expGranted) {
          t.expGranted = true;
          newlyExpCount += 1;
        }
      });
      if (newlyExpCount > 0) {
        this.gainExp(BASE_ENEMY_XP * newlyExpCount);
      }

      for (let i = 1; i <= killCount; i++) {
        const stepCombo = startKillCombo + i;
        this.addScore(100 * stepCombo);
      }
      this.turnComboKillCount += killCount;
    }

    // 5연참 이상 시 1체력(목숨) 리필 (한 칸이라도 소모된 경우 리필, 만충 시 안내)
    if (this.turnComboCount >= 5 && !this.turnComboBonusGranted) {
      this.turnComboBonusGranted = true;
      const healed = this.healPlayer(1, '5연참 달성');
      if (!healed) {
        this.showFloatNotice(player.x, player.y - 36, '5연참 달성 (기운 만충)', '#e6c875', 800);
      }
    }

    // 6. 새로운 처치 연참 기준 참격 경지(Tier 1~6) 및 히트스톱 결정
    const finalTier = this.turnComboKillCount >= 24 ? 6 :
                      this.turnComboKillCount >= 17 ? 5 :
                      this.turnComboKillCount >= 12 ? 4 :
                      this.turnComboKillCount >= 8  ? 3 :
                      this.turnComboKillCount >= 4  ? 2 : 1;

    let hitstopDuration = killCount > 0 ? 110 : 75;
    if (killCount > 0) {
      if (finalTier === 6) hitstopDuration = 230;
      else if (finalTier === 5) hitstopDuration = 190;
      else if (finalTier === 4) hitstopDuration = 165;
      else if (finalTier === 3) hitstopDuration = 145;
      else if (finalTier === 2) hitstopDuration = 125;
    }

    // 동일 공격 이벤트 내 중복 충돌 콜백 차단을 위해 피격 면역 타임스탬프 부여
    targets.forEach(t => {
      t.hitImmunityUntil = now + hitstopDuration + 120;
    });

    // 7. 현재 속도에 콤보 누적 가산을 더한 뒤 콤보 배율 적용
    const comboSpeedMultiplier = 1 + Math.min(this.turnComboKillCount * 0.005, 0.075);
    const comboSpeedBonus = 6 * killCount;
    const boostedSpeed = Math.min((prevSpeed + comboSpeedBonus) * comboSpeedMultiplier, 1250);
    const comboDrag = Math.max(0.60, 0.75 - this.turnComboKillCount * 0.003);
    player.body.setDrag(comboDrag);

    // 8. 히트스톱 발동
    this.isHitStopping = true;
    player.setVelocity(0, 0);

    // 9. 참격 검기 발동 및 처치/피격 이펙트 연출
    const effectSkill = attackSkill ? { ...attackSkill, hits: hitCount } : null;
    this.triggerSlash(hitAngle, Math.max(1, this.turnComboKillCount), directEnemy.x, directEnemy.y, effectSkill, targets);

    killedTargets.forEach((target, idx) => {
      // 처치된 적만 절단/수묵/매화 파열 연출 및 초식명 표기
      this.triggerEnemyDeathEffects(target, hitAngle);
      const targetFormNum = startCombo + idx + 1;
      this.showSwordFormNotice(target.x, target.y, targetFormNum);
    });

    survivedTargets.forEach(target => {
      // 남은 타격이 있는 적은 내구도 단계(갑옷 띠/균열) 갱신 및 피격 파편 연출
      this.triggerEnemyHitEffects(target, hitAngle);
    });

    // 10. 동시 다수 처치 시 시각적 쾌감 배너 표출
    if (killCount > 1) {
      this.showMultiKillNotice(directEnemy.x, directEnemy.y - 45, killCount);
    }

    // 11. 히트스톱 종료 후 반사 벡터로 폭발적 재출격
    this.time.delayedCall(hitstopDuration, () => {
      this.isHitStopping = false;
      player.setVelocity(Math.cos(bounceAngle) * boostedSpeed, Math.sin(bounceAngle) * boostedSpeed);

      // 필드 전멸 검사: 처치 수에 따른 사자성어 표기 & 초고속 급제동
      const livingEnemies = this.enemies.getChildren().filter(e => e.isAlive);
      if (livingEnemies.length === 0) {
        this.player.body.setDrag(0.75);
        this.showAllClearNotice(this.turnComboKillCount);
      }
    });
  }

  // 동시 다수 적 처치 시 팝업 배너
  showMultiKillNotice(x, y, count) {
    const text = this.add.text(x, y, `일격 ${count}참!`, {
      fontSize: '22px',
      fontStyle: 'bold',
      fontFamily: "'Song Myung', 'Noto Serif KR', serif",
      fill: '#ffd700',
      stroke: '#0c0a08',
      strokeThickness: 5
    });
    text.setOrigin(0.5, 0.5);
    text.setDepth(22);
    text.setScale(0.7);

    this.tweens.add({
      targets: text,
      y: y - 28,
      scaleX: 1.25,
      scaleY: 1.25,
      duration: 250,
      ease: 'Back.easeOut',
      onComplete: () => {
        this.tweens.add({
          targets: text,
          y: y - 50,
          alpha: 0,
          duration: 700,
          ease: 'Power1',
          onComplete: () => text.destroy()
        });
      }
    });
  }

  // 적 턴 중 적이 플레이어와 충돌(공격)했을 때의 피격 반응 (동일 턴 적당 1회 피격 제한)
  handleEnemyAttackCollision(player, enemy) {
    if (this.isGameOver) return;
    // 그 턴에 한번 피격당한 적에게는 또 피격당해서 체력이 줄어들지 않도록 중복 피격 방지
    if (enemy.hasHitPlayerThisTurn) return;
    enemy.hasHitPlayerThisTurn = true;

    // 1) 적의 청염 발도 베기 공격 이펙트 발동
    this.triggerEnemySlash(enemy, player);

    // 문파 지원식은 다음 적 턴의 접촉 때만 발동하고 사용 횟수를 소모한다.
    if (this.consumeSectPassive(enemy)) return;

    // 1회 방어막(감싸는 바람 이펙트) 보유 시 체력 감소 완전 방어 및 방어막 파열
    if (this.hasWindShield) {
      this.hasWindShield = false;
      if (this.windShieldGraphics) this.windShieldGraphics.clear();
      this.createWindShieldBreakEffect(player.x, player.y);
      this.cameras.main.shake(80, 0.007);
      this.createImpactSpark((player.x + enemy.x) / 2, (player.y + enemy.y) / 2);
      this.showFloatNotice(player.x, player.y - 36, '바람 방어! (피격 무효)', '#34d399', 850);
      return; // 체력 감소 없이 안전하게 방어!
    }

    this.lastPlayerHitTime = this.time.now;
    this.playerAttackedThisTurn = true;

    // 플레이어 피격 시각 피드백 (붉은 플래시 & 카메라 셰이크 & 충격 스파크)
    player.setTint(0xff4444);
    this.time.delayedCall(160, () => {
      if (this.turnState === 'ENEMY_TURN' && !this.isGameOver) {
        if (this.selectedSect) {
          this.applySectVisualTheme(SECT_DATA[this.selectedSect]);
        } else {
          player.clearTint();
        }
      }
    });

    this.cameras.main.shake(110, 0.010);
    this.createImpactSpark((player.x + enemy.x) / 2, (player.y + enemy.y) / 2);

    // 체력 1 감소 (맨 왼쪽부터 흑백으로 1개씩 전환)
    this.damagePlayer(1);
  }

  // 적의 청염 발도 베기 공격 이펙트 (코발트 블루 참격호, 사선 절단선, 비산 파편)
  triggerEnemySlash(enemy, player) {
    const slashAngle = Phaser.Math.Angle.Between(enemy.x, enemy.y, player.x, player.y);
    const hitX = (enemy.x + player.x) / 2;
    const hitY = (enemy.y + player.y) / 2;

    // 1) 적 환도 찌르기 발도 모션
    if (enemy.swordContainer) {
      this.tweens.add({
        targets: enemy.swordContainer,
        x: enemy.swordContainer.x + Math.cos(slashAngle) * 16,
        y: enemy.swordContainer.y + Math.sin(slashAngle) * 16,
        duration: 90,
        yoyo: true,
        ease: 'Cubic.easeOut'
      });
    }

    // 2) 플레이어를 가로지르는 서슬 퍼런 청염 참격호 및 절단선
    const slash = this.add.graphics().setDepth(22);
    slash.setPosition(hitX, hitY);

    const len = 52;
    const perpAngle = slashAngle + Math.PI / 2;
    const pCos = Math.cos(perpAngle);
    const pSin = Math.sin(perpAngle);

    // 외곽 코발트 블루 청염
    slash.lineStyle(6, 0x1d4ed8, 0.95);
    slash.beginPath();
    slash.arc(0, 0, len * 0.72, slashAngle - Math.PI * 0.45, slashAngle + Math.PI * 0.45, false);
    slash.strokePath();

    // 중간 밝은 하늘빛 청염
    slash.lineStyle(3.2, 0x38bdf8, 0.98);
    slash.beginPath();
    slash.arc(0, 0, len * 0.66, slashAngle - Math.PI * 0.38, slashAngle + Math.PI * 0.38, false);
    slash.strokePath();

    // 코어 백은빛 칼날선
    slash.lineStyle(1.8, 0xffffff, 1);
    slash.beginPath();
    slash.arc(0, 0, len * 0.62, slashAngle - Math.PI * 0.30, slashAngle + Math.PI * 0.30, false);
    slash.strokePath();

    // 플레이어를 가르는 사선 참격 절단선
    slash.lineStyle(3.5, 0x60a5fa, 0.95);
    slash.lineBetween(-pCos * len * 0.85, -pSin * len * 0.85, pCos * len * 0.85, pSin * len * 0.85);
    slash.lineStyle(1.6, 0xffffff, 1);
    slash.lineBetween(-pCos * len * 0.65, -pSin * len * 0.65, pCos * len * 0.65, pSin * len * 0.65);

    this.tweens.add({
      targets: slash,
      scaleX: 1.45,
      scaleY: 1.45,
      alpha: 0,
      duration: 220,
      ease: 'Power2',
      onComplete: () => slash.destroy()
    });

    // 3) 사방으로 튀는 청염 파편 파티클
    const sparkG = this.add.graphics().setDepth(23);
    const sparks = [];
    for (let i = 0; i < 9; i++) {
      const spd = Phaser.Math.Between(45, 120);
      const sAngle = slashAngle + Phaser.Math.FloatBetween(-1.2, 1.2);
      sparks.push({
        x: hitX,
        y: hitY,
        vx: Math.cos(sAngle) * spd,
        vy: Math.sin(sAngle) * spd,
        color: Phaser.Math.RND.pick([0x2563eb, 0x38bdf8, 0x93c5fd, 0xffffff])
      });
    }

    this.tweens.addCounter({
      from: 0,
      to: 1,
      duration: 260,
      onUpdate: (tw) => {
        const t = tw.getValue();
        sparkG.clear();
        sparks.forEach(p => {
          sparkG.lineStyle(1.8, p.color, (1 - t) * 0.95);
          sparkG.lineBetween(p.x + p.vx * t * 0.5, p.y + p.vy * t * 0.5, p.x + p.vx * t, p.y + p.vy * t);
        });
      },
      onComplete: () => sparkG.destroy()
    });
  }

  // 플레이어 피격 및 체력 감소 처리 (맨 왼쪽부터 흑백 전환, 5개 모두 흑백 시 게임 오버)
  damagePlayer(amount = 1) {
    if (this.isGameOver || this.hp <= 0) return;

    const prevHp = this.hp;
    this.hp = Math.max(0, this.hp - amount);

    // 맨 왼쪽부터 1개씩 흑백으로 변경 (5->4일 때 인덱스 0, 4->3일 때 인덱스 1 ...)
    const targetIdx = this.maxHp - prevHp;
    const blossom = this.hpBlossoms[targetIdx];
    if (blossom) {
      this.tweens.add({
        targets: blossom,
        scaleX: 1.18,
        scaleY: 1.18,
        duration: 120,
        yoyo: true,
        ease: 'Back.easeOut',
        onYoyo: () => {
          blossom.setTexture(this.getHpTextureKey(false));
        }
      });

      // 흑백 전환 시 떨어지는 매화 잿빛 가루 연출
      this.createLostBlossomAsh(blossom.x, blossom.y);
    }

    // 총 5개의 매화가 다 흑백으로 바뀐 경우 (체력 0) 게임 오버 처리
    if (this.hp <= 0) {
      this.time.delayedCall(240, () => {
        this.triggerGameOver();
      });
    }
  }

  // 플레이어 체력 회복 처리 (가장 최근 잃은 흑백 매화부터 선홍 복구)
  healPlayer(amount = 1, reason = '기운 회복') {
    if (this.isGameOver || this.hp >= this.maxHp) return false;

    const prevHp = this.hp;
    this.hp = Math.min(this.maxHp, this.hp + amount);
    const actualHealed = this.hp - prevHp;
    if (actualHealed <= 0) return false;

    for (let step = 0; step < actualHealed; step++) {
      const restoreIdx = this.maxHp - (prevHp + step) - 1;
      const blossom = this.hpBlossoms[restoreIdx];
      if (blossom) {
        blossom.setTexture(this.getHpTextureKey(true));
        this.tweens.add({
          targets: blossom,
          scaleX: 1.32,
          scaleY: 1.32,
          duration: 160,
          yoyo: true,
          ease: 'Back.easeOut'
        });
        this.createBlossomHealSparkles(blossom.x, blossom.y);
      }
    }

    const sect = SECT_DATA[this.selectedSect];
    this.showFloatNotice(this.player.x, this.player.y - 32, `${reason} (+1)`, sect ? sect.accentHex : '#a7f3d0', 800);
    return true;
  }

  // 체력 회복 시 매화 꽃잎 반짝임 파티클
  createBlossomHealSparkles(x, y) {
    const g = this.add.graphics().setDepth(32);
    const particles = [];
    const sectColors = this.selectedSect === 'mudang'
      ? [0xf2f1ec, 0x9298a1, 0xb59b64]
      : this.selectedSect === 'jongnam'
        ? [0x60a5fa, 0x3478d4, 0xe4f0ff]
        : [0xff2a55, 0xff7096, 0xffd700];
    for (let i = 0; i < 8; i++) {
      const ang = (i * Math.PI * 2) / 8 + Phaser.Math.FloatBetween(-0.2, 0.2);
      const spd = Phaser.Math.Between(15, 38);
      particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        color: Phaser.Math.RND.pick(sectColors)
      });
    }

    this.tweens.addCounter({
      from: 0,
      to: 1,
      duration: 350,
      onUpdate: (tw) => {
        const t = tw.getValue();
        g.clear();
        particles.forEach(p => {
          g.fillStyle(p.color, (1 - t) * 0.95);
          g.fillCircle(p.x + p.vx * t, p.y + p.vy * t, 2.2 * (1 - t * 0.4));
        });
      },
      onComplete: () => g.destroy()
    });
  }

  // 부유 알림 텍스트 팝업 헬퍼
  showFloatNotice(x, y, text, color = '#ffffff', duration = 750) {
    const notice = this.add.text(x, y, text, {
      fontSize: '15px',
      fontStyle: 'bold',
      fontFamily: "'Song Myung', 'Noto Serif KR', serif",
      fill: color,
      stroke: '#0c0a08',
      strokeThickness: 3.5
    }).setOrigin(0.5, 0.5).setDepth(35).setScale(0.8);

    this.tweens.add({
      targets: notice,
      y: y - 24,
      scaleX: 1.05,
      scaleY: 1.05,
      alpha: 1,
      duration: 180,
      ease: 'Back.easeOut',
      onComplete: () => {
        this.tweens.add({
          targets: notice,
          y: y - 44,
          alpha: 0,
          duration: Math.max(100, duration - 180),
          ease: 'Power1',
          onComplete: () => notice.destroy()
        });
      }
    });
  }

  // 플레이어 턴 시작 시 바닥 랜덤 아이템 1개 드롭 (체력 20%, 방어막 10%, 전체처치 7%, 미생성 63%)
  trySpawnTurnItem() {
    if (this.isGameOver || this.turnState === 'TITLE') return;

    // 턴당 최대 1개 스폰 확률 주사위 (1~100)
    const roll = Phaser.Math.Between(1, 100);
    let candidateType = null;
    if (roll <= 20) {
      candidateType = 'heal'; // 20%
    } else if (roll <= 30) {
      candidateType = 'shield'; // 10%
    } else if (roll <= 37) {
      candidateType = 'nuke'; // 7%
    } else {
      return; // 63% 아이템 미생성
    }

    // 한 아이템이 여러 개 생성되지 않게 제약 (이미 바닥에 동일 종류가 존재하면 스폰 생략)
    const activeItems = this.fieldItems.getChildren().filter(it => it.active);
    const hasSameType = activeItems.some(it => it.itemType === candidateType);
    if (hasSameType) return;

    const pos = this.getRandomItemPosition();
    if (!pos) return;

    this.createFieldItem(pos.x, pos.y, candidateType);
  }

  // 아이템 스폰을 위한 안전 좌표 탐색 (플레이어, 적, 기존 아이템과 겹치지 않는 공간)
  getRandomItemPosition() {
    const paddingX = 42;
    const paddingY = 48;
    const minPlayerDist = 80;
    const minEnemyDist = 45;
    const minItemDist = 45;
    const livingEnemies = this.enemies.getChildren().filter(e => e.isAlive);
    const activeItems = this.fieldItems.getChildren().filter(it => it.active);

    for (let attempt = 0; attempt < 30; attempt++) {
      const x = Phaser.Math.Between(ARENA.x + paddingX, ARENA.x + ARENA.width - paddingX);
      const y = Phaser.Math.Between(ARENA.y + paddingY, ARENA.y + ARENA.height - paddingY);

      if (Phaser.Math.Distance.Between(x, y, this.player.x, this.player.y) < minPlayerDist) continue;

      const tooCloseEnemy = livingEnemies.some(e => Phaser.Math.Distance.Between(x, y, e.x, e.y) < minEnemyDist);
      if (tooCloseEnemy) continue;

      const tooCloseItem = activeItems.some(it => Phaser.Math.Distance.Between(x, y, it.x, it.y) < minItemDist);
      if (tooCloseItem) continue;

      return { x, y };
    }
    return null;
  }

  // 필드 바닥에 아이템 생성 (직경 32px 원형 오브젝트, 부유 펄스 애니메이션)
  createFieldItem(x, y, type) {
    const item = this.fieldItems.create(x, y, `item_${type}`);
    item.itemType = type;
    item.setCircle(13, 3, 3);
    item.body.setImmovable(true);
    item.body.moves = false;
    item.setDepth(8);

    // 등장 팝업 애니메이션
    item.setScale(0);
    this.tweens.add({
      targets: item,
      scaleX: 1,
      scaleY: 1,
      duration: 250,
      ease: 'Back.easeOut'
    });

    // 바닥 유영 펄스 트윈 (상하 3.5px 부유)
    this.tweens.add({
      targets: item,
      y: y - 4,
      duration: 850,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });

    let noticeText = '';
    let noticeColor = '#ffffff';
    if (type === 'heal') { noticeText = '내공 영약 출현'; noticeColor = '#a7f3d0'; }
    else if (type === 'nuke') { noticeText = '만개 비검 출현'; noticeColor = '#ffd700'; }
    else if (type === 'shield') { noticeText = '바람 호신패 출현'; noticeColor = '#34d399'; }
    this.showFloatNotice(x, y - 24, noticeText, noticeColor, 600);
  }

  // 플레이어가 바닥 아이템과 충돌하여 획득했을 때의 처리
  handleItemPickup(player, item) {
    if (!item.active || this.isGameOver) return;
    item.setActive(false);
    item.setVisible(false);
    if (item.body) item.body.enable = false;

    this.createImpactSpark(item.x, item.y);

    const type = item.itemType;
    if (type === 'heal') {
      const healed = this.healPlayer(1, '내공 영약');
      if (!healed) {
        this.showFloatNotice(player.x, player.y - 32, '기운 만충', '#ffd700');
      }
    } else if (type === 'nuke') {
      this.triggerScreenNukeEffect(item.x, item.y);
    } else if (type === 'shield') {
      this.activateWindShield();
    }

    item.destroy();
  }

  // 바람 방어막 활성화 (초록색 바람이 몸 주위를 감싸며 1회 피격 방어)
  activateWindShield() {
    this.hasWindShield = true;
    this.showFloatNotice(this.player.x, this.player.y - 32, '바람 방어막 전개!', '#34d399', 800);

    // 비취색 바람 버스트 파티클
    const g = this.add.graphics().setDepth(13);
    const particles = [];
    for (let i = 0; i < 14; i++) {
      const ang = Phaser.Math.FloatBetween(0, Math.PI * 2);
      const spd = Phaser.Math.Between(40, 110);
      particles.push({
        x: this.player.x,
        y: this.player.y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        color: Phaser.Math.RND.pick([0x34d399, 0xa7f3d0, 0x6ee7b7])
      });
    }
    this.tweens.addCounter({
      from: 0,
      to: 1,
      duration: 360,
      onUpdate: (tw) => {
        const t = tw.getValue();
        g.clear();
        particles.forEach(p => {
          g.fillStyle(p.color, (1 - t) * 0.9);
          g.fillCircle(p.x + p.vx * t, p.y + p.vy * t, 2.5 * (1 - t * 0.5));
        });
      },
      onComplete: () => g.destroy()
    });
  }

  // 바람 방어막 파열 이펙트 (적 충돌 시 방어하며 사방으로 흩어지는 비취색 기류)
  createWindShieldBreakEffect(x, y) {
    const g = this.add.graphics().setDepth(13);
    const blades = [];
    for (let i = 0; i < 12; i++) {
      const ang = (i * Math.PI * 2) / 12 + Phaser.Math.FloatBetween(-0.2, 0.2);
      const spd = Phaser.Math.Between(80, 160);
      blades.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        color: Phaser.Math.RND.pick([0x34d399, 0xa7f3d0, 0x6ee7b7, 0xffffff])
      });
    }
    this.tweens.addCounter({
      from: 0,
      to: 1,
      duration: 320,
      onUpdate: (tw) => {
        const t = tw.getValue();
        g.clear();
        blades.forEach(p => {
          g.lineStyle(2, p.color, (1 - t));
          g.lineBetween(p.x + p.vx * t * 0.6, p.y + p.vy * t * 0.6, p.x + p.vx * t, p.y + p.vy * t);
        });
      },
      onComplete: () => g.destroy()
    });
  }

  // 화면 적 전체 처치 아이템 효과 (X자 대검기 + 매화 꽃폭풍 + 전 적 처치)
  triggerScreenNukeEffect(ix, iy) {
    if (this.isGameOver) return;
    const sectId = this.selectedSect;
    const sect = SECT_DATA[sectId] || null;
    const slashColor = sect ? sect.accentColor : 0xd4af37;
    const coreColor = sectId === 'mudang' ? 0xf2f1ec : sectId === 'jongnam' ? 0xe4f0ff : 0xffffff;

    // 1) 찰나의 화면 섬광 및 카메라 흔들림
    this.cameras.main.flash(200, 255, 235, 240);
    this.cameras.main.shake(220, 0.015);

    // 2) 전장을 가로지르는 대형 X자 참격선
    const cx = ARENA.x + ARENA.width / 2;
    const cy = ARENA.y + ARENA.height / 2;
    const cross = this.add.graphics().setDepth(25);

    cross.lineStyle(10, slashColor, 0.95);
    cross.lineBetween(ARENA.x + 20, ARENA.y + 20, ARENA.x + ARENA.width - 20, ARENA.y + ARENA.height - 20);
    cross.lineBetween(ARENA.x + ARENA.width - 20, ARENA.y + 20, ARENA.x + 20, ARENA.y + ARENA.height - 20);

    cross.lineStyle(5, sectId === 'mudang' ? 0xb59b64 : slashColor, 0.98);
    cross.lineBetween(ARENA.x + 20, ARENA.y + 20, ARENA.x + ARENA.width - 20, ARENA.y + ARENA.height - 20);
    cross.lineBetween(ARENA.x + ARENA.width - 20, ARENA.y + 20, ARENA.x + 20, ARENA.y + ARENA.height - 20);

    cross.lineStyle(2.5, coreColor, 1);
    cross.lineBetween(ARENA.x + 20, ARENA.y + 20, ARENA.x + ARENA.width - 20, ARENA.y + ARENA.height - 20);
    cross.lineBetween(ARENA.x + ARENA.width - 20, ARENA.y + 20, ARENA.x + 20, ARENA.y + ARENA.height - 20);

    this.tweens.add({
      targets: cross,
      alpha: 0,
      scaleX: 1.08,
      scaleY: 1.08,
      duration: 380,
      ease: 'Cubic.easeOut',
      onComplete: () => cross.destroy()
    });

    // 3) 선택 문파의 상징 입자로 전장 전체 처치 연출을 구분
    if (sectId === 'hwasan') {
      for (let i = 0; i < 24; i++) {
        const pKey = Phaser.Math.RND.pick(['petal_red', 'petal_pink', 'petal_white']);
        const pAngle = (i * Math.PI * 2) / 24 + Phaser.Math.FloatBetween(-0.15, 0.15);
        const petal = this.add.sprite(cx, cy, pKey).setDepth(26);
        petal.setScale(Phaser.Math.FloatBetween(1.0, 1.5));
        const dist = Phaser.Math.Between(100, 240);
        this.tweens.add({
          targets: petal,
          x: cx + Math.cos(pAngle) * dist,
          y: cy + Math.sin(pAngle) * dist,
          rotation: Phaser.Math.FloatBetween(-5, 5),
          alpha: 0,
          scaleX: 0.3,
          scaleY: 0.3,
          duration: Phaser.Math.Between(550, 850),
          ease: 'Cubic.easeOut',
          onComplete: () => petal.destroy()
        });
      }
    } else {
      const sectBurst = this.add.graphics().setDepth(26);
      if (sectId === 'mudang') {
        sectBurst.lineStyle(5, 0xf2f1ec, 0.85);
        sectBurst.beginPath();
        sectBurst.arc(cx, cy, 72, -2.35, 0.55, false);
        sectBurst.strokePath();
        sectBurst.lineStyle(3, 0x17191c, 0.95);
        sectBurst.beginPath();
        sectBurst.arc(cx, cy, 88, 0.75, 3.65, false);
        sectBurst.strokePath();
        sectBurst.lineStyle(1.5, 0xb59b64, 0.9);
        sectBurst.strokeCircle(cx, cy, 104);
      } else {
        for (let i = 0; i < 16; i++) {
          const angle = (i * Math.PI * 2) / 16;
          const inner = i % 2 === 0 ? 50 : 72;
          sectBurst.lineStyle(i % 2 === 0 ? 2 : 1, i % 2 === 0 ? 0x60a5fa : 0xe4f0ff, 0.9);
          sectBurst.lineBetween(
            cx + Math.cos(angle) * inner,
            cy + Math.sin(angle) * inner,
            cx + Math.cos(angle) * 130,
            cy + Math.sin(angle) * 130
          );
          sectBurst.fillStyle(0xe4f0ff, 0.95);
          sectBurst.fillCircle(cx + Math.cos(angle) * 92, cy + Math.sin(angle) * 92, 2.2);
        }
      }
      this.tweens.add({ targets: sectBurst, alpha: 0, scaleX: 1.35, scaleY: 1.35, duration: 520, onComplete: () => sectBurst.destroy() });
    }

    // 4) 현재 화면에 살아있는 모든 적 일괄 처치
    const livingEnemies = this.enemies.getChildren().filter(e => e.isAlive);
    const killCount = livingEnemies.length;
    let comboHitCount = 0;

    if (killCount > 0) {
      let newlyExpCount = 0;
      livingEnemies.forEach((enemy, idx) => {
        // 전체 처치 아이템은 내구도와 관계없이 즉시 처치
        const result = this.applyHitToEnemy(enemy, Math.max(1, enemy.currentHp));
        if (result.killed && !enemy.expGranted) {
          enemy.expGranted = true;
          newlyExpCount += 1;
        }
        comboHitCount += result.hitsApplied || 0;
        const slashAngle = Phaser.Math.Angle.Between(cx, cy, enemy.x, enemy.y);
        this.triggerEnemyDeathEffects(enemy, slashAngle);
        const formNum = this.turnComboCount + idx + 1;
        this.showSwordFormNotice(enemy.x, enemy.y, formNum);
      });

      if (newlyExpCount > 0) {
        this.gainExp(BASE_ENEMY_XP * newlyExpCount);
      }

      const startKillCombo = this.turnComboKillCount;
      for (let i = 1; i <= killCount; i++) {
        const stepCombo = startKillCombo + i;
        this.addScore(100 * stepCombo);
      }
      this.turnComboCount += comboHitCount;
      this.turnComboKillCount += killCount;
      this.updateComboHUD();

      // 5연참 이상 체크
      if (this.turnComboCount >= 5 && !this.turnComboBonusGranted) {
        this.turnComboBonusGranted = true;
        const healed = this.healPlayer(1, '5연참 달성');
        if (!healed) {
          this.showFloatNotice(this.player.x, this.player.y - 36, '5연참 달성 (기운 만충)', '#e6c875');
        }
      }

      this.player.body.setDrag(0.75);
      this.showAllClearNotice(this.turnComboKillCount);
    }

    this.showFloatNotice(cx, cy - 35, '만개일도 (전체 처치)', '#ffd700', 900);
  }

  // 흑백 전환 시 떨어지는 매화 잿빛 가루 파티클
  createLostBlossomAsh(x, y) {
    const g = this.add.graphics();
    g.setDepth(31);
    const ashes = [];
    for (let i = 0; i < 7; i++) {
      const angle = Phaser.Math.FloatBetween(0, Math.PI * 2);
      const speed = Phaser.Math.Between(15, 45);
      ashes.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed + 18,
        radius: Phaser.Math.FloatBetween(1.5, 2.6),
        color: Phaser.Math.RND.pick([0x4a5568, 0x718096, 0x2d3748])
      });
    }

    this.tweens.addCounter({
      from: 0,
      to: 1,
      duration: 380,
      onUpdate: (tween) => {
        const t = tween.getValue();
        g.clear();
        ashes.forEach(p => {
          g.fillStyle(p.color, (1 - t) * 0.95);
          g.fillCircle(p.x + p.vx * t, p.y + p.vy * t, p.radius * (1 - t * 0.5));
        });
      },
      onComplete: () => g.destroy()
    });
  }

  // 게임 오버 처리 (모든 물리 정지 및 흑백 화면 적용 후 게임 오버 화면 호출)
  triggerGameOver() {
    if (this.isGameOver) return;
    this.isGameOver = true;
    this.turnState = 'GAME_OVER';
    this.gameMusic.stop();
    this.gameOverMusic.play();

    // 물리 완전 정지
    this.player.setVelocity(0, 0);
    this.enemies.getChildren().forEach(e => {
      if (e.body) e.setVelocity(0, 0);
    });

    this.aimGraphics.clear();
    this.isDragging = false;

    // 1) 패배 시 게임오버 UI 모달 먼저 생성
    this.showGameOverUI();

    // 2) 게임 화면(월드) 흑백 처리 (메인 카메라 Grayscale PostFX 적용)
    if (this.cameras.main.postFX) {
      try {
        this.grayscaleFx = this.cameras.main.postFX.addColorMatrix();
        this.grayscaleFx.grayscale(1);
      } catch (e) {
        console.warn('PostFX not available:', e);
      }
    }
    this.player.setTint(0x777777);
    this.enemies.getChildren().forEach(e => {
      if (e.isAlive) e.setTint(0x777777);
    });

    // 3) 인터페이스 색상은 흑백 말고 본래 색상(컬러)으로 유지:
    // UI 요소들 (상단 점수/연참/체력 매화 HUD 및 게임오버 모달 창)
    const uiElements = [
      this.scoreText,
      this.comboText,
      this.levelText,
      this.expBarBg,
      this.expBarFill,
      this.expValueText,
      ...this.hpBlossoms
    ].filter(Boolean);
    if (this.gameOverContainer) {
      uiElements.push(this.gameOverContainer);
    }

    // 메인 카메라는 UI 요소들을 무시(ignore)하여 월드만 흑백으로 렌더링
    this.cameras.main.ignore(uiElements);

    // 4) UI 전용 카메라를 최상위에 생성하여 인터페이스만 본래의 선명한 색상으로 렌더링
    if (!this.uiCamera) {
      this.uiCamera = this.cameras.add(0, 0, 480, 800);
      this.uiCamera.setBackgroundColor('rgba(0,0,0,0)');
    }

    // UI 카메라는 월드 오브젝트들을 모두 ignore (오직 UI 요소만 컬러로 렌더링)
    const worldObjects = this.children.list.filter(obj => !uiElements.includes(obj));
    this.uiCamera.ignore(worldObjects);
  }

  // 게임 오버 UI 연출 (수묵 암전, 패배 패널, 최종 점수, 최고 기록, 재출두 버튼)
  showGameOverUI() {
    const HIGH_SCORE_KEY = 'swordsling_highscore';
    const oldBest = parseInt(localStorage.getItem(HIGH_SCORE_KEY), 10) || 0;
    const isNewRecord = this.score > oldBest;
    const finalBest = Math.max(oldBest, this.score);
    if (isNewRecord) {
      localStorage.setItem(HIGH_SCORE_KEY, this.score.toString());
    }

    const cx = ARENA.x + ARENA.width / 2;
    const cy = ARENA.y + ARENA.height / 2;

    this.gameOverContainer = this.add.container(0, 0);
    this.gameOverContainer.setDepth(60);

    // 1) 수묵 암전 오버레이
    const overlay = this.add.graphics();
    overlay.fillStyle(0x0c0a08, 0.85);
    overlay.fillRect(ARENA.x, ARENA.y, ARENA.width, ARENA.height);
    this.gameOverContainer.add(overlay);

    // 2) 동양풍 옻칠 목재 패널
    const panelW = 320;
    const panelH = 340;
    const panelX = cx - panelW / 2;
    const panelY = cy - panelH / 2;

    const panelBg = this.add.graphics();
    // 목재 바탕
    panelBg.fillStyle(0x19130e, 0.98);
    panelBg.fillRect(panelX, panelY, panelW, panelH);

    // 황동/금도금 외곽 테두리
    panelBg.lineStyle(3, 0x9a7b3c, 1);
    panelBg.strokeRect(panelX, panelY, panelW, panelH);

    // 단청 주홍 안쪽 테두리
    panelBg.lineStyle(1.5, 0x8f2d24, 0.9);
    panelBg.strokeRect(panelX + 5, panelY + 5, panelW - 10, panelH - 10);

    // 네 모서리 금구 장식
    const cornerSize = 12;
    const corners = [
      [panelX, panelY],
      [panelX + panelW, panelY],
      [panelX, panelY + panelH],
      [panelX + panelW, panelY + panelH]
    ];
    panelBg.fillStyle(0xd4af37, 1);
    corners.forEach(([kx, ky]) => {
      panelBg.fillRect(kx - cornerSize / 2, ky - cornerSize / 2, cornerSize, cornerSize);
    });
    panelBg.fillStyle(0x19130e, 1);
    corners.forEach(([kx, ky]) => {
      panelBg.fillCircle(kx, ky, 2);
    });

    this.gameOverContainer.add(panelBg);

    // 3) 대형 한자 패배 타이틀
    const titleHanja = this.add.text(cx, cy - 105, '敗  北', {
      fontSize: '48px',
      fontStyle: 'bold',
      fontFamily: "'Song Myung', 'Noto Serif KR', serif",
      fill: '#ff3344',
      stroke: '#0c0a08',
      strokeThickness: 6
    }).setOrigin(0.5, 0.5);

    const titleHangul = this.add.text(cx, cy - 65, '―  패  배  ―', {
      fontSize: '16px',
      fontStyle: 'bold',
      fontFamily: "'Song Myung', 'Noto Serif KR', serif",
      fill: '#cbd5e0',
      stroke: '#0c0a08',
      strokeThickness: 3
    }).setOrigin(0.5, 0.5);

    // 구분선
    const divG = this.add.graphics();
    divG.lineStyle(1.5, 0x5a4231, 0.8);
    divG.lineBetween(cx - 100, cy - 42, cx + 100, cy - 42);

    // 4) 최종 득점
    const scoreLabel = this.add.text(cx, cy - 22, '최  종  득  점', {
      fontSize: '15px',
      fontFamily: "'Song Myung', 'Noto Serif KR', serif",
      fill: '#a0aec0',
      stroke: '#0c0a08',
      strokeThickness: 3
    }).setOrigin(0.5, 0.5);

    const scoreVal = this.add.text(cx, cy + 9, `${this.score.toLocaleString()} 점`, {
      fontSize: '32px',
      fontStyle: 'bold',
      fontFamily: "'Song Myung', 'Noto Serif KR', serif",
      fill: '#ffd700',
      stroke: '#0c0a08',
      strokeThickness: 5
    }).setOrigin(0.5, 0.5);

    // 5) 최고 기록
    const bestVal = this.add.text(cx, cy + 50, `최고 기록 : ${finalBest.toLocaleString()} 점`, {
      fontSize: '16px',
      fontFamily: "'Song Myung', 'Noto Serif KR', serif",
      fill: '#e2e8f0',
      stroke: '#0c0a08',
      strokeThickness: 3
    }).setOrigin(0.5, 0.5);

    this.gameOverContainer.add([titleHanja, titleHangul, divG, scoreLabel, scoreVal, bestVal]);

    if (isNewRecord && this.score > 0) {
      const newRec = this.add.text(cx, cy + 74, '★  최 고  기 록  경 신 !  ★', {
        fontSize: '15px',
        fontStyle: 'bold',
        fontFamily: "'Song Myung', 'Noto Serif KR', serif",
        fill: '#ff4d79',
        stroke: '#0c0a08',
        strokeThickness: 4
      }).setOrigin(0.5, 0.5);

      this.tweens.add({
        targets: newRec,
        scaleX: 1.08,
        scaleY: 1.08,
        duration: 400,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut'
      });
      this.gameOverContainer.add(newRec);
    }

    // 6) 재출두(再出頭) 버튼
    const btnY = cy + 118;
    const btnW = 180;
    const btnH = 50;

    const btnContainer = this.add.container(0, 0);
    const btnBg = this.add.graphics();
    const drawBtn = (bgColor, strokeColor, strokeWidth = 2.5) => {
      btnBg.clear();
      btnBg.fillStyle(bgColor, 1);
      btnBg.fillRect(cx - btnW / 2, btnY - btnH / 2, btnW, btnH);
      btnBg.lineStyle(strokeWidth, strokeColor, 1);
      btnBg.strokeRect(cx - btnW / 2, btnY - btnH / 2, btnW, btnH);
      btnBg.lineStyle(1, 0x8f2d24, 0.8);
      btnBg.strokeRect(cx - btnW / 2 + 3, btnY - btnH / 2 + 3, btnW - 6, btnH - 6);

      const cSize = 9;
      const bCorners = [
        [cx - btnW / 2, btnY - btnH / 2],
        [cx + btnW / 2, btnY - btnH / 2],
        [cx - btnW / 2, btnY + btnH / 2],
        [cx + btnW / 2, btnY + btnH / 2]
      ];
      btnBg.fillStyle(0xd4af37, 1);
      bCorners.forEach(([kx, ky]) => {
        btnBg.fillRect(kx - cSize / 2, ky - cSize / 2, cSize, cSize);
      });
    };
    drawBtn(0x2e1a12, 0xd4af37, 2.5);

    const btnText = this.add.text(cx, btnY - 7, '재    출    두', {
      fontSize: '22px',
      fontStyle: 'bold',
      fontFamily: "'Song Myung', 'Noto Serif KR', serif",
      fill: '#fef3c7',
      stroke: '#0c0a08',
      strokeThickness: 5
    }).setOrigin(0.5, 0.5);

    const btnSub = this.add.text(cx, btnY + 14, '―  再  出  頭  ·  다 시  도 전  ―', {
      fontSize: '11px',
      fontStyle: 'bold',
      fontFamily: "'Song Myung', 'Noto Serif KR', serif",
      fill: '#fbd38d',
      stroke: '#0c0a08',
      strokeThickness: 3
    }).setOrigin(0.5, 0.5);

    btnContainer.add([btnBg, btnText, btnSub]);

    const hitZone = this.add.zone(cx, btnY, btnW, btnH).setOrigin(0.5, 0.5).setInteractive({ useHandCursor: true });
    hitZone.on('pointerover', () => {
      drawBtn(0x4a2a1c, 0xffe082, 3);
      btnText.setScale(1.05);
      btnSub.setScale(1.05);
    });
    hitZone.on('pointerout', () => {
      drawBtn(0x2e1a12, 0xd4af37, 2.5);
      btnText.setScale(1.0);
      btnSub.setScale(1.0);
    });
    hitZone.on('pointerdown', () => {
      hitZone.disableInteractive();
      btnContainer.setVisible(false);

      // 재출두 버튼 클릭 즉시 흑백 해제하여 참격 이펙트 및 재시작이 원래 색상으로 진행
      this.clearGameOverGrayscale();

      // 재출두 버튼을 베는 일도양단 이펙트 후 재시작
      this.triggerButtonSlashEffect(cx, btnY, btnW, btnH, '재출두', () => {
        this.restartGame();
      });
    });

    this.gameOverContainer.add([btnContainer, hitZone]);

    // 팝업 부드러운 페이드인
    this.gameOverContainer.setAlpha(0);
    this.tweens.add({
      targets: this.gameOverContainer,
      alpha: 1,
      duration: 250,
      ease: 'Power2'
    });
  }

  // 패배 흑백 효과 및 UI 분리 해제 (단일 메인 카메라 복구)
  clearGameOverGrayscale() {
    if (this.grayscaleFx) {
      try {
        this.cameras.main.postFX.remove(this.grayscaleFx);
      } catch (e) {}
      this.grayscaleFx = null;
    }
    if (this.uiCamera) {
      try {
        this.cameras.remove(this.uiCamera);
      } catch (e) {}
      this.uiCamera = null;
    }
    this.children.list.forEach(obj => {
      obj.cameraFilter = 0;
    });
    this.player.clearTint();
    this.enemies.getChildren().forEach(e => {
      if (e.active) e.clearTint();
    });
  }

  // 게임 재시작 (상태, 플레이어, 체력 매화, 적 완전 초기화)
  restartGame() {
    if (this.gameOverContainer) {
      this.gameOverContainer.destroy();
      this.gameOverContainer = null;
    }

    // 흑백 효과 및 UI 카메라 완전 해제
    this.clearGameOverGrayscale();

    // 런 성장/문파 상태 레벨 0으로 완전 초기화
    this.resetRunGrowthState();

    this.isGameOver = false;
    this.hp = this.maxHp;
    this.score = 0;
    this.scoreText.setText('0');
    this.turnComboCount = 0;
    this.turnComboKillCount = 0;
    this.updateComboHUD();

    // 체력 배지 5개 모두 활성화(중립) 복구
    this.hpBlossoms.forEach(b => {
      b.setTexture(this.getHpTextureKey(true));
      b.setScale(0.82);
      b.setAlpha(1);
    });
    this.setHudVisible(false);

    // 플레이어 중앙 배치 및 물리 초기화
    const playerStartX = ARENA.x + ARENA.width / 2;
    const playerStartY = ARENA.y + ARENA.height / 2;
    this.player.setPosition(playerStartX, playerStartY);
    this.player.setVelocity(0, 0);
    this.player.setRotation(0);
    this.player.clearTint();
    this.player.body.setDrag(0.75);

    this.swordContainer.setPosition(playerStartX, playerStartY);
    this.swordContainer.setRotation(0);
    this.scabbard.setAlpha(1);
    this.blade.setVisible(false);
    this.blade.clearTint();

    // 기존 적 완전 소멸 및 초기 4마리 스폰
    this.enemies.getChildren().forEach(e => {
      if (e.swordContainer) e.swordContainer.destroy();
    });
    this.enemies.clear(true, true);

    // 필드 아이템 완전 초기화 및 방어막/보너스 리셋
    if (this.fieldItems) {
      this.fieldItems.getChildren().forEach(it => it.destroy());
      this.fieldItems.clear(true, true);
    }
    this.hasWindShield = false;
    if (this.windShieldGraphics) this.windShieldGraphics.clear();
    this.turnComboBonusGranted = false;

    this.spawnInitialEnemies();

    this.gameOverMusic.stop();
    this.gameMusic.play();
    this.enemyTurnLaunched = false;
    this.enemyTurnSettling = false;
    this.playerAttackedThisTurn = false;
    this.isDragging = false;
    this.isSlashing = false;
    this.isHitStopping = false;

    // 재출두 시에도 첫 턴 레벨 1 전환 및 문파 선택 진행
    this.time.delayedCall(260, () => {
      if (!this.isGameOver) {
        this.enterSectSelection();
      }
    });
  }

  // 피격 충격 스파크 이펙트
  createImpactSpark(x, y) {
    const spark = this.add.graphics();
    spark.setDepth(20);
    spark.lineStyle(2.5, 0xffd700, 1);
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2 + Phaser.Math.FloatBetween(-0.3, 0.3);
      spark.lineBetween(x, y, x + Math.cos(a) * 16, y + Math.sin(a) * 16);
    }
    this.tweens.add({
      targets: spark,
      alpha: 0,
      duration: 160,
      onComplete: () => spark.destroy()
    });
  }

  // 처치 위치에 선택 문파의 초식명 표기
  showSwordFormNotice(x, y, formIndex) {
    const forms = this.selectedSect === 'mudang' ? TAEGEUK_FORMS :
                  this.selectedSect === 'jongnam' ? JONGNAM_FORMS : SWORD_FORMS;
    const sect = SECT_DATA[this.selectedSect] || SECT_DATA.hwasan;
    const idx = Math.min(formIndex - 1, forms.length - 1);
    const form = forms[idx];

    let titleColor = sect.accentHex;
    let fontSize = '20px';
    let textStr = `${form.num}초식 ${form.name}`;

    if (form.num >= 24) {
      // 각 문파의 마지막 초식은 공통 극의 표기로 강조
      titleColor = sect.lightHex;
      fontSize = '28px';
      textStr = `★ ${sect.martialName} 극의 · ${form.name} ★`;
    } else if (form.num >= 17) {
      // 5단계 화경 (구 극의)
      fontSize = '25px';
    } else if (form.num >= 12) {
      // 4단계 난무
      fontSize = '23px';
    } else if (form.num >= 8) {
      // 3단계 중검
      fontSize = '22px';
    } else if (form.num >= 4) {
      // 2단계 쾌검
      fontSize = '21px';
    }

    const formText = this.add.text(x, y - 26, textStr, {
      fontSize: fontSize,
      fontStyle: 'bold',
      fontFamily: "'Song Myung', 'Noto Serif KR', serif",
      fill: titleColor,
      stroke: '#0c0a08',
      strokeThickness: 5
    });
    formText.setOrigin(0.5, 0.5);
    formText.setDepth(20);
    formText.setScale(0.65);

    // 1.3초 동안 서서히 떠오르며 여유 있게 페이드아웃
    this.tweens.add({
      targets: formText,
      y: y - 58,
      scaleX: 1.15,
      scaleY: 1.15,
      duration: 320,
      ease: 'Back.easeOut',
      onComplete: () => {
        this.tweens.add({
          targets: formText,
          y: y - 82,
          alpha: 0,
          duration: 980,
          ease: 'Power1',
          onComplete: () => formText.destroy()
        });
      }
    });
  }

  // 필드 전멸 시 잡은 적 수 기반 사자성어 2단 표기 (1.6초 지속)
  showAllClearNotice(killCount) {
    const cx = ARENA.x + ARENA.width / 2;
    const cy = ARENA.y + ARENA.height * 0.36;

    // 처치 수별 사자성어 결정
    let hanja = '一  閃';
    let hangul = '―  일  섬  ―';

    if (killCount >= 6) {
      // 6회 이상: 일망타진 (一網打盡) / 무쌍 (無雙)
      const isPick = Phaser.Math.Between(0, 1) === 0;
      hanja = isPick ? '一 網 打 盡' : '無  雙';
      hangul = isPick ? '―  일  망  타  진  ―' : '―  무  쌍  ―';
    } else if (killCount >= 4) {
      // 4~5회: 질풍노도 (疾風怒濤) / 파죽지세 (破竹之勢)
      const isPick = Phaser.Math.Between(0, 1) === 0;
      hanja = isPick ? '疾 風 怒 濤' : '破 竹 之 勢';
      hangul = isPick ? '―  질  풍  노  도  ―' : '―  파  죽  지  세  ―';
    } else {
      // 2~3회: 일섬 (一閃) / 연환 (連環)
      const isPick = Phaser.Math.Between(0, 1) === 0;
      hanja = isPick ? '一  閃' : '連  環';
      hangul = isPick ? '―  일  섬  ―' : '―  연  환  ―';
    }

    const container = this.add.container(cx, cy);
    container.setDepth(25);

    // 1행: 웅장한 대형 한자 표기 (Song Myung 서체)
    const hanjaText = this.add.text(0, -14, hanja, {
      fontSize: '46px',
      fontStyle: 'bold',
      fontFamily: "'Song Myung', 'Noto Serif KR', serif",
      fill: killCount >= 6 ? '#ff2a6d' : '#d4af37',
      stroke: '#0c0a08',
      strokeThickness: 6
    });
    hanjaText.setOrigin(0.5, 0.5);

    // 2행: 아래 줄에 단아하게 작은 한글 표기
    const hangulText = this.add.text(0, 26, hangul, {
      fontSize: '17px',
      fontStyle: 'bold',
      fontFamily: "'Song Myung', 'Noto Serif KR', serif",
      fill: '#f1f5f9',
      stroke: '#0c0a08',
      strokeThickness: 4
    });
    hangulText.setOrigin(0.5, 0.5);

    container.add([hanjaText, hangulText]);
    container.setScale(0.6);
    container.setAlpha(0);

    // 약 2.8초 동안 화면에 머물며 웅장하게 페이드아웃 (등장 380ms ➔ 화면 유지 1100ms ➔ 은은한 페이드아웃 1350ms)
    this.tweens.add({
      targets: container,
      scaleX: 1.12,
      scaleY: 1.12,
      alpha: 1,
      y: cy - 8,
      duration: 380,
      ease: 'Back.easeOut',
      onComplete: () => {
        this.time.delayedCall(1100, () => {
          this.tweens.add({
            targets: container,
            y: cy - 40,
            alpha: 0,
            scaleX: 1.02,
            scaleY: 1.02,
            duration: 1350,
            ease: 'Cubic.easeOut',
            onComplete: () => container.destroy()
          });
        });
      }
    });
  }

  // [화산파 전용] 이동 경로를 따라 은은하게 남는 매화 꽃길
  createBlossomTrail() {
    const moveAngle = Math.atan2(this.player.body.velocity.y, this.player.body.velocity.x);
    const backwardAngle = moveAngle + Math.PI;
    const perpAngle = moveAngle + Math.PI / 2;
    const count = this.turnComboCount >= 3 ? 2 : 1;

    for (let i = 0; i < count; i++) {
      const petalKey = Phaser.Math.RND.pick(
        this.turnComboCount >= 3
          ? ['petal_red', 'petal_pink', 'petal_white']
          : ['petal_pink', 'petal_white']
      );

      const lateralOffset = Phaser.Math.FloatBetween(-5.5, 5.5);
      const px = this.player.x + Math.cos(perpAngle) * lateralOffset;
      const py = this.player.y + Math.sin(perpAngle) * lateralOffset;

      const petal = this.add.sprite(px, py, petalKey);
      petal.setDepth(6);
      petal.setRotation(Phaser.Math.FloatBetween(0, Math.PI * 2));
      petal.setScale(Phaser.Math.FloatBetween(0.75, 1.05));
      petal.setAlpha(0.85);

      const driftDist = Phaser.Math.Between(6, 14);
      this.tweens.add({
        targets: petal,
        x: petal.x + Math.cos(backwardAngle) * driftDist,
        y: petal.y + Math.sin(backwardAngle) * driftDist,
        rotation: petal.rotation + Phaser.Math.FloatBetween(-0.8, 0.8),
        alpha: 0,
        scaleX: 0.4,
        scaleY: 0.4,
        duration: Phaser.Math.Between(750, 1100),
        ease: 'Sine.easeOut',
        onComplete: () => petal.destroy()
      });
    }
  }

  // [무당파·종남파 공용] 이동 좌표를 수집하고 잔상을 매 프레임 새로 그리는 함수
  updateSectTrail(isMoving, speed) {
    if (!this.sectTrailGraphics) return;
    const now = this.time.now;
    const maxAge = this.selectedSect === 'mudang' ? 420 : 560;

    if (isMoving && !this.isHitStopping && this.turnComboCount >= 1 && speed > 50) {
      const moveAngle = Math.atan2(this.player.body.velocity.y, this.player.body.velocity.x);

      if (!this.lastTrailSamplePos) {
        this.lastTrailSamplePos = { x: this.player.x, y: this.player.y };
        this.lastTrailSampleAngle = moveAngle;
        this.jongnamDistSinceStar = 0;
        this.sectTrailPoints.push({
          x: this.player.x,
          y: this.player.y,
          angle: moveAngle,
          time: now,
          isVertex: true,
          isStarNode: true
        });
      } else {
        const dist = Phaser.Math.Distance.Between(
          this.lastTrailSamplePos.x, this.lastTrailSamplePos.y,
          this.player.x, this.player.y
        );
        const angleDiff = Math.abs(Phaser.Math.Angle.Wrap(moveAngle - (this.lastTrailSampleAngle ?? moveAngle)));
        const bounced = angleDiff > 0.30;
        const minStep = this.selectedSect === 'mudang' ? 12 : 10;

        if (bounced || dist >= minStep) {
          this.jongnamDistSinceStar = (this.jongnamDistSinceStar || 0) + dist;
          const makeStarNode = this.selectedSect === 'jongnam' && (bounced || this.jongnamDistSinceStar >= 72);
          if (makeStarNode) {
            this.jongnamDistSinceStar = 0;
          }

          this.sectTrailPoints.push({
            x: this.player.x,
            y: this.player.y,
            angle: moveAngle,
            time: now,
            isVertex: bounced,
            isStarNode: makeStarNode
          });

          this.lastTrailSamplePos = { x: this.player.x, y: this.player.y };
          this.lastTrailSampleAngle = moveAngle;

          if (this.selectedSect === 'jongnam' && (bounced || Phaser.Math.Between(0, 2) === 0)) {
            this.spawnJongnamStardust(this.player.x, this.player.y, moveAngle);
          }
        }
      }
    } else if (!isMoving) {
      this.lastTrailSamplePos = null;
      this.jongnamDistSinceStar = 0;
    }

    this.sectTrailPoints = this.sectTrailPoints.filter(pt => now - pt.time < maxAge);
    this.sectTrailGraphics.clear();
    if (this.sectTrailPoints.length < 2) return;

    if (this.selectedSect === 'mudang') {
      this.drawMudangRibbon(now, maxAge);
    } else if (this.selectedSect === 'jongnam') {
      this.drawJongnamConstellationBeam(now, maxAge);
    }
  }

  // [무당파 전용] 먹색(음)과 백색(양)이 교차하며 꼬리로 갈수록 가늘어지는 태극 붓결
  drawMudangRibbon(now, maxAge) {
    const g = this.sectTrailGraphics;
    const pts = this.sectTrailPoints;
    const phaseBase = now * 0.012;

    for (let i = 1; i < pts.length; i++) {
      const p0 = pts[i - 1];
      const p1 = pts[i];
      const progress = i / (pts.length - 1);
      const life = Math.max(0, 1 - (now - p1.time) / maxAge);
      const taper = progress * life;
      if (taper <= 0.03) continue;

      const segAngle = Math.atan2(p1.y - p0.y, p1.x - p0.x);
      const perpX = -Math.sin(segAngle);
      const perpY = Math.cos(segAngle);

      const wave0 = Math.sin(phaseBase - (pts.length - (i - 1)) * 0.65) * 7.5 * ((i - 1) / (pts.length - 1));
      const wave1 = Math.sin(phaseBase - (pts.length - i) * 0.65) * 7.5 * progress;

      // ① 음(陰) 궤적: 짙은 먹색 수묵 붓결 + 옅은 회색 테두리
      g.lineStyle(5.5 * taper, 0x17191c, 0.72 * life);
      g.lineBetween(p0.x + perpX * wave0, p0.y + perpY * wave0, p1.x + perpX * wave1, p1.y + perpY * wave1);
      g.lineStyle(1.8 * taper, 0x9298a1, 0.55 * life);
      g.lineBetween(p0.x + perpX * wave0, p0.y + perpY * wave0, p1.x + perpX * wave1, p1.y + perpY * wave1);

      // ② 양(陽) 궤적: 반대편으로 감기는 온백색 기운
      g.lineStyle(3.2 * taper, 0xf2f1ec, 0.88 * life);
      g.lineBetween(p0.x - perpX * wave0, p0.y - perpY * wave0, p1.x - perpX * wave1, p1.y - perpY * wave1);
    }

    const head = pts[pts.length - 1];
    const headLife = Math.max(0, 1 - (now - head.time) / maxAge);
    g.fillStyle(0xb59b64, 0.85 * headLife);
    g.fillCircle(head.x, head.y, 2.6 * headLife);
  }

  // [종남파 전용] 꼬리 끝까지 매끄럽게 가늘어지는 은하수 검기 + 반짝이는 4각 별자리 마디
  drawJongnamConstellationBeam(now, maxAge) {
    const g = this.sectTrailGraphics;
    const pts = this.sectTrailPoints;

    // 1. 꼬리(0)에서 선두(1)로 갈수록 굵기가 자연스럽게 커지는 3중 은하수 광궤
    for (let i = 1; i < pts.length; i++) {
      const p0 = pts[i - 1];
      const p1 = pts[i];
      const progress = i / (pts.length - 1);
      const life = Math.max(0, 1 - (now - p1.time) / maxAge);
      const taper = Math.pow(progress, 0.85) * life;
      if (taper <= 0.02) continue;

      g.lineStyle(11 * taper, 0x1e3a8a, 0.24 * life);
      g.lineBetween(p0.x, p0.y, p1.x, p1.y);

      g.lineStyle(4.2 * taper, 0x3b82f6, 0.68 * life);
      g.lineBetween(p0.x, p0.y, p1.x, p1.y);

      g.lineStyle(1.4 * taper, 0xe4f0ff, 0.95 * life);
      g.lineBetween(p0.x, p0.y, p1.x, p1.y);
    }

    // 2. 별자리 마디(반사 꼭짓점 및 72px 간격 노드)에 4각 별빛 점등
    for (let i = 0; i < pts.length - 1; i++) {
      const pt = pts[i];
      if (!pt.isStarNode) continue;

      const progress = i / (pts.length - 1);
      const life = Math.max(0, 1 - (now - pt.time) / maxAge);
      const starScale = Math.min(1, progress * 1.8 + 0.15) * life;
      if (starScale <= 0.05) continue;

      const baseLen = pt.isVertex ? 8.5 : 5.5;
      const rLong = baseLen * starScale;
      const rShort = rLong * 0.24;

      g.fillStyle(0x3b82f6, 0.28 * starScale);
      g.fillCircle(pt.x, pt.y, rLong * 1.15);

      g.fillStyle(0xe4f0ff, 0.95 * starScale);
      g.fillPoints([
        { x: pt.x, y: pt.y - rLong },
        { x: pt.x + rShort, y: pt.y },
        { x: pt.x, y: pt.y + rLong },
        { x: pt.x - rShort, y: pt.y }
      ], true);
      g.fillPoints([
        { x: pt.x - rLong, y: pt.y },
        { x: pt.x, y: pt.y - rShort },
        { x: pt.x + rLong, y: pt.y },
        { x: pt.x, y: pt.y + rShort }
      ], true);
    }
  }

  // [종남파 전용] 검기 주변에 잔잔히 흩어져 사라지는 마름모 별가루
  spawnJongnamStardust(x, y, moveAngle) {
    const perpAngle = moveAngle + Math.PI / 2;
    const spread = Phaser.Math.FloatBetween(-8, 8);
    const sx = x + Math.cos(perpAngle) * spread;
    const sy = y + Math.sin(perpAngle) * spread;

    const size = Phaser.Math.FloatBetween(2, 3.4);
    const color = Phaser.Math.RND.pick([0xe4f0ff, 0x93c5fd]);
    const speck = this.add.rectangle(sx, sy, size, size, color, 0.9);
    speck.setDepth(6);
    speck.setRotation(Math.PI / 4);

    const driftAngle = moveAngle + Math.PI + Phaser.Math.FloatBetween(-0.5, 0.5);
    const driftDist = Phaser.Math.FloatBetween(6, 14);

    this.tweens.add({
      targets: speck,
      x: sx + Math.cos(driftAngle) * driftDist,
      y: sy + Math.sin(driftAngle) * driftDist,
      alpha: 0,
      scaleX: 0.2,
      scaleY: 0.2,
      duration: Phaser.Math.Between(360, 520),
      ease: 'Sine.easeOut',
      onComplete: () => speck.destroy()
    });
  }

  // 화려한 적 처치 연출
  triggerEnemyDeathEffects(enemy, hitAngle) {
    const ex = enemy.x;
    const ey = enemy.y;
    const sectId = this.selectedSect;
    const sect = SECT_DATA[sectId] || SECT_DATA.hwasan;

    enemy.setVisible(false);
    if (enemy.swordContainer) enemy.swordContainer.setVisible(false);

    // 1) 일도양단 절단 조각 분리 연출
    const cutNormal = hitAngle + Math.PI / 2;
    const splitDist = 28;

    for (let dir of [-1, 1]) {
      const slicePiece = this.add.graphics();
      slicePiece.setPosition(ex, ey);
      slicePiece.setDepth(14);

      slicePiece.fillStyle(0x13171d, 1);
      const startA = cutNormal + (dir === 1 ? 0 : Math.PI);
      const endA = cutNormal + (dir === 1 ? Math.PI : Math.PI * 2);
      slicePiece.beginPath();
      slicePiece.moveTo(0, 0);
      slicePiece.arc(0, 0, 20, startA, endA, false);
      slicePiece.closePath();
      slicePiece.fillPath();

      slicePiece.lineStyle(2, sect.accentColor, 1);
      slicePiece.lineBetween(
        Math.cos(cutNormal) * -18, Math.sin(cutNormal) * -18,
        Math.cos(cutNormal) * 18, Math.sin(cutNormal) * 18
      );

      const targetX = ex + Math.cos(cutNormal) * dir * splitDist;
      const targetY = ey + Math.sin(cutNormal) * dir * splitDist;

      this.tweens.add({
        targets: slicePiece,
        x: targetX,
        y: targetY,
        rotation: dir * 0.8,
        alpha: 0,
        scaleX: 0.5,
        scaleY: 0.5,
        duration: 240,
        ease: 'Cubic.easeOut',
        onComplete: () => slicePiece.destroy()
      });
    }

    // 2) 화산 전용 처치 꽃잎. 다른 문파는 꽃잎 텍스처를 사용하지 않는다.
    if (sectId === 'hwasan') {
      for (let i = 0; i < 3; i++) {
        const petalKey = Phaser.Math.RND.pick(['petal_pink', 'petal_red', 'petal_white']);
        const petal = this.add.sprite(ex, ey, petalKey);
        petal.setDepth(16);
        petal.setRotation(Phaser.Math.FloatBetween(0, Math.PI * 2));
        petal.setScale(Phaser.Math.FloatBetween(0.8, 1.25));
        const pAngle = hitAngle + (i - 1) * 0.24 + Phaser.Math.FloatBetween(-0.12, 0.12);
        const pDist = Phaser.Math.Between(35, 85);
        this.tweens.add({
          targets: petal,
          x: ex + Math.cos(pAngle) * pDist,
          y: ey + Math.sin(pAngle) * pDist,
          rotation: petal.rotation + Phaser.Math.FloatBetween(-2, 2),
          alpha: 0,
          scaleX: 0.4,
          scaleY: 0.4,
          duration: Phaser.Math.Between(450, 650),
          ease: 'Cubic.easeOut',
          onComplete: () => petal.destroy()
        });
      }
    }

    // 3) 수묵 잉크 파열 방울 (먹물 튀김)
    const particleG = this.add.graphics();
    particleG.setDepth(16);

    const particles = [];
    for (let i = 0; i < 5; i++) {
      const pAngle = (i * Math.PI * 2) / 5 + Phaser.Math.FloatBetween(-0.25, 0.25);
      const pSpeed = Phaser.Math.Between(50, 130);
      particles.push({
        x: ex,
        y: ey,
        vx: Math.cos(pAngle) * pSpeed,
        vy: Math.sin(pAngle) * pSpeed,
        color: sectId === 'mudang' ? 0xd1d5db : sectId === 'jongnam' ? 0x60a5fa : 0x0c0a08,
        radius: Phaser.Math.FloatBetween(2.5, 4.2),
        alpha: 1
      });
    }

    this.tweens.addCounter({
      from: 0,
      to: 1,
      duration: 280,
      onUpdate: (tween) => {
        const t = tween.getValue();
        particleG.clear();
        particles.forEach(p => {
          const curX = p.x + p.vx * t * 0.8;
          const curY = p.y + p.vy * t * 0.8;
          particleG.fillStyle(p.color, (1 - t) * p.alpha);
          particleG.fillCircle(curX, curY, p.radius * (1 - t * 0.4));
        });
      },
      onComplete: () => particleG.destroy()
    });

    // 티어별 검흔이 도드라지도록 공통 십자 참격은 작은 충격 섬광으로 대체
    this.createImpactSpark(ex, ey);

    this.cameras.main.shake(80, 0.006);

    this.time.delayedCall(240, () => {
      if (enemy.swordContainer) enemy.swordContainer.destroy();
      enemy.destroy();
    });
  }

  // 적 턴 시작
  startEnemyTurn() {
    if (this.isGameOver) return;
    this.player.body.setDrag(0.75);
    this.playerAttackedThisTurn = false;
    this.enemyTurnLaunched = false;
    this.enemyTurnSettling = false;

    const livingEnemies = this.enemies.getChildren().filter(e => e.isAlive);

    // 이번 턴 적들의 플레이어 피격 상태 초기화 (동일 턴 적당 1회 피격 제한)
    livingEnemies.forEach(e => {
      e.hasHitPlayerThisTurn = false;
      if (e.body) e.body.setDrag(0.85);
      if (e.behavior === 'rusher') {
        const tellAngle = Phaser.Math.Angle.Between(e.x, e.y, this.player.x, this.player.y);
        e.setRotation(tellAngle);
        if (e.swordContainer) e.swordContainer.setRotation(tellAngle);
      }
    });

    if (livingEnemies.length === 0) {
      this.sectPassiveReady = false;
      this.time.delayedCall(300, () => {
        if (!this.isGameOver) {
          this.spawnNewEnemiesAndStartPlayerTurn();
        }
      });
      return;
    }

    // 250ms 기모으기 후 적 일제 돌진
    this.time.delayedCall(250, () => {
      if (this.isGameOver) return;
      this.enemyTurnLaunched = true;
      this.enemyLaunchTime = this.time.now;

      livingEnemies.forEach(e => {
        if (!e.active || !e.body || !e.isAlive) return;

        const pattern = Phaser.Math.Between(1, 3);
        let launchAngle = 0;
        let launchSpeed = 370;

        const directAngle = Phaser.Math.Angle.Between(e.x, e.y, this.player.x, this.player.y);

        if (e.behavior === 'armored') {
          launchAngle = directAngle;
          launchSpeed = Phaser.Math.Between(270, 320);
        } else if (e.behavior === 'rusher') {
          launchAngle = directAngle;
          launchSpeed = Phaser.Math.Between(500, 560);
        } else if (pattern === 1) {
          launchAngle = directAngle;
          launchSpeed = Phaser.Math.Between(360, 420);
        } else if (pattern === 2) {
          const offsetSign = Phaser.Math.RND.pick([1, -1]);
          const angleOffset = Phaser.Math.FloatBetween(1.2, 2.1);
          launchAngle = directAngle + offsetSign * angleOffset;
          launchSpeed = Phaser.Math.Between(320, 380);
        } else {
          launchAngle = this.calculateRicochetAngle(e.x, e.y);
          launchSpeed = Phaser.Math.Between(460, 530);
        }

        e.setRotation(launchAngle);
        if (e.swordContainer) e.swordContainer.setRotation(launchAngle);
        e.setVelocity(Math.cos(launchAngle) * launchSpeed, Math.sin(launchAngle) * launchSpeed);
      });
    });
  }

  // 벽으로 튕겨서 플레이어에게 도탄되는 반사 각도 계산
  calculateRicochetAngle(ex, ey) {
    const px = this.player.x;
    const py = this.player.y;

    const mirrorTargets = [
      { x: 2 * ARENA.x - px, y: py },
      { x: 2 * (ARENA.x + ARENA.width) - px, y: py },
      { x: px, y: 2 * ARENA.y - py },
      { x: px, y: 2 * (ARENA.y + ARENA.height) - py }
    ];

    const validTargets = [];
    if (ex > ARENA.x + 40) validTargets.push(mirrorTargets[0]);
    if (ex < ARENA.x + ARENA.width - 40) validTargets.push(mirrorTargets[1]);
    if (ey > ARENA.y + 40) validTargets.push(mirrorTargets[2]);
    if (ey < ARENA.y + ARENA.height - 40) validTargets.push(mirrorTargets[3]);

    const selectedTarget = Phaser.Math.RND.pick(validTargets.length > 0 ? validTargets : mirrorTargets);
    return Phaser.Math.Angle.Between(ex, ey, selectedTarget.x, selectedTarget.y);
  }

  // 적들과 캐릭터가 전부 정지한 후 적과 캐릭터 위치를 고려해 새 적 생성 및 플레이어 턴 전환
  spawnNewEnemiesAndStartPlayerTurn() {
    if (this.isGameOver) return;
    this.sectPassiveReady = false;
    this.turnState = 'RESPAWN';
    this.turnComboBonusGranted = false;
    this.player.clearTint();
    this.blade.clearTint();
    this.player.body.setDrag(0.75);

    // 먹은 턴 ~ 적 턴까지 유지된 바람 방어막이 아직 남아있다면 새 플레이어 턴 시작 시 소멸
    if (this.hasWindShield) {
      this.hasWindShield = false;
      if (this.windShieldGraphics) this.windShieldGraphics.clear();
      this.showFloatNotice(this.player.x, this.player.y - 30, '바람 소멸', '#a7f3d0', 700);
    }

    const MAX_ENEMIES = 8;
    const currentLiving = this.enemies.getChildren().filter(e => e.isAlive);
    const livingCount = currentLiving.length;

    const newlySpawnedPositions = [];

    // 현재 화면에 8마리 이상 존재할 경우 추가적인 적 생산을 하지 않음
    if (livingCount < MAX_ENEMIES) {
      const spawnRoll = Phaser.Math.Between(3, 5);
      const actualSpawnCount = Math.min(spawnRoll, MAX_ENEMIES - livingCount);

      for (let i = 0; i < actualSpawnCount; i++) {
        const pos = this.getRandomSpawnPosition(newlySpawnedPositions);
        newlySpawnedPositions.push(pos);
        this.createEnemy(pos.x, pos.y, this.rollEnemyConfig());
      }
    }

    // 새 적 생성 완료 후(스케일 등장 250ms) 대기 중인 레벨업이 있으면 일괄 순차 선택, 없으면 캐릭터 턴으로 전환
    this.time.delayedCall(280, () => {
      if (!this.isGameOver) {
        if (this.pendingLevelUps > 0) {
          this.openNextLevelUpChoice();
        } else {
          this.turnState = 'PLAYER_INPUT';
          this.trySpawnTurnItem();
        }
      }
    });
  }

  // 플레이어와 적들의 위치를 모두 고려하여 안전 거리가 확보된 랜덤 좌표 탐색
  getRandomSpawnPosition(existingPositions = []) {
    const padding = 55;
    const minPlayerDist = 110;
    const minEnemyDist = 65;
    const livingEnemies = this.enemies.getChildren().filter(e => e.isAlive);

    let bestX = 0;
    let bestY = 0;
    let found = false;

    for (let attempt = 0; attempt < 35; attempt++) {
      const x = Phaser.Math.Between(ARENA.x + padding, ARENA.x + ARENA.width - padding);
      const y = Phaser.Math.Between(ARENA.y + padding, ARENA.y + ARENA.height - padding);

      // 1) 플레이어와의 거리 검사
      const distToPlayer = Phaser.Math.Distance.Between(x, y, this.player.x, this.player.y);
      if (distToPlayer < minPlayerDist) continue;

      // 2) 필드에 존재하는 기존 살아있는 적들과의 거리 검사
      const tooCloseToEnemy = livingEnemies.some(e => {
        return Phaser.Math.Distance.Between(x, y, e.x, e.y) < minEnemyDist;
      });
      if (tooCloseToEnemy) continue;

      // 3) 이번 스폰 턴에 이미 배치된 신규 적들과의 거리 검사
      const tooCloseToNew = existingPositions.some(pos => {
        return Phaser.Math.Distance.Between(x, y, pos.x, pos.y) < minEnemyDist;
      });
      if (tooCloseToNew) continue;

      bestX = x;
      bestY = y;
      found = true;
      break;
    }

    if (!found) {
      bestX = Phaser.Math.Between(ARENA.x + padding, ARENA.x + ARENA.width - padding);
      bestY = Phaser.Math.Between(ARENA.y + padding, ARENA.y + ARENA.height - padding);
    }

    return { x: bestX, y: bestY };
  }

  // 문파 기술별 공격 검흔 및 타격 수를 시각적으로 표시
  drawSectAttackEffect(skill, angle, targetX, targetY, targets = null) {
    this.playTechniqueSfx(skill);
    const g = this.add.graphics();
    g.setDepth(16);

    const hits = Math.max(1, skill.hits || 1);
    const skillId = skill.id || '';
    const dx = targetX - this.player.x;
    const dy = targetY - this.player.y;
    const length = Math.max(1, Math.hypot(dx, dy));
    const normalX = -dy / length;
    const normalY = dx / length;
    const addImpactFlash = (x, y, primary, secondary, scale = 1) => {
      const flash = this.add.graphics().setPosition(x, y).setDepth(18).setScale(0.3);
      flash.lineStyle(5, primary, 0.52);
      flash.strokeCircle(0, 0, 13 * scale);
      flash.lineStyle(2.2, secondary, 1);
      flash.strokeCircle(0, 0, 19 * scale);
      flash.fillStyle(0xffffff, 0.95);
      flash.fillCircle(0, 0, 3.5 * scale);
      for (let i = 0; i < 8; i++) {
        const rayAngle = (i * Math.PI) / 4;
        flash.lineStyle(i % 2 === 0 ? 2 : 1.2, secondary, 0.95);
        flash.lineBetween(
          Math.cos(rayAngle) * 7 * scale,
          Math.sin(rayAngle) * 7 * scale,
          Math.cos(rayAngle) * (25 + (i % 3) * 4) * scale,
          Math.sin(rayAngle) * (25 + (i % 3) * 4) * scale
        );
      }
      this.tweens.add({ targets: flash, scaleX: 1.2 * scale, scaleY: 1.2 * scale, alpha: 0, duration: 320, onComplete: () => flash.destroy() });
    };
    const addSparkBurst = (x, y, colors, count = 7, distance = 34) => {
      for (let i = 0; i < count; i++) {
        const spark = this.add.circle(x, y, Phaser.Math.FloatBetween(1.8, 3.3), colors[i % colors.length], 1).setDepth(19);
        const sparkAngle = Phaser.Math.FloatBetween(0, Math.PI * 2);
        const travel = Phaser.Math.FloatBetween(distance * 0.55, distance);
        this.tweens.add({
          targets: spark,
          x: x + Math.cos(sparkAngle) * travel,
          y: y + Math.sin(sparkAngle) * travel,
          alpha: 0,
          scale: 0.25,
          duration: Phaser.Math.Between(260, 420),
          ease: 'Cubic.easeOut',
          onComplete: () => spark.destroy()
        });
      }
    };

    if (skill.sect === 'hwasan') {
      // 화산은 보이는 검흔 하나마다 실제 내구도 1타를 적용한다.
      for (let i = 0; i < hits; i++) {
        const slashAngle = skillId === 'hwasan_atk_2'
          ? angle + (i === 0 ? -Math.PI / 4 : Math.PI / 4)
          : skillId === 'hwasan_atk_3'
            ? angle + Math.PI / 2 + (i - (hits - 1) / 2) * 0.48
            : skillId === 'hwasan_atk_4'
              ? angle + Math.PI / 2 + (i - (hits - 1) / 2) * 0.38
              : angle + Math.PI / 2;
        const halfLength = skillId === 'hwasan_atk_3' ? 50 : skillId === 'hwasan_atk_4' ? 43 : 38;
        const sx = Math.cos(slashAngle) * halfLength;
        const sy = Math.sin(slashAngle) * halfLength;
        g.lineStyle(skillId === 'hwasan_atk_4' ? 11 : 8, 0xc91834, 0.58);
        g.lineBetween(targetX - sx, targetY - sy, targetX + sx, targetY + sy);
        g.lineStyle(skillId === 'hwasan_atk_3' ? 4.5 : 3.5, 0xff7096, 1);
        g.lineBetween(targetX - sx, targetY - sy, targetX + sx, targetY + sy);
        g.lineStyle(1.2, 0xffe6ee, 1);
        g.lineBetween(targetX - sx, targetY - sy, targetX + sx, targetY + sy);
      }

      const petalCount = skillId === 'hwasan_atk_4' ? 7 : skillId === 'hwasan_atk_3' ? 5 : 3;
      for (let i = 0; i < petalCount; i++) {
        const petal = this.add.sprite(targetX, targetY, ['petal_red', 'petal_pink', 'petal_white'][i % 3]);
        petal.setDepth(17);
        petal.setScale(skillId === 'hwasan_atk_4' ? 1.05 : 0.8);
        const petalAngle = skillId === 'hwasan_atk_4'
          ? (i * Math.PI * 2) / petalCount
          : angle + (i - (petalCount - 1) / 2) * 0.75;
        this.tweens.add({
          targets: petal,
          x: targetX + Math.cos(petalAngle) * (skillId === 'hwasan_atk_4' ? 52 : 36),
          y: targetY + Math.sin(petalAngle) * (skillId === 'hwasan_atk_4' ? 52 : 36),
          rotation: Phaser.Math.FloatBetween(-2, 2),
          alpha: 0,
          duration: skillId === 'hwasan_atk_4' ? 430 : 300,
          onComplete: () => petal.destroy()
        });
      }
      addImpactFlash(targetX, targetY, 0xc91834, 0xffe6ee, skillId === 'hwasan_atk_4' ? 1.35 : 1);
      addSparkBurst(targetX, targetY, [0xff7096, 0xffe6ee, 0xc91834], skillId === 'hwasan_atk_4' ? 12 : 7, 42);
    } else if (skill.sect === 'mudang') {
      // 무당의 곡선 검로는 직접 충돌점에서 이웃 적으로 이어진다.
      const route = (targets || [{ x: targetX, y: targetY }]).filter(target => target?.active);
      let fromX = this.player.x;
      let fromY = this.player.y;
      route.forEach((target, routeIndex) => {
        const toX = target.x;
        const toY = target.y;
        const routeDX = toX - fromX;
        const routeDY = toY - fromY;
        const routeLength = Math.max(1, Math.hypot(routeDX, routeDY));
        const routeNormalX = -routeDY / routeLength;
        const routeNormalY = routeDX / routeLength;
        const curveSide = skill.effectType === 'mudang_homing' ? 30 : 20;
        const controlX = (fromX + toX) / 2 + routeNormalX * curveSide;
        const controlY = (fromY + toY) / 2 + routeNormalY * curveSide;
        const drawCurve = (lineWidth, color, alpha, offset) => {
          g.lineStyle(lineWidth, color, alpha);
          g.beginPath();
          g.moveTo(fromX, fromY);
          for (let step = 1; step <= 14; step++) {
            const t = step / 14;
            const inv = 1 - t;
            const px = inv * inv * fromX + 2 * inv * t * (controlX + routeNormalX * offset) + t * t * toX;
            const py = inv * inv * fromY + 2 * inv * t * (controlY + routeNormalY * offset) + t * t * toY;
            g.lineTo(px, py);
          }
          g.strokePath();
        };

        for (let i = 0; i < hits; i++) {
          const offset = (i - (hits - 1) / 2) * 7;
          drawCurve(7, 0x17191c, 0.42, offset);
          drawCurve(2.4, (routeIndex + i) % 2 === 0 ? 0xf2f1ec : 0x9298a1, 0.96, offset);
        }
        g.lineStyle(1.5, 0xb59b64, 0.9);
        g.strokeCircle(toX, toY, 9);
        if (skillId === 'mudang_atk_1') {
          // 태극초세: 맞물리는 흑백 반원 궤적
          g.lineStyle(4, 0xf2f1ec, 0.94);
          g.beginPath();
          g.arc(toX, toY, 16, -2.6, 0.25, false);
          g.strokePath();
          g.lineStyle(3, 0x17191c, 0.95);
          g.beginPath();
          g.arc(toX, toY, 16, 0.55, 3.4, false);
          g.strokePath();
          g.lineStyle(1.3, 0xb59b64, 0.95);
          g.strokeCircle(toX, toY, 22);
          addImpactFlash(toX, toY, 0x9298a1, 0xf2f1ec, 0.82);
        } else if (skillId === 'mudang_atk_2') {
          // 삼환투월: 서로 다른 중심을 도는 세 개의 추적 고리
          [0, 1, 2].forEach(ring => {
            const offset = ring - 1;
            g.lineStyle(2.4 - ring * 0.35, ring === 1 ? 0xb59b64 : 0xf2f1ec, 0.9);
            g.beginPath();
            g.arc(toX + offset * 4, toY - offset * 2, 8 + ring * 4, -2.4 + ring * 0.35, 1.7 + ring * 0.4, false);
            g.strokePath();
          });
          addSparkBurst(toX, toY, [0xf2f1ec, 0xb59b64, 0x9298a1], 6, 26);
        } else if (skillId === 'mudang_atk_3') {
          // 좌우란소: 양옆으로 벌어지는 좌우 쌍곡선
          [-1, 1].forEach(side => {
            g.lineStyle(3.2, 0x17191c, 0.55);
            g.beginPath();
            g.arc(toX, toY, 25, side < 0 ? -2.8 : 0.2, side < 0 ? -0.15 : 2.95, false);
            g.strokePath();
            g.lineStyle(1.8, side < 0 ? 0xf2f1ec : 0x9298a1, 0.98);
            g.beginPath();
            g.arc(toX, toY, 25, side < 0 ? -2.8 : 0.2, side < 0 ? -0.15 : 2.95, false);
            g.strokePath();
          });
          addSparkBurst(toX, toY, [0xf2f1ec, 0x9298a1], 8, 32);
        } else if (skillId === 'mudang_atk_4') {
          // 합태극: 두 겹의 큰 원호가 중앙으로 수렴
          [17, 25, 33].forEach((radius, index) => {
            g.lineStyle(index === 1 ? 3.4 : 2, index === 1 ? 0xb59b64 : 0xf2f1ec, 0.92);
            g.beginPath();
            g.arc(toX, toY, radius, -2.9 + index * 0.12, 2.9 - index * 0.12, false);
            g.strokePath();
          });
          addImpactFlash(toX, toY, 0xb59b64, 0xf2f1ec, 1.05);
          addSparkBurst(toX, toY, [0xf2f1ec, 0xb59b64, 0x17191c], 10, 40);
        }
        fromX = toX;
        fromY = toY;
      });
    } else if (skill.effectType === 'jongnam_mark') {
      // 표식 기술은 적 주위에 별자리를 새겨 관통 광선과 구분한다.
      const meteorCount = skillId === 'jongnam_atk_4' ? hits : 1;
      for (let i = 0; i < meteorCount; i++) {
        const offset = (i - (meteorCount - 1) / 2) * 9;
        const startX = this.player.x + normalX * offset;
        const startY = this.player.y + normalY * offset;
        const endX = targetX + normalX * offset * 0.5;
        const endY = targetY + normalY * offset * 0.5;
        g.lineStyle(8, 0x1e3a8a, 0.42);
        g.lineBetween(startX, startY, endX, endY);
        g.lineStyle(2.8, 0x60a5fa, 1);
        g.lineBetween(startX, startY, endX, endY);
        g.lineStyle(1.1, 0xffffff, 1);
        g.lineBetween(startX, startY, endX, endY);
        if (skillId === 'jongnam_atk_4') {
          const tailX = startX + (endX - startX) * 0.72;
          const tailY = startY + (endY - startY) * 0.72;
          g.lineStyle(2, 0x7dd3fc, 0.9);
          g.lineBetween(tailX + normalX * 5, tailY + normalY * 5, endX, endY);
        }
      }

      const constellation = [[-14, -7], [-7, -15], [3, -10], [14, -3], [8, 10], [-3, 15], [-13, 7]];
      const links = [[0, 1], [1, 2], [2, 4], [4, 3], [4, 5], [5, 6], [6, 0]];
      const constellationAngle = Phaser.Math.FloatBetween(-0.35, 0.35);
      const starPoints = constellation.map(([ox, oy]) => ({
        x: targetX + ox * Math.cos(constellationAngle) - oy * Math.sin(constellationAngle),
        y: targetY + ox * Math.sin(constellationAngle) + oy * Math.cos(constellationAngle)
      }));
      g.lineStyle(5, 0x1e3a8a, 0.55);
      links.forEach(([from, to]) => g.lineBetween(starPoints[from].x, starPoints[from].y, starPoints[to].x, starPoints[to].y));
      g.lineStyle(1.7, 0x93c5fd, 1);
      links.forEach(([from, to]) => g.lineBetween(starPoints[from].x, starPoints[from].y, starPoints[to].x, starPoints[to].y));
      starPoints.forEach((point, index) => {
        g.fillStyle(0xe4f0ff, 1);
        g.fillCircle(point.x, point.y, index === 2 ? 3.5 : 2.3);
      });
      g.lineStyle(2, 0x60a5fa, 0.9);
      g.strokeCircle(targetX, targetY, 23);
      addImpactFlash(targetX, targetY, 0x3478d4, 0xe4f0ff, skillId === 'jongnam_atk_4' ? 1.15 : 0.9);
      addSparkBurst(targetX, targetY, [0x60a5fa, 0xe4f0ff, 0x7dd3fc], skillId === 'jongnam_atk_4' ? 11 : 7, 38);
    } else {
      // 직선 검기는 천하앙시, 넓게 가르는 천하횡단을 폭과 별빛으로 구분한다.
      const beamEndX = this.player.x + Math.cos(angle) * 390;
      const beamEndY = this.player.y + Math.sin(angle) * 390;
      const isWideBeam = skillId === 'jongnam_atk_3';
      for (let i = 0; i < hits; i++) {
        const offset = (i - (hits - 1) / 2) * (isWideBeam ? 9 : 5);
        const startX = this.player.x + normalX * offset;
        const startY = this.player.y + normalY * offset;
        const endX = beamEndX + normalX * offset;
        const endY = beamEndY + normalY * offset;
        g.lineStyle(isWideBeam ? 16 : 10, 0x1e3a8a, 0.42);
        g.lineBetween(startX, startY, endX, endY);
        g.lineStyle(isWideBeam ? 5 : 3.5, isWideBeam ? 0x60a5fa : 0x3478d4, 1);
        g.lineBetween(startX, startY, endX, endY);
        g.lineStyle(1.5, 0xffffff, 1);
        g.lineBetween(startX, startY, endX, endY);
      }
      [0.22, 0.48, 0.73].forEach((progress, index) => {
        const starX = this.player.x + dx * progress;
        const starY = this.player.y + dy * progress;
        g.fillStyle(index === 1 ? 0xffffff : 0x93c5fd, 1);
        g.fillCircle(starX, starY, index === 1 ? 3 : 2);
        g.lineStyle(1, 0xe4f0ff, 0.9);
        g.lineBetween(starX - 5, starY, starX + 5, starY);
        g.lineBetween(starX, starY - 5, starX, starY + 5);
      });
      g.fillStyle(0xffffff, 1);
      g.fillCircle(targetX, targetY, 4);
      g.lineStyle(2, 0x60a5fa, 0.95);
      g.strokeCircle(targetX, targetY, isWideBeam ? 17 : 11);
      (targets || []).forEach(target => {
        if (target === targets?.[0]) return;
        g.fillStyle(0xe4f0ff, 0.98);
        g.fillCircle(target.x, target.y, 3);
        g.lineStyle(1.5, 0x60a5fa, 0.9);
        g.strokeCircle(target.x, target.y, 10);
      });
      addImpactFlash(targetX, targetY, 0x3478d4, 0xe4f0ff, isWideBeam ? 1.2 : 0.9);
      addSparkBurst(targetX, targetY, [0x60a5fa, 0xe4f0ff, 0x7dd3fc], isWideBeam ? 10 : 6, 40);
    }

    this.tweens.add({
      targets: g,
      alpha: 0,
      duration: skill.sect === 'jongnam' ? 330 : skill.sect === 'hwasan' ? 300 : 340,
      onComplete: () => g.destroy()
    });
  }

  // 6단계 경지별 발도 베기 모션 및 참격 연출 (24초식 매화만리향은 6단계 궁극의 극의)
  triggerSlash(targetAngle, comboCount, targetX, targetY, skill = null, targets = null) {
    this.isSlashing = true;
    this.scabbard.setAlpha(0.35);
    this.blade.setVisible(true);
    this.blade.setFlipY(true);
    this.blade.setPosition(15, 16);
    this.blade.setRotation(0);

    // 경지(Tier) 판정:
    // Tier 1: 1~3초식 (기검 - 쾌속 일선 참격)
    // Tier 2: 4~7초식 (쾌검 - X자 나비 교차 2연참)
    // Tier 3: 8~11초식 (중검 - 3중 부채꼴 파동 검기)
    // Tier 4: 12~16초식 (난무 - 360도 전방위 회전 참격)
    // Tier 5: 17~23초식 (화경 - 순간 암전 & 진공 대일섬)
    // Tier 6: 24초식+ (극의 - 궁극의 천지개벽 진공 만리참)
    const tier = comboCount >= 24 ? 6 :
                 comboCount >= 17 ? 5 :
                 comboCount >= 12 ? 4 :
                 comboCount >= 8  ? 3 :
                 comboCount >= 4  ? 2 : 1;

    // 선택 문파의 기술 이펙트 사용. 선택 전에는 기존 공통 연참 이펙트 사용
    if (this.selectedSect) {
      const sectSkill = skill || { sect: this.selectedSect, hits: 1, effectType: '' };
      this.drawSectAttackEffect(sectSkill, targetAngle, targetX, targetY, targets);
    } else {
      this.drawSlashByTier(targetAngle, tier, targetX, targetY);
    }

    // 환도 칼날 스윙 모션 차별화
    let swingTargetRot = -Math.PI * 0.6;
    let swingDuration = 100;

    if (tier === 2) {
      swingTargetRot = -Math.PI * 0.5;
      swingDuration = 42;
    } else if (tier === 3) {
      swingTargetRot = -Math.PI * 0.95;
      swingDuration = 115;
    } else if (tier === 4) {
      swingTargetRot = -Math.PI * 2.0;
      swingDuration = 140;
    } else if (tier === 5) {
      swingTargetRot = -Math.PI * 1.3;
      swingDuration = 80;
    } else if (tier === 6) {
      // 6단계 극의: 전신 회전 섬광 일격
      swingTargetRot = -Math.PI * 2.5;
      swingDuration = 160;
    }

    this.tweens.killTweensOf(this.blade);
    const returnBlade = () => {
      this.tweens.add({
        targets: this.blade,
        x: 15,
        y: 16,
        rotation: 0,
        duration: 90,
        ease: 'Power1',
        onComplete: () => {
          this.blade.setVisible(false);
          this.blade.setFlipY(false);
          this.scabbard.setAlpha(1);
          this.isSlashing = false;
        }
      });
    };

    this.tweens.add({
      targets: this.blade,
      x: 28,
      y: 4,
      rotation: swingTargetRot,
      duration: swingDuration,
      ease: (tier === 4 || tier === 6) ? 'Linear' : 'Cubic.easeOut',
      onComplete: () => {
        if (tier === 2) {
          this.blade.setRotation(Math.PI * 0.5);
          this.tweens.add({
            targets: this.blade,
            rotation: -Math.PI * 0.5,
            duration: 43,
            ease: 'Cubic.easeOut',
            onComplete: returnBlade
          });
        } else {
          returnBlade();
        }
      }
    });

    // 화면 진동 차등화 (6단계 극의는 가장 묵직하고 강렬함)
    const shakeMap = [0.005, 0.007, 0.010, 0.013, 0.018, 0.024];
    const durationMap = [70, 90, 110, 130, 160, 240];
    this.cameras.main.shake(durationMap[tier - 1], shakeMap[tier - 1]);
  }

  // 5단계 경지별 검기 파동 및 참격 그래픽 렌더링
  drawSlashByTier(centerAngle, tier, targetX, targetY) {
    const px = this.player.x;
    const py = this.player.y;

    if (this.selectedSect !== 'hwasan') {
      const slash = this.add.graphics().setDepth(16);
      const dx = Math.cos(centerAngle) * 82;
      const dy = Math.sin(centerAngle) * 82;
      slash.lineStyle(8, 0x9a7b3c, 0.3);
      slash.lineBetween(px, py, targetX + dx, targetY + dy);
      slash.lineStyle(3, 0xe6c875, 0.95);
      slash.lineBetween(px, py, targetX + dx, targetY + dy);
      this.tweens.add({ targets: slash, alpha: 0, duration: 180, onComplete: () => slash.destroy() });
      return;
    }

    if (tier === 1) {
      // 1단계: 기검(起劍) - 쾌속 일선 참격 (단일 호)
      const arcRadius = 82;
      const arcAngle = Math.PI * 0.72;
      const startA = centerAngle - arcAngle / 2;
      const endA = centerAngle + arcAngle / 2;

      const slash = this.add.graphics();
      slash.setDepth(16);
      slash.setPosition(px, py);

      slash.fillStyle(0x389a85, 0.28);
      slash.beginPath();
      slash.moveTo(0, 0);
      slash.arc(0, 0, arcRadius, startA, endA, false);
      slash.closePath();
      slash.fillPath();

      slash.lineStyle(3.5, 0xffffff, 0.95);
      slash.beginPath();
      slash.arc(0, 0, arcRadius, startA, endA, false);
      slash.strokePath();

      slash.lineStyle(2, 0xd4af37, 0.85);
      slash.beginPath();
      slash.arc(0, 0, arcRadius - 10, startA + 0.1, endA - 0.1, false);
      slash.strokePath();

      this.tweens.add({
        targets: slash,
        scaleX: 1.25,
        scaleY: 1.25,
        alpha: 0,
        duration: 175,
        ease: 'Cubic.easeOut',
        onComplete: () => slash.destroy()
      });

    } else if (tier === 2) {
      // 2단계: 쾌검(快劍) - X자 나비 교차 2연참
      const crossG = this.add.graphics();
      crossG.setDepth(17);
      crossG.setPosition(px, py);

      const crossLen = 56;
      for (const offsetAngle of [-0.52, 0.52]) {
        const lineAngle = centerAngle + offsetAngle;
        const cosA = Math.cos(lineAngle);
        const sinA = Math.sin(lineAngle);

        crossG.lineStyle(4.5, 0xff7096, 0.95);
        crossG.lineBetween(-cosA * crossLen, -sinA * crossLen, cosA * crossLen, sinA * crossLen);
        crossG.lineStyle(2, 0xffffff, 1);
        crossG.lineBetween(-cosA * (crossLen - 8), -sinA * (crossLen - 8), cosA * (crossLen - 8), sinA * (crossLen - 8));
      }

      // 나비 날개 형상의 2중 분홍 호
      const wingArc = this.add.graphics();
      wingArc.setDepth(16);
      wingArc.setPosition(px, py);
      wingArc.lineStyle(3.5, 0xff85a0, 0.9);
      wingArc.beginPath();
      wingArc.arc(0, 0, 96, centerAngle - Math.PI * 0.42, centerAngle + Math.PI * 0.42, false);
      wingArc.strokePath();
      wingArc.lineStyle(2, 0xff7096, 0.75);
      wingArc.beginPath();
      wingArc.arc(0, 0, 78, centerAngle - Math.PI * 0.34, centerAngle + Math.PI * 0.34, false);
      wingArc.strokePath();

      this.tweens.add({
        targets: [crossG, wingArc],
        scaleX: 1.35,
        scaleY: 1.35,
        alpha: 0,
        duration: 200,
        ease: 'Back.easeOut',
        onComplete: () => {
          crossG.destroy();
          wingArc.destroy();
        }
      });

      // 나비 날개 방향으로 분홍 꽃잎 6장 분사
      for (let i = 0; i < 6; i++) {
        const side = i % 2 === 0 ? 1 : -1;
        const petAngle = centerAngle + side * (Math.PI / 3 + Phaser.Math.FloatBetween(-0.2, 0.2));
        const petal = this.add.sprite(targetX, targetY, 'petal_pink');
        petal.setDepth(17);
        petal.setScale(Phaser.Math.FloatBetween(0.8, 1.1));
        const dist = Phaser.Math.Between(30, 60);

        this.tweens.add({
          targets: petal,
          x: targetX + Math.cos(petAngle) * dist,
          y: targetY + Math.sin(petAngle) * dist,
          rotation: Phaser.Math.FloatBetween(-2, 2),
          alpha: 0,
          scaleX: 0.3,
          scaleY: 0.3,
          duration: 350,
          ease: 'Cubic.easeOut',
          onComplete: () => petal.destroy()
        });
      }

    } else if (tier === 3) {
      // 3단계: 중검(重劍) - 3중 부채꼴 파동 검기 (혈우/만개)
      const waveRadii = [125, 105, 85];
      const waveColors = [0xd9004c, 0xff2a6d, 0xffe0eb];
      const arcSpread = Math.PI * 0.85;

      waveRadii.forEach((r, idx) => {
        const wave = this.add.graphics();
        wave.setDepth(17 + idx);
        wave.setPosition(px, py);
        wave.setAlpha(0);

        const startA = centerAngle - arcSpread / 2 + (idx * 0.08);
        const endA = centerAngle + arcSpread / 2 - (idx * 0.08);

        wave.fillStyle(waveColors[idx], 0.20);
        wave.beginPath();
        wave.moveTo(0, 0);
        wave.arc(0, 0, r, startA, endA, false);
        wave.closePath();
        wave.fillPath();

        wave.lineStyle(4.5 - idx * 0.8, waveColors[idx], 0.95);
        wave.beginPath();
        wave.arc(0, 0, r, startA, endA, false);
        wave.strokePath();

        wave.lineStyle(2, 0xffffff, 0.85);
        wave.beginPath();
        wave.arc(0, 0, r - 8, startA + 0.1, endA - 0.1, false);
        wave.strokePath();

        this.time.delayedCall(idx * 35, () => {
          wave.setAlpha(1);
          this.tweens.add({
            targets: wave,
            scaleX: 1.28,
            scaleY: 1.28,
            alpha: 0,
            duration: 190,
            ease: 'Cubic.easeOut',
            onComplete: () => wave.destroy()
          });
        });
      });

      // 붉은 매화 핏빛 꽃잎 8장 돌풍
      for (let i = 0; i < 8; i++) {
        const pAngle = centerAngle + Phaser.Math.FloatBetween(-0.5, 0.5);
        const petal = this.add.sprite(targetX, targetY, 'petal_red');
        petal.setDepth(18);
        petal.setScale(Phaser.Math.FloatBetween(0.9, 1.25));
        const dist = Phaser.Math.Between(40, 80);

        this.tweens.add({
          targets: petal,
          x: targetX + Math.cos(pAngle) * dist,
          y: targetY + Math.sin(pAngle) * dist,
          rotation: Phaser.Math.FloatBetween(-3, 3),
          alpha: 0,
          scaleX: 0.3,
          scaleY: 0.3,
          duration: 420,
          ease: 'Cubic.easeOut',
          onComplete: () => petal.destroy()
        });
      }

    } else if (tier === 4) {
      // 4단계: 난무(亂舞) - 360도 전방위 회전 참격 (소용돌이 만화경)
      const vortex = this.add.graphics();
      vortex.setDepth(18);
      vortex.setPosition(px, py);

      vortex.fillStyle(0xd9004c, 0.32);
      vortex.fillCircle(0, 0, 100);

      vortex.lineStyle(5.5, 0xff0055, 0.95);
      vortex.strokeCircle(0, 0, 100);

      vortex.lineStyle(3.5, 0xffd700, 0.95);
      vortex.strokeCircle(0, 0, 78);

      vortex.lineStyle(2, 0xffffff, 1);
      vortex.strokeCircle(0, 0, 56);

      this.tweens.add({
        targets: vortex,
        scaleX: 1.45,
        scaleY: 1.45,
        rotation: Math.PI * 1.5,
        alpha: 0,
        duration: 250,
        ease: 'Cubic.easeOut',
        onComplete: () => vortex.destroy()
      });

      // 사방 360도로 쏟아지는 매화 꽃비 (12장)
      for (let i = 0; i < 12; i++) {
        const pAngle = (i * Math.PI * 2) / 12 + Phaser.Math.FloatBetween(-0.15, 0.15);
        const petalKey = i % 2 === 0 ? 'petal_white' : 'petal_pink';
        const petal = this.add.sprite(px, py, petalKey);
        petal.setDepth(18);
        petal.setScale(Phaser.Math.FloatBetween(0.85, 1.2));
        const dist = Phaser.Math.Between(50, 95);

        this.tweens.add({
          targets: petal,
          x: px + Math.cos(pAngle) * dist,
          y: py + Math.sin(pAngle) * dist,
          rotation: Phaser.Math.FloatBetween(-3, 3),
          alpha: 0,
          scaleX: 0.3,
          scaleY: 0.3,
          duration: 480,
          ease: 'Cubic.easeOut',
          onComplete: () => petal.destroy()
        });
      }

    } else if (tier === 5) {
      // 5단계: 화경(化境) [17~23초식] - 찰나의 수묵 암전 & 진공 대일섬
      // 1) 0.08초 동안 화면 수묵 암전 오버레이
      const blackout = this.add.graphics();
      blackout.setDepth(24);
      blackout.fillStyle(0x080605, 0.72);
      blackout.fillRect(ARENA.x, ARENA.y, ARENA.width, ARENA.height);

      this.tweens.add({
        targets: blackout,
        alpha: 0,
        duration: 80,
        ease: 'Power2',
        onComplete: () => blackout.destroy()
      });

      // 2) 전장을 가르는 거대한 진홍/금빛 대일섬 참격선
      const slashLine = this.add.graphics();
      slashLine.setDepth(25);
      slashLine.setPosition(targetX, targetY);

      const slashLen = 140;
      const cosA = Math.cos(centerAngle);
      const sinA = Math.sin(centerAngle);
      const perpCos = -sinA;
      const perpSin = cosA;

      slashLine.lineStyle(8, 0xff1744, 0.95);
      slashLine.lineBetween(-perpCos * slashLen, -perpSin * slashLen, perpCos * slashLen, perpSin * slashLen);

      slashLine.lineStyle(4, 0xffd700, 0.95);
      slashLine.lineBetween(-perpCos * (slashLen - 15), -perpSin * (slashLen - 15), perpCos * (slashLen - 15), perpSin * (slashLen - 15));

      slashLine.lineStyle(2.5, 0xffffff, 1);
      slashLine.lineBetween(-perpCos * (slashLen - 30), -perpSin * (slashLen - 30), perpCos * (slashLen - 30), perpSin * (slashLen - 30));

      this.tweens.add({
        targets: slashLine,
        scaleX: 1.4,
        scaleY: 1.4,
        alpha: 0,
        duration: 220,
        ease: 'Cubic.easeOut',
        onComplete: () => slashLine.destroy()
      });

      // 3) 만개한 매화 꽃잎 대폭발 (18장)
      for (let i = 0; i < 18; i++) {
        const petalKey = Phaser.Math.RND.pick(['petal_red', 'petal_pink', 'petal_white']);
        const pAngle = (i * Math.PI * 2) / 18 + Phaser.Math.FloatBetween(-0.2, 0.2);
        const petal = this.add.sprite(targetX, targetY, petalKey);
        petal.setDepth(26);
        petal.setScale(Phaser.Math.FloatBetween(1.0, 1.4));
        const dist = Phaser.Math.Between(60, 120);

        this.tweens.add({
          targets: petal,
          x: targetX + Math.cos(pAngle) * dist,
          y: targetY + Math.sin(pAngle) * dist,
          rotation: Phaser.Math.FloatBetween(-4, 4),
          alpha: 0,
          scaleX: 0.4,
          scaleY: 0.4,
          duration: 550,
          ease: 'Cubic.easeOut',
          onComplete: () => petal.destroy()
        });
      }

    } else if (tier === 6) {
      // 6단계: 극의(極意) [24초식 매화만리향] - 매화검법 최강의 궁극기: 천지개벽 진공 십자참 & 만리향 대폭풍
      // 1) 0.12초간 완전 흑요석 수묵 정적 암전
      const blackout = this.add.graphics();
      blackout.setDepth(25);
      blackout.fillStyle(0x040303, 0.88);
      blackout.fillRect(ARENA.x, ARENA.y, ARENA.width, ARENA.height);

      this.tweens.add({
        targets: blackout,
        alpha: 0,
        duration: 120,
        ease: 'Power2',
        onComplete: () => blackout.destroy()
      });

      // 2) 전장을 4분할하며 가르는 초대형 천지개벽 십자(Cross) 진공 만리참
      const crossSlash = this.add.graphics();
      crossSlash.setDepth(26);
      crossSlash.setPosition(targetX, targetY);

      const crossLen = 220; // 440px 전폭을 가르는 초대형 참격
      for (const ang of [centerAngle, centerAngle + Math.PI / 2]) {
        const cA = Math.cos(ang);
        const sA = Math.sin(ang);

        crossSlash.lineStyle(12, 0xff0044, 0.95);
        crossSlash.lineBetween(-cA * crossLen, -sA * crossLen, cA * crossLen, sA * crossLen);

        crossSlash.lineStyle(6, 0xffd700, 0.98);
        crossSlash.lineBetween(-cA * (crossLen - 20), -sA * (crossLen - 20), cA * (crossLen - 20), sA * (crossLen - 20));

        crossSlash.lineStyle(3, 0xffffff, 1);
        crossSlash.lineBetween(-cA * (crossLen - 40), -sA * (crossLen - 40), cA * (crossLen - 40), sA * (crossLen - 40));
      }

      // 중심부 만개 섬광 핵
      crossSlash.fillStyle(0xffffff, 0.9);
      crossSlash.fillCircle(0, 0, 18);
      crossSlash.lineStyle(4, 0xffd700, 0.9);
      crossSlash.strokeCircle(0, 0, 32);

      this.tweens.add({
        targets: crossSlash,
        scaleX: 1.5,
        scaleY: 1.5,
        alpha: 0,
        duration: 320,
        ease: 'Cubic.easeOut',
        onComplete: () => crossSlash.destroy()
      });

      // 3) 매화만리향 꽃폭풍 대폭발 (32장의 꽃잎이 전 화면으로 휘몰아침)
      for (let i = 0; i < 32; i++) {
        const petalKey = Phaser.Math.RND.pick(['petal_red', 'petal_pink', 'petal_white']);
        const pAngle = (i * Math.PI * 2) / 32 + Phaser.Math.FloatBetween(-0.15, 0.15);
        const petal = this.add.sprite(targetX, targetY, petalKey);
        petal.setDepth(27);
        petal.setScale(Phaser.Math.FloatBetween(1.1, 1.6));
        const dist = Phaser.Math.Between(80, 210);

        this.tweens.add({
          targets: petal,
          x: targetX + Math.cos(pAngle) * dist,
          y: targetY + Math.sin(pAngle) * dist,
          rotation: Phaser.Math.FloatBetween(-6, 6),
          alpha: 0,
          scaleX: 0.35,
          scaleY: 0.35,
          duration: Phaser.Math.Between(600, 950),
          ease: 'Cubic.easeOut',
          onComplete: () => petal.destroy()
        });
      }
    }
  }

  update() {
    if (this.isGameOver) return;

    this.swordContainer.setPosition(this.player.x, this.player.y);

    // 바람 방어막 기류 렌더링 (플레이어 주위를 감싸며 부드럽게 회전하는 비취색 바람)
    if (this.hasWindShield && this.windShieldGraphics) {
      this.windShieldGraphics.clear();
      this.windShieldAngle = (this.windShieldAngle || 0) + 0.055;
      const px = this.player.x;
      const py = this.player.y;
      const r = 27;

      for (let i = 0; i < 3; i++) {
        const startA = this.windShieldAngle + (i * Math.PI * 2) / 3;
        const endA = startA + Math.PI * 0.42;

        this.windShieldGraphics.lineStyle(2.5, 0x34d399, 0.85);
        this.windShieldGraphics.beginPath();
        this.windShieldGraphics.arc(px, py, r, startA, endA, false);
        this.windShieldGraphics.strokePath();

        this.windShieldGraphics.lineStyle(1.2, 0xa7f3d0, 0.95);
        this.windShieldGraphics.beginPath();
        this.windShieldGraphics.arc(px, py, r - 2, startA + 0.1, endA - 0.1, false);
        this.windShieldGraphics.strokePath();
      }
    } else if (this.windShieldGraphics) {
      this.windShieldGraphics.clear();
    }

    if (this.turnState === 'TITLE') return;

    if (this.turnState === 'TITLE') return;

    // 캐릭터가 멈춘 뒤에도 남아 있는 무당·종남 잔상이 자연스럽게 사라지도록 갱신
    if (this.turnState !== 'PLAYER_MOVING' && this.sectTrailPoints && this.sectTrailPoints.length > 0) {
      this.updateSectTrail(false, 0);
    }

    if (this.turnState === 'PLAYER_MOVING') {
      const speed = this.player.body.velocity.length();

      if (this.selectedSect === 'hwasan') {
        // 화산파는 기존 매화 꽃길 사용
        this.sectTrailGraphics.clear();
        if (!this.isHitStopping && this.turnComboCount >= 1 && speed > 50) {
          const now = this.time.now;
          const interval = this.turnComboCount >= 3 ? 32 : 46;
          if (now - this.lastPetalTime > interval) {
            this.lastPetalTime = now;
            this.createBlossomTrail();
          }
        }
      } else if (this.selectedSect === 'mudang' || this.selectedSect === 'jongnam') {
        // 무당파와 종남파는 새로운 단일 도화지 경로 방식 사용
        this.updateSectTrail(true, speed);
      }

      if (!this.isHitStopping) {
        // 기본 임계값 65px/s에서 콤보당 15px/s씩 높여 턴 템포를 유지
        const stopThreshold = 65;

        if (speed > stopThreshold) {
          const moveAngle = Math.atan2(this.player.body.velocity.y, this.player.body.velocity.x);
          this.player.setRotation(moveAngle);
          if (!this.isSlashing) {
            this.swordContainer.setRotation(moveAngle);
          }
        } else {
          // 플레이어 정지 -> 적 턴 전환
          this.player.setVelocity(0, 0);
          this.turnState = 'ENEMY_TURN';
          this.startEnemyTurn();
        }
      }
    } else if (this.turnState === 'ENEMY_TURN') {
      // 1. 적에게 공격당한 후 3초 이내 적과 캐릭터 전부 멈출 수 있도록 관성(drag) 유동적 조절
      if (this.enemyTurnLaunched && !this.enemyTurnSettling) {
        const elapsed = this.time.now - this.enemyLaunchTime;

        let dynamicDrag = 0.82;
        if (elapsed > 2700) {
          dynamicDrag = 0.10;
        } else if (elapsed > 2000) {
          const t = (elapsed - 2000) / 700;
          dynamicDrag = Phaser.Math.Linear(0.55, 0.25, t);
        } else if (elapsed > 1000) {
          const t = (elapsed - 1000) / 1000;
          dynamicDrag = Phaser.Math.Linear(0.80, 0.55, t);
        }

        // 공격당한 후에는 추가 제동력을 가해 3초 이내에 확실하고 절도 있게 감속
        if (this.playerAttackedThisTurn && elapsed > 1400) {
          dynamicDrag = Math.min(dynamicDrag, 0.38);
        }

        this.player.body.setDrag(dynamicDrag);
        const livingEnemies = this.enemies.getChildren().filter(e => e.isAlive);
        livingEnemies.forEach(e => {
          if (e.body) e.body.setDrag(dynamicDrag);
        });

        const playerSpeed = this.player.body.velocity.length();
        let maxEnemySpeed = 0;
        livingEnemies.forEach(e => {
          const spd = e.body ? e.body.velocity.length() : 0;
          if (spd > maxEnemySpeed) maxEnemySpeed = spd;
        });

        // 3초 경과 또는 충분한 감속(속도 25 미만) 도달 시 완전 정지 처리
        if (elapsed >= 3000 || (elapsed >= 900 && playerSpeed < 25 && maxEnemySpeed < 25)) {
          this.enemyTurnSettling = true;
          this.enemyTurnLaunched = false;

          // 캐릭터 및 모든 적 속도 완전 0으로 정지
          this.player.setVelocity(0, 0);
          livingEnemies.forEach(e => {
            if (e.body) e.setVelocity(0, 0);
          });

          // 2. 적과 캐릭터가 전부 정지한 후 적과 캐릭터 위치를 고려해 새 적 생성 및 3. 캐릭터 턴으로 변경
          this.time.delayedCall(160, () => {
            if (!this.isGameOver) {
              this.spawnNewEnemiesAndStartPlayerTurn();
            }
          });
        }
      }

      if (!this.isSlashing) {
        this.swordContainer.setRotation(this.player.rotation);
      }
    } else {
      if (!this.isSlashing) {
        this.swordContainer.setRotation(this.player.rotation);
      }
    }

    // 살아있는 적 환도 위치 및 회전 동기화
    this.enemies.getChildren().forEach(enemy => {
      if (!enemy.active || !enemy.swordContainer) return;
      enemy.swordContainer.setPosition(enemy.x, enemy.y);

      const enemySpeed = enemy.body ? enemy.body.velocity.length() : 0;
      if (enemySpeed > 35) {
        const angle = Math.atan2(enemy.body.velocity.y, enemy.body.velocity.x);
        enemy.setRotation(angle);
        enemy.swordContainer.setRotation(angle);
      } else {
        const toPlayer = Phaser.Math.Angle.Between(enemy.x, enemy.y, this.player.x, this.player.y);
        enemy.setRotation(toPlayer);
        enemy.swordContainer.setRotation(toPlayer);
      }
    });
  }
}

const config = {
  type: Phaser.AUTO,
  parent: 'game-container',
  width: 480,
  height: 800,
  backgroundColor: '#0c0a08',
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH
  },
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { x: 0, y: 0 },
      debug: false
    }
  },
  scene: [MainScene]
};

window.SwordSlingBootReady.then((sdkBoot) => {
  if (!sdkBoot) {
    new Phaser.Game(config);
    return;
  }

  window.SwordSlingBoot = sdkBoot;
  sdkBoot.start(() => new Phaser.Game(config));
});
