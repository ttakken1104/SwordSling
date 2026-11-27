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

class MainScene extends Phaser.Scene {
  constructor() {
    super('MainScene');
  }

  preload() {
    this.load.audio('introMusic', 'assets/audio/Petals_on_the_Blade.mp3');
    this.load.audio('gameMusic', 'assets/audio/Cold_Willow.mp3');
    this.load.audio('gameOverMusic', 'assets/audio/Petals_On_The_Cold_Ground.mp3');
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
    this.player.body.setDrag(0.50); // 감쇠 모드에서 시간 보정 후 속도에 곱해지는 유지 계수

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

    // 바닥 아이템 그룹 및 플레이어 획득 판정 등록
    this.fieldItems = this.physics.add.group();
    this.physics.add.overlap(this.player, this.fieldItems, this.handleItemPickup, null, this);

    // 검기 이펙트 및 바람 방어막 레이어
    this.slashGraphics = this.add.graphics();
    this.slashGraphics.setDepth(15);
    this.windShieldGraphics = this.add.graphics();
    this.windShieldGraphics.setDepth(12);

    // 점수, 연참, 체력, 게임 오버, 타이틀 상태 변수
    this.score = 0;
    this.turnComboCount = 0; // 한 턴 내 연속 처치 연참 카운트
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
    this.turnState = 'TITLE'; // 'TITLE' | 'PLAYER_INPUT' | 'PLAYER_MOVING' | 'ENEMY_TURN' | 'RESPAWN' | 'GAME_OVER'
    this.lastPetalTime = 0;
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
      const blossom = this.add.sprite(bx, blossomY, 'hp_plum_active');
      blossom.setScale(0.82);
      blossom.setDepth(30);
      this.hpBlossoms.push(blossom);
    }
  }

  // 상단 HUD 표시/숨김 헬퍼
  setHudVisible(visible) {
    if (this.scoreText) this.scoreText.setVisible(visible);
    if (this.comboText) this.comboText.setVisible(visible);
    if (this.hpBlossoms) {
      this.hpBlossoms.forEach(b => b.setVisible(visible));
    }
  }

  // 게임 시작 타이틀 화면 (게임 마크 '핀볼 검객' & '출두' 버튼)
  showTitleScreen() {
    this.titleContainer = this.add.container(0, 0);
    this.titleContainer.setDepth(50);

    const cx = ARENA.x + ARENA.width / 2;

    // 1) 배경 은은한 앰비언트 매화 꽃잎비
    this.titlePetalTimer = this.time.addEvent({
      delay: 450,
      callback: () => {
        if (this.turnState !== 'TITLE') return;
        const px = Phaser.Math.Between(ARENA.x + 20, ARENA.x + ARENA.width - 20);
        const petalKey = Phaser.Math.RND.pick(['petal_pink', 'petal_red', 'petal_white']);
        const petal = this.add.sprite(px, ARENA.y - 10, petalKey);
        petal.setDepth(45);
        petal.setScale(Phaser.Math.FloatBetween(0.7, 1.15));
        petal.setAlpha(Phaser.Math.FloatBetween(0.7, 0.95));
        petal.setRotation(Phaser.Math.FloatBetween(0, Math.PI * 2));

        this.tweens.add({
          targets: petal,
          y: ARENA.y + ARENA.height + 25,
          x: px + Phaser.Math.Between(-35, 35),
          rotation: petal.rotation + Phaser.Math.FloatBetween(-3, 3),
          duration: Phaser.Math.Between(3600, 5200),
          ease: 'Linear',
          onComplete: () => petal.destroy()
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

    // 현판 내부 텍스트
    const subHeader = this.add.text(cx, logoY - 36, '―  梅 花 劍 法  ―', {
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
      fill: '#ff85a0',
      stroke: '#0c0a08',
      strokeThickness: 3
    }).setOrigin(0.5, 0.5);

    // 좌우 홍매화 문양 장식
    const leftPlum = this.add.sprite(cx - 130, logoY + 4, 'hp_plum_active').setScale(0.85);
    const rightPlum = this.add.sprite(cx + 130, logoY + 4, 'hp_plum_active').setScale(0.85);

    logoContainer.add([subHeader, mainTitle, genreSub, leftPlum, rightPlum]);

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

    // 5) 매화 꽃잎 및 불꽃 파편 폭발
    for (let i = 0; i < 14; i++) {
      const petalKey = Phaser.Math.RND.pick(['petal_red', 'petal_pink', 'petal_white']);
      const px = Phaser.Math.Between(xL, xR);
      const py = Phaser.Math.Linear(yCutL, yCutR, (px - xL) / bw);
      const petal = this.add.sprite(px, py, petalKey);
      petal.setDepth(57);
      petal.setScale(Phaser.Math.FloatBetween(0.8, 1.25));

      const pAngle = (i % 2 === 0 ? -Math.PI / 2 : Math.PI / 2) + Phaser.Math.FloatBetween(-0.5, 0.5);
      const dist = Phaser.Math.Between(35, 75);

      this.tweens.add({
        targets: petal,
        x: px + Math.cos(pAngle) * dist,
        y: py + Math.sin(pAngle) * dist,
        rotation: Phaser.Math.FloatBetween(-3, 3),
        alpha: 0,
        scaleX: 0.3,
        scaleY: 0.3,
        duration: Phaser.Math.Between(350, 500),
        ease: 'Cubic.easeOut',
        onComplete: () => petal.destroy()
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

    // 상단 HUD 서서히 표시
    this.setHudVisible(true);

    // 초기 적 4마리 스폰 (등장 스케일 애니메이션)
    this.spawnInitialEnemies();

    // 조작 가능한 상태로 전환 및 첫 턴 아이템 스폰 체크
    this.time.delayedCall(300, () => {
      this.turnState = 'PLAYER_INPUT';
      this.trySpawnTurnItem();
    });
  }

  // 매화 문양 체력 텍스처 생성 (오엽 매화 배지: 금도금&진홍 vs 흑니켈&흑백)
  createPlumBlossomTextures() {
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

    const size = 32;
    const cx = 16;
    const cy = 16;
    const petR = 6.8;
    const dist = 5.8;

    configs.forEach(cfg => {
      const g = this.make.graphics({ x: 0, y: 0, add: false });

      // 1) 5개 둥근 꽃잎 (매화 특유의 둥근 끝과 회전 중첩)
      for (let i = 0; i < 5; i++) {
        const angle = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
        const px = cx + Math.cos(angle) * dist;
        const py = cy + Math.sin(angle) * dist;

        // 꽃잎 바탕색 채우기
        g.fillStyle(cfg.petalFill, 1);
        g.fillCircle(px, py, petR);

        // 꽃잎 내부 미세 입체 하이라이트
        g.fillStyle(cfg.petalHi, 0.7);
        g.fillCircle(px, py, petR * 0.65);

        // 금도금 / 흑니켈 테두리 선
        g.lineStyle(1.5, cfg.trimColor, 1);
        g.strokeCircle(px, py, petR);
      }

      // 2) 매화 중심 화심 (금빛 / 흑니켈 중심 매듭 및 꽃술)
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

      // 화심 중심 핵
      g.fillStyle(cfg.coreDot, 1);
      g.fillCircle(cx, cy, 1.8);

      g.generateTexture(cfg.key, size, size);
      g.destroy();
    });
  }

  // 바닥 드롭 아이템 3종 텍스처 생성 (직경 32px 원형: 캐릭터/적보다 약간 작은 크기)
  createItemTextures() {
    const size = 32;
    const cx = 16;
    const cy = 16;

    // 1. 체력 1 리필 아이템 (매화 아이콘 모양: 연지빛/금빛 바탕 + 5엽 매화)
    {
      const g = this.make.graphics({ x: 0, y: 0, add: false });
      // 외곽 금도금 림
      g.fillStyle(0xd4af37, 1);
      g.fillCircle(cx, cy, 14.5);
      // 내부 짙은 연지빛 바탕
      g.fillStyle(0x2d0c15, 1);
      g.fillCircle(cx, cy, 12.8);

      // 5엽 매화 꽃잎
      const petR = 4.2;
      const petDist = 3.6;
      for (let i = 0; i < 5; i++) {
        const ang = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
        const px = cx + Math.cos(ang) * petDist;
        const py = cy + Math.sin(ang) * petDist;
        g.fillStyle(0xff2a55, 1);
        g.fillCircle(px, py, petR);
        g.fillStyle(0xff8da1, 0.7);
        g.fillCircle(px, py, petR * 0.55);
        g.lineStyle(1, 0xffd700, 0.85);
        g.strokeCircle(px, py, petR);
      }

      // 중심 금빛 화심
      g.fillStyle(0xffe082, 1);
      g.fillCircle(cx, cy, 2.4);
      g.fillStyle(0xd4af37, 1);
      g.fillCircle(cx, cy, 1.2);

      g.generateTexture('item_heal', size, size);
      g.destroy();
    }

    // 2. 화면 적 전체 처치 아이템 (검 모양 아이콘 + 매화 이펙트)
    {
      const g = this.make.graphics({ x: 0, y: 0, add: false });
      // 외곽 금도금 림
      g.fillStyle(0xd4af37, 1);
      g.fillCircle(cx, cy, 14.5);
      // 내부 흑요석 바탕
      g.fillStyle(0x18080f, 1);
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

      // 흩날리는 매화 꽃잎 2점
      g.fillStyle(0xff2a55, 0.95);
      g.fillCircle(20, 21, 2.2);
      g.fillCircle(10, 10, 1.8);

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

      // 연참 수에 따라 색상 격상
      let comboColor = '#ff85a0';
      if (this.turnComboCount >= 4) {
        comboColor = '#ff1144';
      } else if (this.turnComboCount >= 2) {
        comboColor = '#ff4d79';
      }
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

  // 시작 시 4군데(4분면 사각형 중앙)에 고정 스폰
  spawnInitialEnemies() {
    const qPositions = [
      { x: ARENA.x + ARENA.width * 0.25, y: ARENA.y + ARENA.height * 0.25 }, // 좌상
      { x: ARENA.x + ARENA.width * 0.75, y: ARENA.y + ARENA.height * 0.25 }, // 우상
      { x: ARENA.x + ARENA.width * 0.25, y: ARENA.y + ARENA.height * 0.75 }, // 좌하
      { x: ARENA.x + ARENA.width * 0.75, y: ARENA.y + ARENA.height * 0.75 }  // 우하
    ];

    qPositions.forEach(pos => {
      this.createEnemy(pos.x, pos.y);
    });
  }

  // 개별 적 생성 헬퍼 (차후 색상별 적, 다회 타격 적, 보스 확장을 지원하는 구조화)
  createEnemy(x, y, config = {}) {
    const enemy = this.enemies.create(x, y, config.texture || 'enemy');
    enemy.setCircle(20, 6, 6);
    enemy.setCollideWorldBounds(true);
    enemy.setBounce(0.65);
    enemy.body.useDamping = true;
    enemy.body.setDrag(0.80);
    enemy.isAlive = true;
    enemy.hasHitPlayerThisTurn = false; // 이번 턴 플레이어 타격 여부 플래그 (동일 턴 중복 피격 방지)

    // 단계별 적/보스 확장을 위한 속성 정의
    enemy.enemyType = config.type || 'basic';
    enemy.maxHp = config.maxHp || 1;
    enemy.currentHp = enemy.maxHp;

    // 적 환도 컨테이너 (우측 허리춤 패용)
    const swordContainer = this.add.container(x, y);
    const scabbard = this.add.sprite(0, 16, config.scabbardTexture || 'enemy_hwando_scabbard');
    scabbard.setOrigin(0.5, 0.5);
    swordContainer.add(scabbard);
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

  // 기본 적(근접 칼잡이) 텍스처 (검은색과 파란색 메인 테마)
  createEnemyTexture() {
    const size = 52;
    const cx = size / 2;
    const cy = size / 2;
    const g = this.make.graphics({ x: 0, y: 0, add: false });

    g.fillStyle(0x0c0a08, 0.6);
    g.fillCircle(cx, cy + 2, 22);

    g.fillStyle(0x13171d, 1);
    g.fillCircle(cx, cy, 21);
    g.lineStyle(1.5, 0x1f2937, 0.9);
    g.strokeCircle(cx, cy, 21);

    const hatRadius = 18;
    g.fillStyle(0x1a202c, 1);
    g.fillCircle(cx, cy, hatRadius);
    g.lineStyle(2, 0x0f131a, 1);
    g.strokeCircle(cx, cy, hatRadius);

    g.lineStyle(1, 0x3182ce, 0.85);
    for (let i = 0; i < 8; i++) {
      const angle = (i * Math.PI) / 4;
      g.lineBetween(cx, cy, cx + Math.cos(angle) * hatRadius, cy + Math.sin(angle) * hatRadius);
    }

    g.fillStyle(0x10141a, 1);
    g.fillCircle(cx, cy, 4.5);
    g.fillStyle(0x2b6cb0, 1);
    g.fillCircle(cx, cy, 2);

    g.fillStyle(0x4299e1, 1);
    g.fillCircle(cx + 8, cy, 2.8);

    g.generateTexture('enemy', size, size);
    g.destroy();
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
        this.turnComboBonusGranted = false;
        this.updateComboHUD();
        this.player.clearTint();
        this.blade.clearTint();
        this.player.body.setDrag(0.50);

        this.player.setRotation(launchAngle);
        this.player.setVelocity(
          Math.cos(launchAngle) * speed,
          Math.sin(launchAngle) * speed
        );
        this.turnState = 'PLAYER_MOVING';
      }
    });
  }

  capturePlayerImpactSpeed(player, enemy) {
    if (this.turnState === 'PLAYER_MOVING') {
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
  isEnemyInSlashArea(player, directEnemy, hitAngle, tier, otherEnemy) {
    const distP = Phaser.Math.Distance.Between(player.x, player.y, otherEnemy.x, otherEnemy.y);
    const distI = Phaser.Math.Distance.Between(directEnemy.x, directEnemy.y, otherEnemy.x, otherEnemy.y);
    const ang = Phaser.Math.Angle.Between(player.x, player.y, otherEnemy.x, otherEnemy.y);
    const angDiff = Math.abs(Phaser.Math.Angle.Wrap(ang - hitAngle));

    // 적의 피격 판정 반경(20px) 여유치
    const bodyMargin = 16;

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

  // 플레이어 돌진 공격: 직접 부딪힌 적 + 참격 범위 내 복수 적 동시 처치 & 콤보/점수 일괄 반영
  handlePlayerAttackCollision(player, directEnemy) {
    if (!directEnemy.isAlive) return;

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

    // 2. 현재 연참 기준 발동될 참격 경지(Tier 1~6) 계산
    const currentTier = this.turnComboCount + 1 >= 24 ? 6 :
                        this.turnComboCount + 1 >= 17 ? 5 :
                        this.turnComboCount + 1 >= 12 ? 4 :
                        this.turnComboCount + 1 >= 8  ? 3 :
                        this.turnComboCount + 1 >= 4  ? 2 : 1;

    // 3. 참격 범위 안에 있는 모든 살아있는 적 탐색 (직접 부딪힌 적 + 검기 범위 내 적들)
    const targets = [directEnemy];
    const otherLiving = this.enemies.getChildren().filter(e => e.isAlive && e !== directEnemy);

    otherLiving.forEach(otherEnemy => {
      if (this.isEnemyInSlashArea(player, directEnemy, hitAngle, currentTier, otherEnemy)) {
        targets.push(otherEnemy);
      }
    });

    // 4. 피격된 모든 적 상태를 즉시 사망 처리 (중복 판정 방지)
    targets.forEach(t => {
      t.isAlive = false;
    });

    const killCount = targets.length;
    const startCombo = this.turnComboCount;

    // 5. 여러 적을 한 번에 처치할 때 죽인 적 수만큼 콤보와 점수에 순차 반영
    for (let i = 1; i <= killCount; i++) {
      const stepCombo = startCombo + i;
      this.addScore(100 * stepCombo);
    }
    this.turnComboCount += killCount;
    this.updateComboHUD();

    // 5연참 이상 시 1체력(목숨) 리필 (한 칸이라도 소모된 경우 리필, 만충 시 만충 안내)
    if (this.turnComboCount >= 5 && !this.turnComboBonusGranted) {
      this.turnComboBonusGranted = true;
      const healed = this.healPlayer(1, '5연참 달성');
      if (!healed) {
        this.showFloatNotice(player.x, player.y - 36, '5연참 달성 (기운 만충)', '#e6c875', 800);
      }
    }

    // 6. 새로운 최종 콤보 수 기준 참격 경지(Tier 1~6) 및 히트스톱 결정
    const finalTier = this.turnComboCount >= 24 ? 6 :
                      this.turnComboCount >= 17 ? 5 :
                      this.turnComboCount >= 12 ? 4 :
                      this.turnComboCount >= 8  ? 3 :
                      this.turnComboCount >= 4  ? 2 : 1;

    let hitstopDuration = 110;
    if (finalTier === 6) hitstopDuration = 230; // 6단계 극의: 230ms 궁극의 묵직한 타격감
    else if (finalTier === 5) hitstopDuration = 190;
    else if (finalTier === 4) hitstopDuration = 165;
    else if (finalTier === 3) hitstopDuration = 145;
    else if (finalTier === 2) hitstopDuration = 125;

    // 7. 현재 속도에 콤보 누적 가산을 더한 뒤 콤보 배율 적용
    const comboSpeedMultiplier = 1 + Math.min(this.turnComboCount * 0.01, 0.15);
    const comboSpeedBonus = 6 * killCount * comboSpeedMultiplier;
    const boostedSpeed = Math.min(prevSpeed + comboSpeedBonus, 1250);
    const comboDrag = Math.max(0.35, 0.50 - this.turnComboCount * 0.002);
    player.body.setDrag(comboDrag);

    // 8. 히트스톱 발동
    this.isHitStopping = true;
    player.setVelocity(0, 0);

    // 9. 참격 검기 발동 및 타격 이펙트 연출
    this.triggerSlash(hitAngle, this.turnComboCount, directEnemy.x, directEnemy.y);

    targets.forEach((target, idx) => {
      // 각 적마다 절단/수묵/매화 파열 연출
      this.triggerEnemyDeathEffects(target, hitAngle);

      // 초식명 표기
      const targetFormNum = startCombo + idx + 1;
      this.showSwordFormNotice(target.x, target.y, targetFormNum);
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
        this.player.body.setDrag(0.50);
        this.showAllClearNotice(this.turnComboCount);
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
        player.clearTint();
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
          blossom.setTexture('hp_plum_lost');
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
        blossom.setTexture('hp_plum_active');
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

    this.showFloatNotice(this.player.x, this.player.y - 32, `${reason} (+1)`, '#ff4d79', 800);
    return true;
  }

  // 체력 회복 시 매화 꽃잎 반짝임 파티클
  createBlossomHealSparkles(x, y) {
    const g = this.add.graphics().setDepth(32);
    const particles = [];
    for (let i = 0; i < 8; i++) {
      const ang = (i * Math.PI * 2) / 8 + Phaser.Math.FloatBetween(-0.2, 0.2);
      const spd = Phaser.Math.Between(15, 38);
      particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        color: Phaser.Math.RND.pick([0xff2a55, 0xff7096, 0xffd700])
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
    if (type === 'heal') { noticeText = '매화 영약 출현'; noticeColor = '#ff7096'; }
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
      const healed = this.healPlayer(1, '매화 영약');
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

    // 1) 찰나의 화면 섬광 및 카메라 흔들림
    this.cameras.main.flash(200, 255, 235, 240);
    this.cameras.main.shake(220, 0.015);

    // 2) 전장을 가로지르는 대형 X자 참격선
    const cx = ARENA.x + ARENA.width / 2;
    const cy = ARENA.y + ARENA.height / 2;
    const cross = this.add.graphics().setDepth(25);

    cross.lineStyle(10, 0xff0044, 0.95);
    cross.lineBetween(ARENA.x + 20, ARENA.y + 20, ARENA.x + ARENA.width - 20, ARENA.y + ARENA.height - 20);
    cross.lineBetween(ARENA.x + ARENA.width - 20, ARENA.y + 20, ARENA.x + 20, ARENA.y + ARENA.height - 20);

    cross.lineStyle(5, 0xffd700, 0.98);
    cross.lineBetween(ARENA.x + 20, ARENA.y + 20, ARENA.x + ARENA.width - 20, ARENA.y + ARENA.height - 20);
    cross.lineBetween(ARENA.x + ARENA.width - 20, ARENA.y + 20, ARENA.x + 20, ARENA.y + ARENA.height - 20);

    cross.lineStyle(2.5, 0xffffff, 1);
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

    // 3) 매화 꽃잎 24장 폭풍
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

    // 4) 현재 화면에 살아있는 모든 적 일괄 처치
    const livingEnemies = this.enemies.getChildren().filter(e => e.isAlive);
    const killCount = livingEnemies.length;

    if (killCount > 0) {
      livingEnemies.forEach((enemy, idx) => {
        enemy.isAlive = false;
        const slashAngle = Phaser.Math.Angle.Between(cx, cy, enemy.x, enemy.y);
        this.triggerEnemyDeathEffects(enemy, slashAngle);
        const formNum = this.turnComboCount + idx + 1;
        this.showSwordFormNotice(enemy.x, enemy.y, formNum);
      });

      const startCombo = this.turnComboCount;
      for (let i = 1; i <= killCount; i++) {
        const stepCombo = startCombo + i;
        this.addScore(100 * stepCombo);
      }
      this.turnComboCount += killCount;
      this.updateComboHUD();

      // 5연참 이상 체크
      if (this.turnComboCount >= 5 && !this.turnComboBonusGranted) {
        this.turnComboBonusGranted = true;
        const healed = this.healPlayer(1, '5연참 달성');
        if (!healed) {
          this.showFloatNotice(this.player.x, this.player.y - 36, '5연참 달성 (기운 만충)', '#e6c875');
        }
      }

      this.player.body.setDrag(0.50);
      this.showAllClearNotice(this.turnComboCount);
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
      ...this.hpBlossoms
    ];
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

    this.isGameOver = false;
    this.hp = this.maxHp;
    this.score = 0;
    this.scoreText.setText('0');
    this.turnComboCount = 0;
    this.updateComboHUD();

    // 매화 5개 모두 활성화(선홍/금도금) 복구
    this.hpBlossoms.forEach(b => {
      b.setTexture('hp_plum_active');
      b.setScale(0.82);
      b.setAlpha(1);
    });
    this.setHudVisible(true);

    // 플레이어 중앙 배치 및 물리 초기화
    const playerStartX = ARENA.x + ARENA.width / 2;
    const playerStartY = ARENA.y + ARENA.height / 2;
    this.player.setPosition(playerStartX, playerStartY);
    this.player.setVelocity(0, 0);
    this.player.setRotation(0);
    this.player.clearTint();
    this.player.body.setDrag(0.50);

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

    this.turnState = 'PLAYER_INPUT';
    this.gameOverMusic.stop();
    this.gameMusic.play();
    this.enemyTurnLaunched = false;
    this.enemyTurnSettling = false;
    this.playerAttackedThisTurn = false;
    this.isDragging = false;
    this.isSlashing = false;
    this.isHitStopping = false;

    // 새 게임 1턴 아이템 스폰 체크
    this.trySpawnTurnItem();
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

  // 피격 위치에 24초식 매화검법 기술명 표기 (경지별 폰트 크기/색상 차별화, 24초식은 [극의] 강조)
  showSwordFormNotice(x, y, formIndex) {
    const idx = Math.min(formIndex - 1, SWORD_FORMS.length - 1);
    const form = SWORD_FORMS[idx];

    let titleColor = '#b8e6d8';
    let fontSize = '20px';
    let textStr = `${form.num}초식 ${form.name}`;

    if (form.num >= 24) {
      // 6단계 극의: 매화만리향
      titleColor = '#ffd700';
      fontSize = '28px';
      textStr = `★ 극의(極意) 24초식 ${form.name} ★`;
    } else if (form.num >= 17) {
      // 5단계 화경 (구 극의)
      titleColor = '#ff2a6d';
      fontSize = '25px';
    } else if (form.num >= 12) {
      // 4단계 난무
      titleColor = '#ff5388';
      fontSize = '23px';
    } else if (form.num >= 8) {
      // 3단계 중검
      titleColor = '#ff85a0';
      fontSize = '22px';
    } else if (form.num >= 4) {
      // 2단계 쾌검
      titleColor = '#ffb3cc';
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

  // 캐릭터 이동 경로를 따라 점점 좁아지며 은은하게 남는 매화 꽃길 궤적
  createBlossomTrail() {
    const moveAngle = Math.atan2(this.player.body.velocity.y, this.player.body.velocity.x);
    const backwardAngle = moveAngle + Math.PI;

    // 진행 방향의 직각(수직) 벡터
    const perpAngle = moveAngle + Math.PI / 2;

    // 경로 중심선 근처로 좁게 꽃잎 1~2장 배치 (부채꼴 확산 X, 중심선 수렴 꽃길)
    const count = this.turnComboCount >= 3 ? 2 : 1;

    for (let i = 0; i < count; i++) {
      const petalKey = Phaser.Math.RND.pick(
        this.turnComboCount >= 3
          ? ['petal_red', 'petal_pink', 'petal_white']
          : ['petal_pink', 'petal_white']
      );

      // 중심선 좌우 폭을 -5px ~ +5px 이내로 좁게 제한
      const lateralOffset = Phaser.Math.FloatBetween(-5.5, 5.5);
      const px = this.player.x + Math.cos(perpAngle) * lateralOffset;
      const py = this.player.y + Math.sin(perpAngle) * lateralOffset;

      const petal = this.add.sprite(px, py, petalKey);
      petal.setDepth(6);
      petal.setRotation(Phaser.Math.FloatBetween(0, Math.PI * 2));
      petal.setScale(Phaser.Math.FloatBetween(0.75, 1.05));
      petal.setAlpha(0.85);

      // 꽃잎이 빠르게 흩날리지 않고 제자리에 살며시 머물며 천천히 감속 (경로를 은은하게 유지)
      const driftDist = Phaser.Math.Between(6, 14);
      const targetX = petal.x + Math.cos(backwardAngle) * driftDist;
      const targetY = petal.y + Math.sin(backwardAngle) * driftDist;

      this.tweens.add({
        targets: petal,
        x: targetX,
        y: targetY,
        rotation: petal.rotation + Phaser.Math.FloatBetween(-0.8, 0.8),
        alpha: 0,
        scaleX: 0.4,
        scaleY: 0.4,
        duration: Phaser.Math.Between(750, 1100), // 길고 은은한 꽃길 지속시간
        ease: 'Sine.easeOut',
        onComplete: () => petal.destroy()
      });
    }
  }

  // 화려한 적 처치 연출
  triggerEnemyDeathEffects(enemy, hitAngle) {
    const ex = enemy.x;
    const ey = enemy.y;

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

      slicePiece.lineStyle(2, 0xff7096, 1);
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

    // 2) 기본 처치 꽃잎 (티어 기술의 꽃잎 연출을 살리도록 3장만)
    for (let i = 0; i < 3; i++) {
      const petalKey = Phaser.Math.RND.pick(['petal_pink', 'petal_red', 'petal_white']);
      const petal = this.add.sprite(ex, ey, petalKey);
      petal.setDepth(16);
      petal.setRotation(Phaser.Math.FloatBetween(0, Math.PI * 2));
      petal.setScale(Phaser.Math.FloatBetween(0.8, 1.25));

      const pAngle = hitAngle + (i - 1) * 0.24 + Phaser.Math.FloatBetween(-0.12, 0.12);
      const pDist = Phaser.Math.Between(35, 85);
      const targetX = ex + Math.cos(pAngle) * pDist;
      const targetY = ey + Math.sin(pAngle) * pDist;

      this.tweens.add({
        targets: petal,
        x: targetX,
        y: targetY,
        rotation: petal.rotation + Phaser.Math.FloatBetween(-2, 2),
        alpha: 0,
        scaleX: 0.4,
        scaleY: 0.4,
        duration: Phaser.Math.Between(450, 650),
        ease: 'Cubic.easeOut',
        onComplete: () => petal.destroy()
      });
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
        color: 0x0c0a08,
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
    this.player.body.setDrag(0.50);
    this.playerAttackedThisTurn = false;
    this.enemyTurnLaunched = false;
    this.enemyTurnSettling = false;

    const livingEnemies = this.enemies.getChildren().filter(e => e.isAlive);

    // 이번 턴 적들의 플레이어 피격 상태 초기화 (동일 턴 적당 1회 피격 제한)
    livingEnemies.forEach(e => {
      e.hasHitPlayerThisTurn = false;
      if (e.body) e.body.setDrag(0.85);
    });

    if (livingEnemies.length === 0) {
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

        if (pattern === 1) {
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
    this.turnState = 'RESPAWN';
    this.turnComboCount = 0;
    this.turnComboBonusGranted = false;
    this.updateComboHUD();
    this.player.clearTint();
    this.blade.clearTint();
    this.player.body.setDrag(0.50);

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
        this.createEnemy(pos.x, pos.y);
      }
    }

    // 새 적 생성 완료 후(스케일 등장 250ms) 캐릭터 턴으로 변경하여 공격 가능 상태로 전환 및 새 턴 아이템 스폰 체크
    this.time.delayedCall(280, () => {
      if (!this.isGameOver) {
        this.turnState = 'PLAYER_INPUT';
        this.trySpawnTurnItem();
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

  // 6단계 경지별 발도 베기 모션 및 참격 연출 (24초식 매화만리향은 6단계 궁극의 극의)
  triggerSlash(targetAngle, comboCount, targetX, targetY) {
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

    // 참격 검기 렌더링
    this.drawSlashByTier(targetAngle, tier, targetX, targetY);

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

    if (this.turnState === 'PLAYER_MOVING') {
      const speed = this.player.body.velocity.length();

      // 히트스톱 중이 아닐 때 이동 경로를 따라 은은한 매화 꽃길 생성
      if (!this.isHitStopping && this.turnComboCount >= 1 && speed > 50) {
        const now = this.time.now;
        const interval = this.turnComboCount >= 3 ? 32 : 46;
        if (now - this.lastPetalTime > interval) {
          this.lastPetalTime = now;
          this.createBlossomTrail();
        }
      }

      if (!this.isHitStopping) {
        // 기본 임계값 65px/s에서 콤보당 15px/s씩 높여 턴 템포를 유지
        const stopThreshold = 65 + this.turnComboCount * 15;

        if (speed > stopThreshold) {
          const moveAngle = Math.atan2(this.player.body.velocity.y, this.player.body.velocity.x);
          this.player.setRotation(moveAngle);
          if (!this.isSlashing) {
            this.swordContainer.setRotation(moveAngle);
          }
        } else {
          // 플레이어 정지 -> 적 턴 전환
          this.player.setVelocity(0, 0);
          this.turnComboCount = 0;
          this.updateComboHUD();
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
