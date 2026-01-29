var game;
setTimeout(function () {
  window.scrollTo(0, 1);
  var SpilData = { id: "576742227280298225" };
  GameAPI.loadAPI(function (apiInstance) {
    if (window.console && window.console.log) {
      console.log("GameAPI version " + apiInstance.version + " loaded!");
      loadedAPI(apiInstance);
    }
  }, SpilData);
}, 100);

function resumeGame() {
  console.log("resume");
  if (!MainGame.isMusicMuted) game.sound.mute = false;
  game.paused = false;
  if (MainGame.isGDfrom == 0) game.state.start("Game");
  else game.state.start("Score");
}
function pauseGame() {
  console.log("Pause game");
  if (!MainGame.isMusicMuted) game.sound.mute = true;
  game.paused = true;
}
function initGDAPI() {
    // GameAPI.Adwrapper.init();
    // MainGame.isGDapiLoaded = true;
}
var MainGame = {
  Config: {
    SOURCE_GAME_WIDTH: 536,
    SOURCE_GAME_HEIGHT: 370,
    WORLD_SCALE: 1,
    GAME_WIDTH: 536,
    GAME_HEIGHT: 370,
    HALF_GAME_WIDTH: 536 / 2,
    HALF_GAME_HEIGHT: 370 / 2,
    DEVICE_RATIO: 1
  },
  isGDVersion: true,
  isGDapiLoaded: true,
  isGDfrom: 0,
  sdvigX: 0,
  oldWorldX: 0,
  oldWorldY: 0,
  loadIncorrect: false,
  weakDevice: false,
  orientated: false,
  onDesktop: false,
  debug: false,
  fadeColor: 0,
  textFPS: null,
  showFPS: false,
  isPaused: false,
  isGoAway: false,
  isMusicMuted: false,
  isMusicPlaying: -1,
  nextState: null,
  isNextLevel: false,
  miniGame: 0,
  lifes: 0,
  lostLevel: false,
  fasterNum: 0,
  levelPlayed: 0,
  score_n: 0,
  score_t: 0,
  numLevel: 0,
  numDifficult: 0,
  ciclLevel: 0,
  arrGames: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
  s_musicM: null,
  s_musicG1: null,
  s_musicG2: null,
  s_musicG3: null,
  s_musicG4: null,
  s_musicG5: null,
  s_sounds1: null,
  s_sounds2: null,
  s_sounds3: null,
  linkLogoAPI: null,
  linkMoreAPI: null,
  linkTweetAPI: null,
  logoIsLoaded: false,
  linkAPI: null,
  gameOver: false,
  firstTime: true,
  clickOne1: false,
  clickOne2: false,
  firstGo: true,
  highscore: 0,
};
SimpleButton = function (
  game,
  kuda,
  x,
  y,
  key,
  frame,
  callback,
  animationScale
) {
  this.game = game;
  if (kuda == null) this.button = this.game.add.sprite(x, y, key, frame);
  else this.button = kuda.add(this.game.add.sprite(x, y, key, frame));
  this.button.game = this.game;
  this.button.anchor.setTo(0.5, 0.5);
  this.button.inputEnabled = true;
  if (this.game.device.desktop) this.button.input.useHandCursor = true;
  this.button.events.onInputDown.add(function () {
    this.game.add
      .tween(this.button.scale)
      .to({ x: 0.9, y: 0.9 }, 200, Phaser.Easing.Cubic.Out, true);
    this.game.add.tween(this.button.scale).to(
      {
        x: 1,
        y: 1,
      },
      200,
      Phaser.Easing.Cubic.Out,
      true,
      260
    );
    this.game.time.events.add(250, callback, this);
  }, this);
  if (typeof animationScale != "undefined")
    this.game.add
      .tween(this.button.scale)
      .to(
        { x: animationScale, y: animationScale },
        450,
        Phaser.Easing.Linear.None,
        true,
        0,
        -1,
        true
      );
  return this.button;
};
SimpleButtonGreenRed = function (
  game,
  kuda,
  x,
  y,
  key,
  frame,
  callback,
  animationScale
) {
  this.game = game;
  if (kuda == null) this.button = this.game.add.sprite(x, y, key, frame);
  else this.button = kuda.add(this.game.add.sprite(x, y, key, frame));
  this.button.game = this.game;
  this.button.anchor.setTo(0.5, 0.5);
  this.button.inputEnabled = true;
  if (this.game.device.desktop) this.button.input.useHandCursor = true;
  this.button.events.onInputDown.add(function () {
    this.game.add
      .tween(this.button.scale)
      .to({ x: 0.9, y: 0.9 }, 50, Phaser.Easing.Cubic.Out, true);
    this.game.add
      .tween(this.button.scale)
      .to({ x: 1, y: 1 }, 50, Phaser.Easing.Cubic.Out, true, 260);
    this.game.time.events.add(250, callback, this);
  }, this);
  if (typeof animationScale != "undefined")
    this.game.add
      .tween(this.button.scale)
      .to(
        { x: animationScale, y: animationScale },
        120,
        Phaser.Easing.Linear.None,
        true,
        0,
        -1,
        true
      );
  return this.button;
};
function loadedAPI(apiInstance) {
//   if (MainGame.logoIsLoaded) return;
  var targetWidth = 536 + 64;
  var targetHeight = 370 + 64;
  var deviceRatio = 0;
  if (window.innerWidth > window.innerHeight)
    deviceRatio = window.innerWidth / window.innerHeight;
  else {
    deviceRatio = window.innerHeight / window.innerWidth;
    MainGame.loadIncorrect = true;
  }
  var newRatio = (targetHeight / targetWidth) * deviceRatio;
  var newWidth = targetWidth * newRatio;
  var newHeight = targetHeight;
  var gameWidth = newWidth;
  var gameHeight = newHeight;
  MainGame.sdvigX = Math.floor(Math.abs(newWidth - targetWidth) / 2);
  MainGame.Config.GAME_WIDTH = newWidth;
  MainGame.Config.GAME_HEIGHT = newHeight;
  MainGame.Config.SCREEN_MIDX = newWidth / 2;
  MainGame.Config.SCREEN_MIDY = newHeight / 2;
  MainGame.Config.DEVICE_RATIO = newRatio;
  game = new Phaser.Game(newWidth, newHeight, Phaser.AUTO);
  MainGame.linkLogoAPI = apiInstance.Branding.getLogo();
  MainGame.linkAPI = apiInstance;
  if (
    MainGame.linkLogoAPI.image != null &&
    MainGame.linkLogoAPI.image != false
  ) {
    MainGame.logoIsLoaded = true;
    apiInstance.Branding.listLinks();
    MainGame.linkMoreAPI = apiInstance.Branding.getLink("more_games");
    MainGame.linkTweetAPI = apiInstance.Branding.getLink("twitter");
  }
  game.state.add("Boot", MainGame.Boot, true);
  game.state.add("Preloader", MainGame.Preloader);
  game.state.add("Preloader2", MainGame.Preloader2);
  game.state.add("Menu", MainGame.MainMenu);
  game.state.add("Credits", MainGame.Credits);
  game.state.add("Game", MainGame.Game);
  game.state.add("Faster", MainGame.Faster);
  game.state.add("Score", MainGame.Score);
  game.state.add("BridgeWin", MainGame.BridgeWin);
  game.state.add("BridgeLose", MainGame.BridgeLose);
  setTimeout(function () {
    window.scrollTo(0, 0);
  }, 100);
}
function clickShare() {}
function continueGame() {
  game.state.start("Menu");
}
function addLogo(vX, vY, vScale, vIsCenter) {
  if (typeof vIsCenter === "undefined") vIsCenter = false;
  if (MainGame.logoIsLoaded === true) {
    var logo = game.add.sprite(vX, vY, "logoSponsor");
    if (vIsCenter) logo.anchor.setTo(0.5, 0.5);
    logo.scale.setTo(vScale, vScale);
    logo.inputEnabled = true;
    var action = MainGame.linkAPI.Branding.getLogo().action;
    logo.events.onInputDown.add(action);
  }
}
function addScore() {
  MainGame.score_n += 100;
  if (MainGame.numLevel % 3 == 0) MainGame.numDifficult++;
  MainGame.numLevel++;
  if (MainGame.score_n > 0) GameAPI.Score.submit(MainGame.score_n);
}
function addCiclNextGame() {
  MainGame.ciclLevel++;
  MainGame.levelPlayed++;
  if (MainGame.ciclLevel > 10) {
    MainGame.ciclLevel = 1;
    var last_game = MainGame.arrGames[9];
    shuffleArr(MainGame.arrGames);
    var temp = MainGame.arrGames[1];
    if (last_game == MainGame.arrGames[0]) {
      MainGame.arrGames[0] = temp;
      MainGame.arrGames[1] = last_game;
    }
  }
}
function showFps(vX) {
  game.time.advancedTiming = true;
  MainGame.textFPS = game.add.text(MainGame.sdvigX + 10, 70, "FPS", {
    font: "28px Arial",
    fill: "#000000",
    align: "center",
  });
  MainGame.textFPS.fixedToCamera = true;
}
function trace(a) {
  console.log(a);
}
function clickOneBack1() {
  MainGame.clickOne1 = false;
}
function clickOneBack2() {
  MainGame.clickOne2 = false;
}
function clickSplash() {
  if (MainGame.logoIsLoaded === true) {
    var splashScreenData = MainGame.linkAPI.Branding.getSplashScreen();
    if (splashScreenData.action != null) splashScreenData.action();
  }
}
function clearGame() {
  game.tweens.removeAll();
}
function goToState(pNextState) {
  game.tweens.removeAll();
  var spr_bg = this.game.add.graphics(0, 0);
  spr_bg.beginFill(MainGame.fadeColor, 1);
  spr_bg.drawRect(0, 0, this.game.width, this.game.height);
  spr_bg.alpha = 0;
  spr_bg.endFill();
  MainGame.nextState = pNextState;
  var s = this.game.add.tween(spr_bg);
  s.to({ alpha: 1 }, 200, Phaser.Easing.Linear.None);
  s.onComplete.add(this.changeState, this);
  s.start();
}
function goChangeState(pNextState) {
  game.tweens.removeAll();
  var spr_bg = this.game.state.states.Game.panelScreen.add(
    this.game.add.graphics(-MainGame.sdvigX, 0)
  );
  spr_bg.beginFill(MainGame.fadeColor, 1);
  spr_bg.drawRect(0, 0, this.game.width, this.game.height);
  spr_bg.alpha = 0;
  spr_bg.endFill();
  MainGame.nextState = pNextState;
  var s = this.game.add.tween(spr_bg);
  s.to({ alpha: 1 }, 400, Phaser.Easing.Linear.None);
  s.onComplete.add(this.changeState, this);
  s.start();
}
function changeState() {
  this.game.state.start(MainGame.nextState);
  if (MainGame.isNextLevel) this.game.state.start("Game");
}
function fadeOut() {
  var spr_bg = this.game.add.graphics(0, 0);
  spr_bg.beginFill(MainGame.fadeColor, 1);
  spr_bg.drawRect(0, 0, this.game.width, this.game.height);
  spr_bg.alpha = 1;
  spr_bg.endFill();
  game.add
    .tween(spr_bg)
    .to({ alpha: 0 }, 150, Phaser.Easing.Linear.None)
    .start();
}
function clearSaves() {}
function muteSounds(btn) {
  this.game.add
    .tween(btn.scale)
    .to({ x: 0.9, y: 0.9 }, 200, Phaser.Easing.Cubic.Out, true);
  this.game.add
    .tween(btn.scale)
    .to({ x: 1, y: 1 }, 200, Phaser.Easing.Cubic.Out, true, 260);
  if (game.sound.mute) btn.frameName = "btn_sound_on_0000";
  else btn.frameName = "btn_sound_off_0000";
  game.sound.mute = !game.sound.mute;
  MainGame.isMusicMuted = game.sound.mute;
}
function playMusic(num) {
  if (MainGame.isMusicPlaying === num) return;
  if (game.device.webAudio) {
    stopMusic();
    switch (num) {
      case 0:
        MainGame.s_musicM.play("", 0, 0.5, true);
        break;
      case 1:
        MainGame.s_musicG1.play("", 0, 0.5, true);
        break;
      case 2:
        MainGame.s_musicG2.play("", 0, 0.5, true);
        break;
      case 3:
        MainGame.s_musicG3.play("", 0, 0.5, true);
        break;
      case 4:
        MainGame.s_musicG4.play("", 0, 0.5, true);
        break;
      case 5:
        MainGame.s_musicG5.play("", 0, 0.5, true);
        break;
    }
    MainGame.isMusicPlaying = num;
  } else {
    MainGame.s_musicM.play("", 0, 1, true);
    MainGame.isMusicPlaying = num;
  }
}
function stopMusic() {
  if (game.device.webAudio) {
    MainGame.isMusicPlaying = -1;
    if (MainGame.s_musicM != null) MainGame.s_musicM.stop();
    if (MainGame.s_musicG1 != null) MainGame.s_musicG1.stop();
    if (MainGame.s_musicG2 != null) MainGame.s_musicG2.stop();
    if (MainGame.s_musicG3 != null) MainGame.s_musicG3.stop();
    if (MainGame.s_musicG4 != null) MainGame.s_musicG4.stop();
    if (MainGame.s_musicG5 != null) MainGame.s_musicG5.stop();
  }
}
function playSound(num) {
  switch (num) {
    case 1:
      MainGame.s_sounds1.play();
      break;
    case 2:
      MainGame.s_sounds2.play();
      break;
    case 3:
      MainGame.s_sounds3.play();
      break;
  }
}
function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
function shuffleArr(o) {
  for (
    var j, x, i = o.length;
    i;
    j = Math.floor(Math.random() * i), x = o[--i], o[i] = o[j], o[j] = x
  );
  return o;
}
MainGame.BridgeLose = function (game) {
  this.boom = null;
  this.dodik2 = null;
  this.dodik3 = null;
};
MainGame.BridgeLose.prototype = {
  create: function () {
    var bgm1 = game.add.sprite(MainGame.oldWorldX, 0, "bg_skiing_ravine");
    bgm1.anchor.setTo(0.5, 0);
    this.layerMain = game.add.group();
    this.layerMain.x = MainGame.sdvigX;
    game.time.events.add(1200, this.goScore, this);
    this.dodik = this.layerMain.add(game.add.sprite(276, 250, "ss_skiing"));
    this.dodik.anchor.setTo(0.5, 0.5);
    this.dodik.animations.add(
      "pataka_brown_dead",
      Phaser.Animation.generateFrameNames("pataka_brown_dead_", 0, 14, "", 4),
      30
    );
    this.dodik.animations.play("pataka_brown_dead", 30);
    this.boom = this.layerMain.add(
      game.add.sprite(230, -150, "ss_skiing", "pataka_blue_down3_0000")
    );
    this.tweenBoom = game.add
      .tween(this.boom)
      .to({ y: 140 }, 300, Phaser.Easing.Linear.None, true, 100);
    this.tweenBoom.onComplete.add(function () {
      game.state.states.BridgeLose.boom.kill();
    });
  },
  goScore: function () {
    this.state.start("Score");
  },
};
MainGame.BridgeWin = function (game) {
  this.dodik1 = null;
  this.dodik2 = null;
  this.dodik3 = null;
};
MainGame.BridgeWin.prototype = {
  create: function () {
    var bgm1 = game.add.sprite(MainGame.oldWorldX, 0, "bg_bridge_win");
    bgm1.anchor.setTo(0.5, 0);
    this.layerMain = game.add.group();
    this.layerMain.x = MainGame.sdvigX;
    game.time.events.add(1500, this.nextGame, this);
    this.dodik = this.layerMain.add(game.add.sprite(220, 195, "ss_skiing"));
    this.dodik.anchor.setTo(0.5, 0.5);
    this.dodik.animations.add(
      "pataka_brown_happy",
      Phaser.Animation.generateFrameNames("pataka_brown_happy_", 0, 30, "", 4),
      30
    );
    this.dodik.animations.play("pataka_brown_happy", 30, true);
  },
  nextGame: function () {
    addScore();
    this.state.start("Score");
  },
};
MainGame.Credits = function (game) {
  this.musicButton = null;
  this.backButton = null;
};
MainGame.Credits.prototype = {
  create: function () {
    var bgm1 = game.add.sprite(MainGame.oldWorldX, 0, "bg_credits");
    bgm1.anchor.setTo(0.5, 0);
    this.layerMain = game.add.group();
    this.layerMain.x = MainGame.sdvigX;
    addLogo(MainGame.sdvigX, MainGame.Config.GAME_HEIGHT * 0.85, 0.8, false);
    this.musicButton = this.layerMain.add(
      game.add.sprite(503, 28, "ss_main", "btn_sound_on_0000")
    );
    this.musicButton.anchor.setTo(0.5, 0.5);
    this.musicButton.inputEnabled = true;
    this.musicButton.events.onInputDown.add(muteSounds, this);
    if (MainGame.isMusicMuted)
      this.musicButton.frameName = "btn_sound_off_0000";
    this.backButton = this.layerMain.add(
      game.add.sprite(
        268,
        MainGame.Config.GAME_HEIGHT * 0.83,
        "ss_main",
        "btn_back_0000"
      )
    );
    this.backButton.anchor.setTo(0.5, 0.5);
    this.backButton.inputEnabled = true;
    this.backButton.events.onInputDown.add(this.goToMenu, this);
  },
  goToMenu: function () {
    goToState("Menu");
  },
};
MainGame.Game = function (game) {
  this.layerMain = null;
  this.timebar = null;
  this.timebar_back = null;
  this.tweenBar = null;
  this.TIMER_LEVEL = 0;
  this.gameStop = false;
  this.pauseButton = null;
  this.musicButton = null;
  this.menuButton = null;
  this.continueButton = null;
  this.moreButton = null;
};
MainGame.Game.prototype = {
  create: function () {
    // if (MainGame.isGDapiLoaded) GameAPI.GameBreak.request(() => {pauseGame()}, () => {resumeGame()});
    game.stage.backgroundColor = "#0E93CB";
    this.TIMER_LEVEL = 5e3;
    var arBacki = [
      "bg_deer",
      "bg_battle",
      "bg_christmastree",
      "bg_tongue",
      "bg_skiing",
      "bg_slapstick",
      "bg_axe",
      "bg_grinch",
      "bg_kiss",
      "bg_cats",
    ];
    var bgm = game.add.sprite(
      MainGame.oldWorldX,
      0,
      arBacki[MainGame.miniGame - 1]
    );
    bgm.anchor.setTo(0.5, 0);
    switch (MainGame.numDifficult) {
      case 1:
        playMusic(1);
        break;
      case 2:
        playMusic(2);
        break;
      case 3:
        playMusic(3);
        break;
      case 4:
        playMusic(4);
        break;
      default:
        playMusic(5);
        break;
    }
    this.layerMain = game.add.group();
    this.layerMain.x = MainGame.sdvigX;
    switch (MainGame.miniGame) {
      case 1:
        this.initGame1();
        break;
      case 2:
        this.initGame2();
        break;
      case 3:
        this.initGame3();
        break;
      case 4:
        this.initGame4();
        break;
      case 5:
        this.initGame5();
        break;
      case 6:
        this.initGame6();
        break;
      case 7:
        this.initGame7();
        break;
      case 8:
        this.initGame8();
        break;
      case 9:
        this.initGame9();
        break;
      case 10:
        this.initGame10();
        break;
    }
    this.timebar_back = this.layerMain.add(game.add.sprite(1, 0, "box"));
    this.timebar_back.alpha = 0.5;
    this.timebar_back.width = 536;
    this.timebar = this.layerMain.add(game.add.sprite(1, 0, "box"));
    this.timebar.width = 536;
    this.tweenBar = game.add.tween(this.timebar);
    this.tweenBar.to({ width: 0 }, this.TIMER_LEVEL, "Linear", true);
    this.tweenBar.onComplete.add(this.finishTime, this);
    this.tweenBar.start();
    this.gameStop = false;
    MainGame.lostLevel = false;
    addLogo(MainGame.sdvigX, 18, 0.8, false);
    game.input.onDown.add(this.clickStage, this);
    MainGame.isPaused = false;
    this.layerTop = this.layerMain.add(game.add.group());
    var backPS = game.add.sprite(0, 0, "bg_pause");
    backPS.x = -100;
    this.layerTop.add(backPS);
    this.layerTop.visible = false;
    this.musicButton = this.layerTop.add(
      game.add.sprite(445, 40, "ss_main", "btn_sound_on_0000")
    );
    this.musicButton.anchor.setTo(0.5, 0.5);
    var textPause = this.layerTop.add(
      game.add.sprite(268, 160, "ss_main", "txt_paused_0000")
    );
    textPause.anchor.setTo(0.5, 0.5);
    var pauseDod = this.layerTop.add(
      game.add.sprite(268 - 10, 80, "ss_main", "man_0000")
    );
    pauseDod.anchor.setTo(0.5, 0.5);
    this.menuButton = this.layerTop.add(
      game.add.sprite(
        130,
        MainGame.Config.GAME_HEIGHT * 0.56,
        "ss_main",
        "btn_home_0000"
      )
    );

    this.menuButton.inputEnabled = true;
    this.menuButton.events.onInputDown.add(() => { game.state.start("Menu") }, this);

    this.continueButton = this.layerTop.add(
      game.add.sprite(
        288,
        MainGame.Config.GAME_HEIGHT * 0.56,
        "ss_main",
        "btn_continue_0000"
      )
    );

    this.continueButton.inputEnabled = true;
    this.continueButton.events.onInputDown.add(() => { game.paused = false }, this);

    // this.moreButton = this.layerTop.add(
    //   game.add.sprite(
    //     168,
    //     MainGame.Config.GAME_HEIGHT * 0.79,
    //     "ss_main",
    //     "btn_moregames_0000"
    //   )
    // );
    this.pauseButton = this.layerMain.add(
      game.add.sprite(445 + 60, 40, "ss_main", "btn_pause_0000")
    );
    this.pauseButton.anchor.setTo(0.5, 0.5);
    this.pauseButton.inputEnabled = true;
    this.pauseButton.events.onInputDown.add(this.pauseGame, this);
    this.loseLevel = 0;
  },
  clickStage: function () {
    if (!MainGame.isPaused) return;
    var clickPosX = this.game.input.x - MainGame.sdvigX;
    var clickPosY = this.game.input.y;
    if (
      clickPosY < this.pauseButton.y + 20 &&
      clickPosX > this.pauseButton.x - 25
    )
      this.pauseGame();
    else if (
      clickPosX > this.musicButton.x - 25 &&
      clickPosX < this.musicButton.x + 25 &&
      clickPosY > this.musicButton.y - 20 &&
      clickPosY < this.musicButton.y + 20
    )
      muteSounds(this.musicButton);
    if (
      clickPosX > 170 &&
      clickPosX < 365 &&
      clickPosY > 280 &&
      clickPosY < 340
    ) {
      if (MainGame.logoIsLoaded && !MainGame.linkMoreAPI.error)
        MainGame.linkMoreAPI.action();
    } else if (
      clickPosX > 290 &&
      clickPosX < 410 &&
      clickPosY > 200 &&
      clickPosY < 265
    )
      this.pauseGame();
    else if (
      clickPosX > 130 &&
      clickPosX < 250 &&
      clickPosY > 200 &&
      clickPosY < 265
    ) {
      game.paused = false;
      if (MainGame.isMusicMuted) game.sound.setMute();
      else game.sound.unsetMute();
      this.state.start("Menu");
    } else if (clickPosX < 100 && clickPosY < 60)
      if (MainGame.logoIsLoaded && !MainGame.linkMoreAPI.error)
        MainGame.linkLogoAPI.action();
  },
  pauseGame: function () {
    if (this.gameStop) return;
    MainGame.isPaused = !MainGame.isPaused;
    game.paused = MainGame.isPaused;
    this.layerTop.visible = MainGame.isPaused;
    if (MainGame.isMusicMuted) game.sound.setMute();
    else game.sound.unsetMute();
    if (game.sound.mute) this.musicButton.frameName = "btn_sound_off_0000";
    else this.musicButton.frameName = "btn_sound_on_0000";
  },
  update: function () {
    if (MainGame.isPaused) return;
    switch (MainGame.miniGame) {
      case 1:
        this.updateGame1();
        break;
      case 2:
        this.updateGame2();
        break;
      case 3:
        this.updateGame3();
        break;
      case 7:
        this.updateGame7();
        break;
      case 8:
        this.updateGame8();
        break;
      case 9:
        this.updateGame9();
        break;
    }
  },
  finishTime: function () {
    this.gameStop = true;
    this.pauseButton.visible = false;
    switch (MainGame.miniGame) {
      case 1:
        this.winGame1();
        break;
      case 2:
        this.checkWhoWin2();
        break;
      case 3:
        this.loseGame3();
        break;
      case 4:
        this.winGame4();
        break;
      case 5:
        this.loseGame5();
        break;
      case 6:
        this.loseGame6();
        break;
      case 7:
        this.winGame7();
        break;
      case 8:
        this.loseGame8();
        break;
      case 9:
        this.loseGame9();
        break;
      case 10:
        this.loseGame10();
        break;
    }
  },
  clearGame: function () {
    if (MainGame.isGDVersion) {
      if (MainGame.isGDapiLoaded) {
        MainGame.isGDfrom = 1;
        GameAPI.GameBreak.request(() => {pauseGame()}, () => {resumeGame()});
      }
    } else this.state.start("Score");
    addScore();
  },
  loseGame: function () {
    if (MainGame.lostLevel) return;
    MainGame.lostLevel = true;
    MainGame.lifes--;
    if (MainGame.isGDVersion) {
      if (MainGame.isGDapiLoaded) {
        MainGame.isGDfrom = 1;
        GameAPI.GameBreak.request(() => {pauseGame()}, () => {resumeGame()});
      }
    } else this.state.start("Score");
  },
  initGame1: function () {
    switch (MainGame.numDifficult) {
      case 1:
        this.TIMER_LEVEL = 6e3;
        break;
      case 2:
        this.TIMER_LEVEL = 5500;
        break;
      case 3:
        this.TIMER_LEVEL = 5e3;
        break;
      case 4:
        this.TIMER_LEVEL = 4500;
        break;
      case 5:
        this.TIMER_LEVEL = 4e3;
        break;
      case 6:
        this.TIMER_LEVEL = 3500;
        break;
      default:
        this.TIMER_LEVEL = 3e3;
        break;
    }
    this.stolb1 = this.layerMain.add(
      game.add.sprite(620, 240, "ss_deer", "stolb_0000")
    );
    this.stolb1.alpha = 0;
    this.stolb2 = this.layerMain.add(
      game.add.sprite(620, 240, "ss_deer", "stolb_0000")
    );
    this.stolb2.alpha = 0;
    this.stolb3 = this.layerMain.add(
      game.add.sprite(620, 240, "ss_deer", "stolb_0000")
    );
    this.stolb3.alpha = 0;
    this.stolb4 = this.layerMain.add(
      game.add.sprite(620, 240, "ss_deer", "stolb_0000")
    );
    this.stolb4.alpha = 0;
    this.stolb5 = this.layerMain.add(
      game.add.sprite(620, 240, "ss_deer", "stolb_0000")
    );
    this.stolb5.alpha = 0;
    this.box = this.layerMain.add(game.add.sprite(210, 260, "box"));
    this.box.scale.setTo(5, 4.2);
    this.box.alpha = 0;
    this.box1 = this.layerMain.add(game.add.sprite(600, 240, "box"));
    this.box1.scale.setTo(4, 6);
    this.box1.alpha = 0;
    this.box2 = this.layerMain.add(game.add.sprite(600, 240, "box"));
    this.box2.scale.setTo(4, 6);
    this.box2.alpha = 0;
    this.box3 = this.layerMain.add(game.add.sprite(600, 240, "box"));
    this.box3.scale.setTo(4, 6);
    this.box3.alpha = 0;
    this.box4 = this.layerMain.add(game.add.sprite(600, 240, "box"));
    this.box4.scale.setTo(4, 6);
    this.box4.alpha = 0;
    this.box5 = this.layerMain.add(game.add.sprite(600, 240, "box"));
    this.box5.scale.setTo(4, 6);
    this.box5.alpha = 0;
    this.arrStolbs = [
      this.stolb1,
      this.stolb2,
      this.stolb3,
      this.stolb4,
      this.stolb5,
    ];
    this.dodik = this.layerMain.add(game.add.sprite(268 - 40, 225, "ss_deer"));
    this.dodik.anchor.setTo(0.5, 0.5);
    this.dodik.animations.add(
      "deer_run",
      Phaser.Animation.generateFrameNames("deer_run_", 0, 14, "", 4),
      30
    );
    this.dodik.animations.add(
      "deer_jump",
      Phaser.Animation.generateFrameNames("deer_jump_", 0, 24, "", 4),
      30
    );
    this.dodik.animations.add(
      "deer_dead",
      Phaser.Animation.generateFrameNames("deer_dead_", 0, 4, "", 4),
      30
    );
    this.dodik.animations.play("deer_run", 30, true);
    this.speedStolb = 5 + 5e3 / this.TIMER_LEVEL;
    this.g1_speedJump = Math.ceil((this.TIMER_LEVEL / 18) * 10) / 10;
    this.canClickGame1 = true;
    this.isWinGame1 = false;
    game.input.onDown.add(this.clickGame1, this);
    this.countStolbs = 0;
    var timerLoop = this.TIMER_LEVEL / 6;
    this.timerG1 = game.time.create(false);
    this.timerG1.loop(timerLoop, this.updateCounterG1, this);
    this.timerG1.start();
    this.updateCounterG1();
  },
  updateGame1: function () {
    if (this.gameStop || MainGame.isPaused) return;
    for (var i = 0; i < this.countStolbs; i++) {
      this.arrStolbs[i].x -= this.speedStolb;
      if (this.arrStolbs[i].x < -100)
        if (this.arrStolbs[i].alpha == 1)
          game.add
            .tween(this.arrStolbs[i])
            .to({ alpha: 0 }, 300, Phaser.Easing.Linear.None, true);
    }
    this.box1.x = this.stolb1.x + 60;
    this.box2.x = this.stolb2.x + 60;
    this.box3.x = this.stolb3.x + 60;
    this.box4.x = this.stolb4.x + 60;
    this.box5.x = this.stolb5.x + 60;
    this.box.y = this.dodik.y;
    if (this.canClickGame1) {
      if (this.checkOverlap(this.box, this.box1)) this.loseGame1();
      if (this.checkOverlap(this.box, this.box2)) this.loseGame1();
      if (this.checkOverlap(this.box, this.box3)) this.loseGame1();
      if (this.checkOverlap(this.box, this.box4)) this.loseGame1();
      if (this.checkOverlap(this.box, this.box5)) this.loseGame1();
    }
  },
  clickGame1: function () {
    if (this.gameStop || MainGame.isPaused) return;
    if (this.game.input.y < 60 && this.game.input.x > 470) return;
    if (this.canClickGame1) {
      this.canClickGame1 = false;
      this.dodik.animations.play("deer_jump", 30, true);
      this.tweenJump = game.add.tween(this.dodik).to(
        {
          y: this.dodik.y - 140,
        },
        this.g1_speedJump,
        Phaser.Easing.Linear.None,
        true,
        0,
        0,
        true
      );
      this.tweenJump.onComplete.add(function () {
        game.state.states.Game.dodik.animations.play("deer_run", 30, true);
        game.state.states.Game.canClickGame1 = true;
      });
    }
  },
  updateCounterG1: function () {
    this.countStolbs++;
    if (this.countStolbs == 1)
      game.add
        .tween(this.stolb1)
        .to({ alpha: 1 }, 300, Phaser.Easing.Linear.None, true);
    if (this.countStolbs == 2)
      game.add
        .tween(this.stolb2)
        .to({ alpha: 1 }, 300, Phaser.Easing.Linear.None, true);
    if (this.countStolbs == 3)
      game.add
        .tween(this.stolb3)
        .to({ alpha: 1 }, 300, Phaser.Easing.Linear.None, true);
    if (this.countStolbs == 4)
      game.add
        .tween(this.stolb4)
        .to({ alpha: 1 }, 300, Phaser.Easing.Linear.None, true);
    if (this.countStolbs == 5) {
      game.add
        .tween(this.stolb5)
        .to({ alpha: 1 }, 300, Phaser.Easing.Linear.None, true);
      this.timerG1.stop();
    }
  },
  checkOverlap: function (spriteA, spriteB) {
    var boundsA = spriteA.getBounds();
    var boundsB = spriteB.getBounds();
    return Phaser.Rectangle.intersects(boundsA, boundsB);
  },
  loseGame1: function () {
    this.gameStop = true;
    this.tweenBar.stop();
    this.pauseButton.visible = false;
    this.dodik.x += 35;
    this.dodik.y += 7;
    this.dodik.animations.play("deer_dead", 30, true);
    game.time.events.add(1500, this.loseGame, this);
  },
  winGame1: function () {
    this.isWinGame1 = true;
    this.gameStop = true;
    this.tweenBar.stop();
    this.pauseButton.visible = false;
    game.add
      .tween(this.dodik)
      .to({ x: 550 }, 1200, Phaser.Easing.Linear.None, true);
    game.time.events.add(1200, this.clearGame, this);
  },
  initGame2: function () {
    switch (MainGame.numDifficult) {
      case 1:
        this.g2_speedDodik = 45;
        break;
      case 2:
        this.g2_speedDodik = 40;
        break;
      case 3:
        this.g2_speedDodik = 35;
        break;
      case 4:
        this.g2_speedDodik = 30;
        break;
      case 5:
        this.g2_speedDodik = 25;
        break;
      case 6:
        this.g2_speedDodik = 20;
        break;
      default:
        this.g2_speedDodik = 15;
        break;
    }
    if (!MainGame.onDesktop) this.g2_speedDodik *= 0.5;
    game.input.onDown.add(this.clickGame2, this);
    var line3 = this.layerMain.add(
      game.add.sprite(268, 307, "ss_battle", "line3_0000")
    );
    line3.anchor.setTo(0.5, 0.5);
    var line2 = this.layerMain.add(
      game.add.sprite(268, 300, "ss_battle", "line2_0000")
    );
    line2.anchor.setTo(0.5, 0.5);
    this.linePower = this.layerMain.add(
      game.add.sprite(268 - 478 / 2, 300, "ss_battle", "line1_0000")
    );
    this.linePower.anchor.setTo(0, 0.5);
    this.powerDodMax = 1e3;
    this.powerDod = this.powerDodMax / 2;
    this.linePower.scale.x = this.powerDod / this.powerDodMax;
    this.dodik = this.layerMain.add(game.add.sprite(220, 191, "ss_battle"));
    this.dodik.anchor.setTo(0.5, 0.5);
    this.dodik.animations.add(
      "dodDIG_stop",
      Phaser.Animation.generateFrameNames("dodDIG_stop_", 0, 14, "", 4),
      30
    );
    this.dodik.animations.add(
      "dodDIG_attack",
      Phaser.Animation.generateFrameNames("dodDIG_attack_", 0, 8, "", 4),
      30
    );
    this.dodik.animations.add(
      "dodDIG_dance",
      Phaser.Animation.generateFrameNames("dodDIG_dance_", 0, 25, "", 4),
      30
    );
    this.dodik.animations.add(
      "dodDIG_punch2",
      Phaser.Animation.generateFrameNames("dodDIG_punch2_", 0, 18, "", 4),
      30
    );
    this.dodik.animations.play("dodDIG_stop", 30, true);
    this.bear = this.layerMain.add(game.add.sprite(315, 185, "ss_battle"));
    this.bear.anchor.setTo(0.5, 0.5);
    this.bear.animations.add(
      "chiken_stop",
      Phaser.Animation.generateFrameNames("chiken_stop_", 0, 14, "", 4),
      30
    );
    this.bear.animations.add(
      "chiken_attack",
      Phaser.Animation.generateFrameNames("chiken_attack_", 0, 8, "", 4),
      30
    );
    this.bear.animations.add(
      "chiken_dead",
      Phaser.Animation.generateFrameNames("chiken_dead_", 0, 12, "", 4),
      30
    );
    this.bear.animations.play("chiken_stop", 30, true);
    this.textFight = this.layerMain.add(
      game.add.sprite(268, 90, "ss_battle", "textFight_0000")
    );
    this.textFight.anchor.setTo(0.5, 0.5);
    this.textFight.scale.setTo(0, 0);
    var tweenText = game.add
      .tween(this.textFight.scale)
      .to({ x: 1, y: 1 }, 500, Phaser.Easing.Back.InOut)
      .to({ x: 1.1, y: 1.1 }, 400, Phaser.Easing.Linear.None);
    tweenText.onComplete.add(this.tweenTextComplete, this);
    tweenText.start();
    game.time.events.add(1e3, this.g2_goBattle, this);
    this.g2_speedChika = 1;
  },
  tweenTextComplete: function () {
    this.textFight.kill();
  },
  g2_goBattle: function () {
    this.dodik.animations.play("dodDIG_attack", 30, true);
    this.dodik.x = 229;
    this.dodik.y = 185;
    this.bear.animations.play("chiken_attack", 30, true);
    this.bear.x = 304;
    this.bear.y = 184;
  },
  updateGame2: function () {
    if (this.gameStop) return;
    this.powerDod -= this.g2_speedChika;
    if (this.powerDod < 0) {
      this.powerDod = 0;
      this.loseGame2();
    }
    this.linePower.scale.x = this.powerDod / this.powerDodMax;
  },
  clickGame2: function () {
    if (this.gameStop || MainGame.isPaused) return;
    this.powerDod += this.g2_speedDodik;
    if (this.powerDod > this.powerDodMax) {
      this.powerDod = this.powerDodMax;
      this.linePower.scale.x = this.powerDod / this.powerDodMax;
      this.winGame2();
    }
  },
  checkWhoWin2: function () {
    if (this.powerDod >= this.powerDodMax / 2) this.winGame2();
    else this.loseGame2();
  },
  winGame2: function () {
    this.gameStop = true;
    this.tweenBar.stop();
    this.pauseButton.visible = false;
    game.time.events.add(1500, this.clearGame, this);
    this.dodik.x = 212;
    this.dodik.y = 190;
    this.bear.x = 322;
    this.bear.y = 195;
    this.dodik.animations.play("dodDIG_dance", 30, true);
    this.bear.animations.play("chiken_dead", 30);
  },
  loseGame2: function () {
    this.gameStop = true;
    this.tweenBar.stop();
    this.pauseButton.visible = false;
    game.time.events.add(1500, this.loseGame, this);
    this.dodik.x = 208;
    this.dodik.y = 190;
    this.bear.x = 315;
    this.bear.y = 185;
    this.dodik.animations.play("dodDIG_punch2", 30);
    this.bear.animations.play("chiken_stop", 30, true);
  },
  initGame3: function () {
    switch (MainGame.numDifficult) {
      case 1:
        this.g3_speedDodik = 45;
        break;
      case 2:
        this.g3_speedDodik = 40;
        break;
      case 3:
        this.g3_speedDodik = 35;
        break;
      case 4:
        this.g3_speedDodik = 30;
        break;
      case 5:
        this.g3_speedDodik = 25;
        break;
      case 6:
        this.g3_speedDodik = 20;
        break;
      default:
        this.g3_speedDodik = 15;
        break;
    }
    if (!MainGame.onDesktop) this.g3_speedDodik *= 0.5;
    this.g3_speedDodik *= 2;
    game.input.onDown.add(this.clickGame3, this);
    this.arm = this.layerMain.add(game.add.sprite(260, 80, "ss_star"));
    this.arm.anchor.setTo(0.5, 0.5);
    this.arm.animations.add(
      "star1",
      Phaser.Animation.generateFrameNames("star1_", 0, 3, "", 4),
      30
    );
    this.arm.animations.add(
      "star2",
      Phaser.Animation.generateFrameNames("star2_", 0, 3, "", 4),
      30
    );
    this.arm.animations.add(
      "star3",
      Phaser.Animation.generateFrameNames("star3_", 0, 3, "", 4),
      30
    );
    this.arm.animations.add(
      "star_dead",
      Phaser.Animation.generateFrameNames("star_dead_", 0, 37, "", 4),
      30
    );
    this.arm.animations.add(
      "star_win",
      Phaser.Animation.generateFrameNames("star_win_", 0, 27, "", 4),
      30
    );
    this.arm.animations.play("star2", 30, true);
    this.chair = this.layerMain.add(game.add.sprite(334, 220, "ss_star"));
    this.chair.anchor.setTo(0.5, 0.5);
    this.chair.animations.add(
      "chair1",
      Phaser.Animation.generateFrameNames("chair1_", 0, 3, "", 4),
      30
    );
    this.chair.animations.add(
      "chair2",
      Phaser.Animation.generateFrameNames("chair2_", 0, 3, "", 4),
      30
    );
    this.chair.animations.add(
      "chair3",
      Phaser.Animation.generateFrameNames("chair3_", 0, 3, "", 4),
      30
    );
    this.chair.animations.add(
      "chair_dead",
      Phaser.Animation.generateFrameNames("chair_dead_", 0, 37, "", 4),
      30
    );
    this.chair.animations.add(
      "chair_win",
      Phaser.Animation.generateFrameNames("chair_win_", 0, 27, "", 4),
      30
    );
    this.chair.animations.play("chair2", 30, true);
    this.dodik = this.layerMain.add(game.add.sprite(300, 117, "ss_star"));
    this.dodik.anchor.setTo(0.5, 0.5);
    this.dodik.animations.add(
      "dodDIG_yellow_1",
      Phaser.Animation.generateFrameNames("dodDIG_yellow_1_", 0, 3, "", 4),
      30
    );
    this.dodik.animations.add(
      "dodDIG_yellow_2",
      Phaser.Animation.generateFrameNames("dodDIG_yellow_2_", 0, 3, "", 4),
      30
    );
    this.dodik.animations.add(
      "dodDIG_yellow_3",
      Phaser.Animation.generateFrameNames("dodDIG_yellow_3_", 0, 3, "", 4),
      30
    );
    this.dodik.animations.add(
      "dodDIG_yellow_dead",
      Phaser.Animation.generateFrameNames("dodDIG_yellow_dead_", 0, 37, "", 4),
      30
    );
    this.dodik.animations.add(
      "dodDIG_yellow_win",
      Phaser.Animation.generateFrameNames("dodDIG_yellow_win_", 0, 27, "", 4),
      30
    );
    this.dodik.animations.play("dodDIG_yellow_2", 30, true);
    var line3 = this.layerMain.add(
      game.add.sprite(268, 307 + 35, "ss_star", "line3_0000")
    );
    line3.anchor.setTo(0.5, 0.5);
    var line2 = this.layerMain.add(
      game.add.sprite(268, 300 + 35, "ss_star", "line2_0000")
    );
    line2.anchor.setTo(0.5, 0.5);
    this.linePower = this.layerMain.add(
      game.add.sprite(268 - 478 / 2, 300 + 35, "ss_star", "line1_0000")
    );
    this.linePower.anchor.setTo(0, 0.5);
    this.powerDodMax = 900;
    this.powerDod = this.powerDodMax / 2;
    this.linePower.scale.x = this.powerDod / this.powerDodMax;
    this.g3_speedChair = 2;
    this.g3_status_c = 1;
    this.g3_status_l = 1;
  },
  updateGame3: function () {
    if (this.gameStop) return;
    this.powerDod -= this.g3_speedChair;
    if (this.powerDod < 0) {
      this.powerDod = 0;
      this.loseGame3();
    } else {
      if (this.powerDod < 300) this.g3_status_c = 0;
      else if (this.powerDod > 600) this.g3_status_c = 2;
      else this.g3_status_c = 1;
      if (this.g3_status_c != this.g3_status_l) {
        if (this.powerDod < 300) {
          this.dodik.x = 300;
          this.dodik.y = 121;
          this.dodik.animations.play("dodDIG_yellow_1", 30, true);
          this.arm.x = 264;
          this.arm.y = 90;
          this.arm.animations.play("star1", 30, true);
          this.chair.x = 334;
          this.chair.y = 220;
          this.chair.animations.play("chair1", 30, true);
        } else if (this.powerDod > 600) {
          this.dodik.x = 296;
          this.dodik.y = 119;
          this.dodik.animations.play("dodDIG_yellow_3", 30, true);
          this.arm.x = 256;
          this.arm.y = 78;
          this.arm.animations.play("star3", 30, true);
          this.chair.x = 334;
          this.chair.y = 220;
          this.chair.animations.play("chair3", 30, true);
        } else {
          this.dodik.x = 300;
          this.dodik.y = 117;
          this.dodik.animations.play("dodDIG_yellow_2", 30, true);
          this.arm.x = 260;
          this.arm.y = 80;
          this.arm.animations.play("star2", 30, true);
          this.chair.x = 334;
          this.chair.y = 220;
          this.chair.animations.play("chair2", 30, true);
        }
        this.g3_status_l = this.g3_status_c;
      }
    }
    this.linePower.scale.x = this.powerDod / this.powerDodMax;
  },
  clickGame3: function () {
    if (this.gameStop || MainGame.isPaused) return;
    this.powerDod += this.g3_speedDodik;
    if (this.powerDod > this.powerDodMax) {
      this.powerDod = this.powerDodMax;
      this.linePower.scale.x = this.powerDod / this.powerDodMax;
      this.winGame3();
    }
  },
  winGame3: function () {
    this.gameStop = true;
    this.tweenBar.stop();
    this.pauseButton.visible = false;
    this.dodik.x = 309;
    this.dodik.y = 115;
    this.dodik.animations.play("dodDIG_yellow_win", 30, true);
    this.arm.x = 245;
    this.arm.y = 62;
    this.arm.animations.play("star_win", 30, true);
    this.chair.x = 339;
    this.chair.y = 220;
    this.chair.animations.play("chair_win", 30, true);
    game.time.events.add(1500, this.clearGame, this);
  },
  loseGame3: function () {
    this.gameStop = true;
    this.tweenBar.stop();
    this.pauseButton.visible = false;
    this.dodik.x = 252;
    this.dodik.y = 195;
    this.dodik.animations.play("dodDIG_yellow_dead", 30);
    this.arm.x = 254;
    this.arm.y = 152;
    this.arm.animations.play("star_dead", 30);
    this.chair.x = 340;
    this.chair.y = 220;
    this.chair.animations.play("chair_dead", 30);
    game.time.events.add(1500, this.loseGame, this);
  },
  initGame4: function () {
    this.dodik = this.layerMain.add(game.add.sprite(242, 193, "ss_tongue"));
    this.dodik.animations.add(
      "dod1_stop_blue",
      Phaser.Animation.generateFrameNames("dod1_stop_blue_", 0, 16, "", 4),
      30
    );
    this.dodik.animations.add(
      "dod1_attack_blue",
      Phaser.Animation.generateFrameNames("dod1_attack_blue_", 0, 19, "", 4),
      30
    );
    this.dodik.animations.add(
      "dod1_dead_blue",
      Phaser.Animation.generateFrameNames("dod1_dead_blue_", 0, 36, "", 4),
      30
    );
    this.dodik.animations.play("dod1_stop_blue", 30, true);
    this.flash = this.layerMain.add(game.add.sprite(218, 230, "ss_tongue"));
    this.flash.animations.add(
      "stolb_flash",
      Phaser.Animation.generateFrameNames("stolb_flash_", 0, 39, "", 4),
      30
    );
    this.flash.animations.play("stolb_flash", 30, true);
    game.input.onDown.add(this.clickGame4, this);
    this.canClickGame4 = true;
  },
  clickGame4: function () {
    if (MainGame.isPaused) return;
    var clickPosX = this.game.input.x - MainGame.sdvigX;
    var clickPosY = this.game.input.y;
    if (
      clickPosY < this.pauseButton.y + 20 &&
      clickPosX > this.pauseButton.x - 25
    )
      return;
    if (clickPosX < 100 && clickPosY < 60) return;
    if (this.canClickGame4) {
      this.gameStop = true;
      this.tweenBar.stop();
      this.pauseButton.visible = false;
      this.dodik.x = 226;
      this.dodik.y = 192;
      this.dodik.animations.play("dod1_attack_blue");
      this.dodik.events.onAnimationComplete.add(this.g4_dodEatFinished, this);
      this.canClickGame4 = false;
      game.time.events.add(2100, this.loseGame, this);
    }
  },
  g4_dodEatFinished: function (sprite, animation) {
    if (animation.name === "dod1_attack_blue") {
      this.dodik.x = 225;
      this.dodik.y = 190;
      this.dodik.animations.play("dod1_dead_blue", 30, true);
    }
  },
  winGame4: function () {
    this.clearGame();
  },
  initGame5: function () {
    switch (MainGame.numDifficult) {
      case 1:
        this.TIMER_LEVEL = 5e3;
        break;
      case 2:
        this.TIMER_LEVEL = 4500;
        break;
      case 3:
        this.TIMER_LEVEL = 4e3;
        break;
      case 4:
        this.TIMER_LEVEL = 3500;
        break;
      case 5:
        this.TIMER_LEVEL = 3e3;
        break;
      case 6:
        this.TIMER_LEVEL = 2500;
        break;
      default:
        this.TIMER_LEVEL = 2e3;
        break;
    }
    this.lava = this.layerMain.add(game.add.sprite(0, 40, "box"));
    this.lava.scale.setTo(50, 18);
    this.lava.inputEnabled = true;
    this.lava.events.onInputOver.add(this.inputOverLavaGame5, this);
    this.lava.events.onInputDown.add(this.inputDownLavaGame5, this);
    this.lava.alpha = 0;
    this.dodik = this.layerMain.add(game.add.sprite(251, 236, "ss_skiing"));
    this.dodik.animations.add(
      "pataka_brown_stop",
      Phaser.Animation.generateFrameNames("pataka_brown_stop_", 0, 16, "", 4),
      30
    );
    this.dodik.animations.play("pataka_brown_stop", 30, true);
    this.step1 = this.layerMain.add(
      game.add.sprite(91, 297, "ss_skiing", "foot_0000")
    );
    this.step1.angle = 15;
    this.step2 = this.layerMain.add(
      game.add.sprite(126, 243, "ss_skiing", "foot_0000")
    );
    this.step2.angle = 45;
    this.step3 = this.layerMain.add(
      game.add.sprite(185, 205, "ss_skiing", "foot_0000")
    );
    this.step3.angle = 60;
    this.step4 = this.layerMain.add(
      game.add.sprite(260, 190, "ss_skiing", "foot_0000")
    );
    this.step4.angle = 90;
    this.step5 = this.layerMain.add(
      game.add.sprite(334, 200, "ss_skiing", "foot_0000")
    );
    this.step5.angle = 105;
    this.step6 = this.layerMain.add(
      game.add.sprite(406, 225, "ss_skiing", "foot_0000")
    );
    this.step6.angle = 105;
    this.step7 = this.layerMain.add(
      game.add.sprite(473, 227, "ss_skiing", "foot_0000")
    );
    this.step7.angle = 36;
    this.step8 = this.layerMain.add(
      game.add.sprite(462, 175, "ss_skiing", "foot_0000")
    );
    this.step8.angle = -49;
    this.step9 = this.layerMain.add(
      game.add.sprite(402, 142, "ss_skiing", "foot_0000")
    );
    this.step9.angle = -71;
    this.step10 = this.layerMain.add(
      game.add.sprite(336, 124, "ss_skiing", "foot_0000")
    );
    this.step10.angle = -71;
    this.step11 = this.layerMain.add(
      game.add.sprite(271, 106, "ss_skiing", "foot_0000")
    );
    this.step11.angle = -54;
    this.step12 = this.layerMain.add(
      game.add.sprite(236, 62, "ss_skiing", "foot_0000")
    );
    this.step12.angle = -19;
    this.arrSteps = [
      this.step1,
      this.step2,
      this.step3,
      this.step4,
      this.step5,
      this.step6,
      this.step7,
      this.step8,
      this.step9,
      this.step10,
      this.step11,
      this.step12,
    ];
    for (var i = 0; i < 12; i++) this.initStepGame5(this.arrSteps[i], i);
    game.input.onDown.add(this.clickDownGame5, this);
    game.input.onUp.add(this.clickUpGame5, this);
    this.isClickGame5 = false;
  },
  initStepGame5: function (vElem, vId) {
    vElem.anchor.setTo(0.5, 0.5);
    vElem.inputEnabled = true;
    vElem.events.onInputOver.add(this.inputOverGame5, this);
    vElem.id = vId;
  },
  inputOverLavaGame5: function (vElem) {
    if (!this.isClickGame5 && this.step1.frameName == "foot_0000") return;
    if (this.gameStop) return;
    this.loseGame5();
  },
  inputDownLavaGame5: function (vElem) {
    if (this.gameStop) return;
    this.loseGame5();
  },
  inputOverGame5: function (vElem) {
    if (this.gameStop) return;
    if (vElem.id == 0) vElem.frameName = "foot_0001";
    else {
      if (this.arrSteps[vElem.id - 1].frameName == "foot_0001")
        vElem.frameName = "foot_0001";
      if (vElem.id == 11 && vElem.frameName == "foot_0001") {
        this.gameStop = true;
        this.tweenBar.stop();
        this.pauseButton.visible = false;
        game.time.events.add(500, this.goShowWinGame5, this);
      }
    }
  },
  goShowWinGame5: function () {
    this.state.start("BridgeWin");
  },
  clickDownGame5: function () {
    if (MainGame.isPaused) return;
    this.isClickGame5 = true;
  },
  clickUpGame5: function () {
    if (MainGame.isPaused) return;
    this.isClickGame5 = false;
  },
  loseGame5: function () {
    MainGame.lostLevel = true;
    MainGame.lifes--;
    this.state.start("BridgeLose");
  },
  initGame6: function () {
    switch (MainGame.numDifficult) {
      case 1:
        this.TIMER_LEVEL = 6e3;
        break;
      case 2:
        this.TIMER_LEVEL = 5500;
        break;
      case 3:
        this.TIMER_LEVEL = 5e3;
        break;
      case 4:
        this.TIMER_LEVEL = 4500;
        break;
      case 5:
        this.TIMER_LEVEL = 4e3;
        break;
      case 6:
        this.TIMER_LEVEL = 3500;
        break;
      default:
        this.TIMER_LEVEL = 3e3;
        break;
    }
    this.cracker = this.layerMain.add(
      game.add.sprite(265, 174, "ss_slapstick")
    );
    this.cracker.anchor.setTo(0.5, 0.5);
    this.cracker.animations.add(
      "cracker_run",
      Phaser.Animation.generateFrameNames("cracker_run_", 0, 21, "", 4),
      30
    );
    this.cracker.animations.add(
      "cracker_boom",
      Phaser.Animation.generateFrameNames("cracker_boom_", 0, 20, "", 4),
      30
    );
    this.cracker.animations.add(
      "cracker_down",
      Phaser.Animation.generateFrameNames("cracker_down_", 0, 12, "", 4),
      30
    );
    this.cracker.animations.play("cracker_run", 30, true);
    this.dodik1 = this.layerMain.add(game.add.sprite(340, 160, "ss_slapstick"));
    this.dodik1.anchor.setTo(0.5, 0.5);
    this.dodik1.animations.add(
      "red1_attack",
      Phaser.Animation.generateFrameNames("red1_attack_", 0, 21, "", 4),
      30
    );
    this.dodik1.animations.add(
      "red1_dodge",
      Phaser.Animation.generateFrameNames("red1_dodge_", 0, 17, "", 4),
      30
    );
    this.dodik1.animations.add(
      "red1_dead",
      Phaser.Animation.generateFrameNames("red1_dead_", 0, 29, "", 4),
      30
    );
    this.dodik1.animations.play("red1_attack", 30, true);
    this.dodik2 = this.layerMain.add(game.add.sprite(190, 160, "ss_slapstick"));
    this.dodik2.anchor.setTo(0.5, 0.5);
    this.dodik2.animations.add(
      "red2_attack",
      Phaser.Animation.generateFrameNames("red2_attack_", 0, 21, "", 4),
      30
    );
    this.dodik2.animations.add(
      "red2_dodge",
      Phaser.Animation.generateFrameNames("red2_dodge_", 0, 17, "", 4),
      30
    );
    this.dodik2.animations.add(
      "red2_dead",
      Phaser.Animation.generateFrameNames("red2_dead_", 0, 29, "", 4),
      30
    );
    this.dodik2.animations.play("red2_attack", 30, true);
    this.ice1 = this.layerMain.add(game.add.sprite(345, 10, "ss_slapstick"));
    this.ice1.anchor.setTo(0.5, 0.5);
    this.ice1.scale.x = -1;
    this.ice1.animations.add(
      "icicle_stop",
      Phaser.Animation.generateFrameNames("icicle_stop_", 0, 0, "", 4),
      30
    );
    this.ice1.animations.add(
      "icicle_shake",
      Phaser.Animation.generateFrameNames("icicle_shake_", 0, 7, "", 4),
      30
    );
    this.ice1.animations.add(
      "icicle_down",
      Phaser.Animation.generateFrameNames("icicle_down_", 0, 2, "", 4),
      30
    );
    this.ice1.animations.play("icicle_stop", 30, true);
    this.ice2 = this.layerMain.add(game.add.sprite(187, 10, "ss_slapstick"));
    this.ice2.anchor.setTo(0.5, 0.5);
    this.ice2.animations.add(
      "icicle_stop",
      Phaser.Animation.generateFrameNames("icicle_stop_", 0, 0, "", 4),
      30
    );
    this.ice2.animations.add(
      "icicle_shake",
      Phaser.Animation.generateFrameNames("icicle_shake_", 0, 7, "", 4),
      30
    );
    this.ice2.animations.add(
      "icicle_down",
      Phaser.Animation.generateFrameNames("icicle_down_", 0, 2, "", 4),
      30
    );
    this.ice2.animations.play("icicle_stop", 30, true);
    this.btnGreen = new SimpleButtonGreenRed(
      game,
      this.layerMain,
      218,
      260,
      "ss_slapstick",
      "btn_green_0000",
      this.inputBtnGreenGame6
    );
    this.btnRed = new SimpleButtonGreenRed(
      game,
      this.layerMain,
      318,
      260,
      "ss_slapstick",
      "btn_red_0000",
      this.inputBtnRedGame6
    );
    this.countGame6 = 0;
  },
  inputBtnGreenGame6: function () {
    if (this.gameStop) return;
    game.state.states.Game.countGame6++;
    if (game.state.states.Game.countGame6 == 5) {
      game.state.states.Game.winGame6();
      return;
    }
    var rnd = getRandomInt(1, 4);
    if (rnd > 2) {
      game.state.states.Game.btnGreen.x = 318;
      game.state.states.Game.btnRed.x = 218;
    } else {
      game.state.states.Game.btnGreen.x = 218;
      game.state.states.Game.btnRed.x = 318;
    }
  },
  inputBtnRedGame6: function () {
    if (this.gameStop) return;
    game.state.states.Game.loseGame6();
  },
  winGame6: function () {
    this.gameStop = true;
    this.tweenBar.stop();
    this.pauseButton.visible = false;
    this.dodik1.x = 340 + 33;
    this.dodik1.y = 164;
    this.dodik1.animations.play("red1_dodge", 30);
    this.dodik2.x = 190 - 30;
    this.dodik2.y = 164;
    this.dodik2.animations.play("red2_dodge", 30);
    this.cracker.x = 265;
    this.cracker.y = 165;
    this.cracker.animations.play("cracker_boom", 30);
    this.ice1.animations.play("icicle_shake", 30, true);
    this.tweenBoom1 = game.add
      .tween(this.ice1)
      .to({ y: 180 }, 300, Phaser.Easing.Linear.None, true, 100);
    this.tweenBoom1.onComplete.add(function () {
      game.state.states.Game.ice1.animations.play("icicle_down", 30);
    });
    this.ice2.animations.play("icicle_shake", 30, true);
    this.tweenBoom2 = game.add
      .tween(this.ice2)
      .to({ y: 180 }, 300, Phaser.Easing.Linear.None, true, 100);
    this.tweenBoom2.onComplete.add(function () {
      game.state.states.Game.ice2.animations.play("icicle_down", 30);
    });
    game.time.events.add(1350, this.clearGame, this);
    this.btnGreen.visible = false;
    this.btnRed.visible = false;
  },
  loseGame6: function () {
    this.gameStop = true;
    this.tweenBar.stop();
    this.pauseButton.visible = false;
    this.ice1.animations.play("icicle_shake", 30, true);
    this.tweenBoom1 = game.add
      .tween(this.ice1)
      .to({ y: 130 }, 250, Phaser.Easing.Linear.None, true, 100);
    this.tweenBoom1.onComplete.add(function () {
      game.state.states.Game.ice1.kill();
      game.state.states.Game.dodik1.animations.play("red1_dead", 30, true);
      game.state.states.Game.cracker.animations.play("cracker_down", 30);
      game.state.states.Game.ice2.kill();
      game.state.states.Game.dodik2.animations.play("red2_dead", 30, true);
      game.state.states.Game.dodik1.x = 340 + 5;
      game.state.states.Game.dodik1.y = 143;
      game.state.states.Game.cracker.x = 264;
      game.state.states.Game.cracker.y = 187;
      game.state.states.Game.dodik2.x = 190 - 4;
      game.state.states.Game.dodik2.y = 143;
    });
    this.ice2.animations.play("icicle_shake", 30, true);
    this.tweenBoom2 = game.add
      .tween(this.ice2)
      .to({ y: 130 }, 250, Phaser.Easing.Linear.None, true, 100);
    game.time.events.add(1300, this.loseGame, this);
    this.btnGreen.inputEnabled = false;
    this.btnRed.inputEnabled = false;
  },
  initGame7: function () {
    switch (MainGame.numDifficult) {
      case 1:
        this.TIMER_LEVEL = 6500;
        break;
      case 2:
        this.TIMER_LEVEL = 5500;
        break;
      case 3:
        this.TIMER_LEVEL = 5e3;
        break;
      case 4:
        this.TIMER_LEVEL = 4500;
        break;
      case 5:
        this.TIMER_LEVEL = 4e3;
        break;
      case 6:
        this.TIMER_LEVEL = 3500;
        break;
      default:
        this.TIMER_LEVEL = 3e3;
        break;
    }
    game.input.onDown.add(this.clickGame7, this);
    var line = this.layerMain.add(
      game.add.sprite(268, 296, "ss_axe", "poloska_0000")
    );
    line.anchor.setTo(0.5, 0.5);
    this.axeIcon = this.layerMain.add(
      game.add.sprite(268 + 220, 294, "ss_axe", "axe1_0000")
    );
    this.axeIcon.anchor.setTo(0.5, 0.5);
    this.tweenAxe = game.add
      .tween(this.axeIcon)
      .to(
        { x: 268 - 220 },
        this.TIMER_LEVEL / 3,
        Phaser.Easing.Cubic.InOut,
        true,
        0,
        2,
        true
      );
    this.layerMain.add(game.add.sprite(-35, 13, "ss_axe", "tree_0000"));
    var threeP2 = this.layerMain.add(
      game.add.sprite(142, 214, "ss_axe", "tree_part2_0000")
    );
    threeP2.anchor.setTo(0.5, 0.5);
    this.three = this.layerMain.add(
      game.add.sprite(131, 200, "ss_axe", "tree_part1_0000")
    );
    this.three.anchor.setTo(0.4, 1);
    this.dodik2 = this.layerMain.add(game.add.sprite(340, 193, "ss_axe"));
    this.dodik2.anchor.setTo(0.5, 0.5);
    this.dodik2.animations.add(
      "dod1_stop_yellow",
      Phaser.Animation.generateFrameNames("dod1_stop_yellow_", 0, 16, "", 4),
      30
    );
    this.dodik2.animations.add(
      "dod1_jump_yellow",
      Phaser.Animation.generateFrameNames("dod1_jump_yellow_", 0, 14, "", 4),
      30
    );
    this.dodik2.animations.add(
      "dod_dance_yellow",
      Phaser.Animation.generateFrameNames("dod_dance_yellow_", 0, 16, "", 4),
      30
    );
    this.dodik2.animations.add(
      "dod1_dead_yellow",
      Phaser.Animation.generateFrameNames("dod1_dead_yellow_", 0, 33, "", 4),
      30
    );
    this.dodik2.animations.play("dod1_stop_yellow", 30, true);
    this.dodik1 = this.layerMain.add(game.add.sprite(206, 188, "ss_axe"));
    this.dodik1.anchor.setTo(0.5, 0.5);
    this.dodik1.animations.add(
      "dodDIG_stop_purple",
      Phaser.Animation.generateFrameNames("dodDIG_stop_purple_", 0, 17, "", 4),
      30
    );
    this.dodik1.animations.add(
      "dodDIG_attack_purple",
      Phaser.Animation.generateFrameNames(
        "dodDIG_attack_purple_",
        0,
        14,
        "",
        4
      ),
      30
    );
    this.dodik1.animations.play("dodDIG_stop_purple", 30, true);
    this.dodik1.events.onAnimationComplete.add(this.dodJumpFinished, this);
    this.gameStop = false;
    this.canJump = true;
    this.dodStatus = 0;
    this.jumped = false;
  },
  updateGame7: function () {
    if (this.gameStop) return;
    if (this.axeIcon.x < 268 - 210) {
      this.dodStatus = 1;
      this.jumped = false;
    }
    if (this.axeIcon.x > 268 + 210) {
      this.dodStatus = 0;
      this.jumped = false;
    }
    if (this.dodStatus == 0) {
      if (this.axeIcon.x < 268 - 55 && this.canJump)
        if (!this.jumped) this.loseGame7();
    } else if (this.axeIcon.x > 268 + 55 && this.canJump)
      if (!this.jumped) this.loseGame7();
  },
  clickGame7: function () {
    if (this.gameStop || MainGame.isPaused) return;
    if (this.game.input.y < 60 && this.game.input.x > 470) return;
    if (!this.canJump) return;
    if (this.axeIcon.x > 268 - 60 && this.axeIcon.x < 268 + 60)
      this.jumped = true;
    else {
      this.loseGame7();
      return;
    }
    this.dodik1.x = 236;
    this.dodik1.y = 197;
    this.dodik1.animations.play("dodDIG_attack_purple", 30);
    this.dodik2.x = 369;
    this.dodik2.y = 180;
    this.dodik2.animations.play("dod1_jump_yellow", 30);
    this.canJump = false;
  },
  dodJumpFinished: function (sprite, animation) {
    if (animation.name === "dodDIG_attack_purple") {
      this.dodik1.x = 206;
      this.dodik1.y = 188;
      this.dodik1.animations.play("dodDIG_stop_purple", 30, true);
      if (!this.gameStop) {
        this.dodik2.x = 340;
        this.dodik2.y = 193;
        this.dodik2.animations.play("dod1_stop_yellow", 30, true);
        this.canJump = true;
      }
    }
  },
  winGame7: function () {
    this.dodik2.animations.play("dod_dance_yellow", 30, true);
    game.time.events.add(1500, this.clearGame, this);
    if (this.tweenAxe != null) this.tweenAxe.stop();
    this.tweenBar.stop();
    this.pauseButton.visible = false;
    game.add
      .tween(this.three)
      .to({ angle: -100 }, 1100, Phaser.Easing.Back.InOut, true);
  },
  loseGame7: function () {
    this.gameStop = true;
    game.time.events.add(300, this.g7_rubkaDodik, this);
    this.dodik1.x = 236;
    this.dodik1.y = 197;
    this.dodik1.animations.play("dodDIG_attack_purple", 30);
    if (this.tweenAxe != null) this.tweenAxe.stop();
    this.tweenBar.stop();
    this.pauseButton.visible = false;
    game.time.events.add(1700, this.loseGame, this);
  },
  g7_rubkaDodik: function () {
    this.dodik2.x = 352;
    this.dodik2.y = 195;
    this.dodik2.animations.play("dod1_dead_yellow", 30);
  },
  initGame8: function () {
    switch (MainGame.numDifficult) {
      case 1:
        this.TIMER_LEVEL = 4e3;
        break;
      case 2:
        this.TIMER_LEVEL = 3500;
        break;
      case 3:
        this.TIMER_LEVEL = 3e3;
        break;
      case 4:
        this.TIMER_LEVEL = 2500;
        break;
      case 5:
        this.TIMER_LEVEL = 2e3;
        break;
      case 6:
        this.TIMER_LEVEL = 1500;
        break;
      default:
        this.TIMER_LEVEL = 1e3;
        break;
    }
    this.dodik2 = this.layerMain.add(game.add.sprite(340, 169, "ss_grinch"));
    this.dodik2.anchor.setTo(0.5, 0.5);
    this.dodik2.animations.add(
      "grinch_stop",
      Phaser.Animation.generateFrameNames("grinch_stop_", 0, 24, "", 4),
      30
    );
    this.dodik2.animations.add(
      "grinch_hide",
      Phaser.Animation.generateFrameNames("grinch_hide_", 0, 7, "", 4),
      30
    );
    this.dodik2.animations.add(
      "grinch_eyes_move",
      Phaser.Animation.generateFrameNames("grinch_eyes_move_", 0, 29, "", 4),
      30
    );
    this.dodik2.animations.add(
      "grinch_attack",
      Phaser.Animation.generateFrameNames("grinch_attack_", 0, 25, "", 4),
      30
    );
    this.dodik2.animations.add(
      "grinch_smile",
      Phaser.Animation.generateFrameNames("grinch_smile_", 0, 17, "", 4),
      30
    );
    this.dodik2.animations.play("grinch_stop", 30, true);
    this.dodik2.events.onAnimationComplete.add(this.g8_grinchAnimation, this);
    this.dodik1 = this.layerMain.add(game.add.sprite(255, 220, "ss_grinch"));
    this.dodik1.anchor.setTo(0.5, 0.5);
    this.dodik1.animations.add(
      "dod_game_orange",
      Phaser.Animation.generateFrameNames("dod_game_orange_", 0, 14, "", 4),
      30
    );
    this.dodik1.animations.add(
      "dod_view_orange",
      Phaser.Animation.generateFrameNames("dod_view_orange_", 0, 29, "", 4),
      30
    );
    this.dodik1.animations.add(
      "dod_dead_orange",
      Phaser.Animation.generateFrameNames("dod_dead_orange_", 0, 33, "", 4),
      30
    );
    this.dodik1.animations.play("dod_game_orange", 30, true);
    this.dodik1.inputEnabled = true;
    this.dodik1.input.enableDrag();
    this.dodik1.input.allowVerticalDrag = false;
    this.shadow = new Phaser.Rectangle(50, 150, 280, 300);
    this.dodik1.input.boundsRect = this.shadow;
    this.helpedGame8 = false;
  },
  g8_grinchAnimation: function (sprite, animation) {
    if (animation.name === "grinch_hide") {
      this.dodik2.x = 376;
      this.dodik2.y = 177;
      this.dodik2.animations.play("grinch_eyes_move", 30, true);
    }
    if (animation.name === "grinch_attack") {
      this.dodik2.x = 369;
      this.dodik2.y = 162;
      this.dodik2.animations.play("grinch_smile", 30, true);
      this.dodik1.x += 11;
      this.dodik1.y += 5;
      this.dodik1.animations.play("dod_dead_orange", 30);
    }
  },
  updateGame8: function () {
    if (this.gameStop) return;
    if (this.dodik1.x < 112) {
      this.dodik1.x = 112;
      this.winGame8();
    }
  },
  winGame8: function () {
    this.gameStop = true;
    this.tweenBar.stop();
    this.pauseButton.visible = false;
    this.dodik1.inputEnabled = false;
    this.dodik1.animations.play("dod_view_orange", 30, true);
    this.dodik2.animations.play("grinch_hide", 30);
    this.dodik2.x = 338;
    this.dodik2.y = 172;
    game.time.events.add(1600, this.clearGame, this);
  },
  loseGame8: function () {
    this.gameStop = true;
    this.tweenBar.stop();
    this.pauseButton.visible = false;
    this.dodik1.inputEnabled = false;
    this.dodik2.animations.play("grinch_attack", 30);
    this.dodik2.x = 358;
    this.dodik2.y = 169;
    game.time.events.add(2500, this.loseGame, this);
  },
  initGame9: function () {
    switch (MainGame.numDifficult) {
      case 1:
        this.TIMER_LEVEL = 5500;
        break;
      case 2:
        this.TIMER_LEVEL = 5e3;
        break;
      case 3:
        this.TIMER_LEVEL = 4500;
        break;
      case 4:
        this.TIMER_LEVEL = 4e3;
        break;
      case 5:
        this.TIMER_LEVEL = 3500;
        break;
      case 6:
        this.TIMER_LEVEL = 3e3;
        break;
      default:
        this.TIMER_LEVEL = 2500;
        break;
    }
    var lbg1 = this.layerMain.add(
      game.add.sprite(268 - 140, 110, "ss_kiss", "lever_bg_0000")
    );
    lbg1.anchor.setTo(0.5, 0.5);
    lbg1.scale.setTo(0.8, 0.8);
    this.kruti1 = this.layerMain.add(
      game.add.sprite(268 - 140, 110, "ss_kiss", "lever_0000")
    );
    this.kruti1.anchor.setTo(0.5, 0.5);
    this.kruti1.scale.setTo(0.8, 0.8);
    this.kruti1.inputEnabled = true;
    this.kruti1.id = 1;
    this.kruti1.events.onInputDown.add(this.onKrugDown, this);
    this.kruti1.events.onInputUp.add(this.onKrugUp, this);
    var lbg2 = this.layerMain.add(
      game.add.sprite(268 + 140, 110, "ss_kiss", "lever_bg_0000")
    );
    lbg2.anchor.setTo(0.5, 0.5);
    lbg2.scale.setTo(0.8, 0.8);
    this.kruti2 = this.layerMain.add(
      game.add.sprite(268 + 140, 110, "ss_kiss", "lever_0000")
    );
    this.kruti2.anchor.setTo(0.5, 0.5);
    this.kruti2.scale.setTo(0.8, 0.8);
    this.kruti2.inputEnabled = true;
    this.kruti2.id = 2;
    this.kruti2.events.onInputDown.add(this.onKrugDown, this);
    this.kruti2.events.onInputUp.add(this.onKrugUp, this);
    this.oldAngle1 = 0;
    this.oldAngle2 = 0;
    this.kruti1.angle = 180;
    this.kruti2.angle = 180;
    this.dodik1 = this.layerMain.add(game.add.sprite(215, 230, "ss_kiss"));
    this.dodik1.anchor.setTo(0.5, 0.5);
    this.dodik1.animations.add(
      "pataka_fear",
      Phaser.Animation.generateFrameNames("pataka_fear_", 0, 7, "", 4),
      30
    );
    this.dodik1.animations.add(
      "pataka_dance",
      Phaser.Animation.generateFrameNames("pataka_dance_", 0, 30, "", 4),
      30
    );
    this.dodik1.animations.add(
      "pataka_kiss",
      Phaser.Animation.generateFrameNames("pataka_kiss_", 0, 21, "", 4),
      30
    );
    this.dodik1.animations.add(
      "pataka_fainting",
      Phaser.Animation.generateFrameNames("pataka_fainting_", 0, 24, "", 4),
      30
    );
    this.dodik1.animations.add(
      "pataka_faintingdown",
      Phaser.Animation.generateFrameNames("pataka_faintingdown_", 0, 0, "", 4),
      30
    );
    this.dodik1.animations.play("pataka_fear", 30, true);
    this.gate = this.layerMain.add(game.add.sprite(228, 48, "ss_kiss"));
    this.gate.animations.add(
      "thewall_go",
      Phaser.Animation.generateFrameNames("thewall_go_", 0, 9, "", 4),
      30
    );
    this.gate.animations.play("thewall_go", 30);
    this.gate.animations.currentAnim.stop();
    this.dodik2 = this.layerMain.add(game.add.sprite(320, 205, "ss_kiss"));
    this.dodik2.anchor.setTo(0.5, 0.5);
    this.dodik2.animations.add(
      "dodgirl_attack",
      Phaser.Animation.generateFrameNames("dodgirl_attack_", 0, 14, "", 4),
      30
    );
    this.dodik2.animations.add(
      "dodgirl_roar",
      Phaser.Animation.generateFrameNames("dodgirl_roar_", 0, 11, "", 4),
      30
    );
    this.dodik2.animations.add(
      "dodgirl_kiss",
      Phaser.Animation.generateFrameNames("dodgirl_kiss_", 0, 21, "", 4),
      30
    );
    this.dodik2.animations.add(
      "dodgirl_dance",
      Phaser.Animation.generateFrameNames("dodgirl_dance_", 0, 25, "", 4),
      30
    );
    this.dodik2.animations.play("dodgirl_attack", 30, true);
    this.dodik2.events.onAnimationComplete.add(this.g9_babaAnimation, this);
    this.rotateNow1 = false;
    this.rotateNow2 = false;
    this.shlangReady1 = false;
    this.shlangReady2 = false;
  },
  g9_babaAnimation: function (sprite, animation) {
    if (animation.name === "dodgirl_kiss") {
      this.dodik1.x = 201;
      this.dodik1.y = 224;
      this.dodik1.animations.play("pataka_fainting", 30, true);
      this.dodik2.x = 329;
      this.dodik2.y = 197;
      this.dodik2.animations.play("dodgirl_dance", 30, true);
      this.loseLevel = 1;
    }
  },
  onKrugDown: function (target) {
    if (target.id == 1) {
      this.rotateNow1 = true;
      this.oldAngle1 = -Math.atan2(
        this.kruti1.x - game.input.x + MainGame.sdvigX,
        this.kruti1.y - game.input.y
      );
    }
    if (target.id == 2) {
      this.rotateNow2 = true;
      this.oldAngle2 = -Math.atan2(
        this.kruti2.x - game.input.x + MainGame.sdvigX,
        this.kruti2.y - game.input.y
      );
    }
  },
  onKrugUp: function (target) {
    if (target.id == 1) this.rotateNow1 = false;
    if (target.id == 2) this.rotateNow2 = false;
  },
  updateGame9: function () {
    if (!this.gameStop) {
      if (this.rotateNow1) {
        var atan2 = -Math.atan2(
          this.kruti1.x - game.input.x + MainGame.sdvigX,
          this.kruti1.y - game.input.y
        );
        this.kruti1.rotation += atan2 - this.oldAngle1;
        this.oldAngle1 = atan2;
        if (Math.abs(this.kruti1.angle) < 10) {
          this.kruti1.angle = 0;
          this.rotateNow1 = false;
          this.shlangReady1 = true;
          this.checkShlangi();
        }
      }
      if (this.rotateNow2) {
        var atan2 = -Math.atan2(
          this.kruti2.x - game.input.x + MainGame.sdvigX,
          this.kruti2.y - game.input.y
        );
        this.kruti2.rotation += atan2 - this.oldAngle2;
        this.oldAngle2 = atan2;
        if (Math.abs(this.kruti2.angle) < 10) {
          this.kruti2.angle = 0;
          this.rotateNow2 = false;
          this.shlangReady2 = true;
          this.checkShlangi();
        }
      }
    }
    if (this.loseLevel == 1) {
      this.dodik1.x -= 5;
      if (this.dodik1.x < 95) {
        game.state.states.Game.dodik1.animations.play(
          "pataka_faintingdown",
          30
        );
        this.loseLevel = 2;
      }
    } else if (this.loseLevel == 2) {
      this.dodik1.y += 5;
      this.dodik1.x -= 2;
      this.dodik1.angle -= 5;
    }
  },
  checkShlangi: function () {
    if (this.shlangReady1 && this.shlangReady2) this.winGame9();
  },
  winGame9: function () {
    this.gameStop = true;
    this.tweenBar.stop();
    this.pauseButton.visible = false;
    this.gate.animations.play("thewall_go", 30);
    this.dodik1.x = 203;
    this.dodik1.y = 230;
    this.dodik1.animations.play("pataka_dance", 30, true);
    this.dodik2.x = 331;
    this.dodik2.y = 208;
    this.dodik2.animations.play("dodgirl_roar", 30, true);
    game.time.events.add(1500, this.clearGame, this);
  },
  loseGame9: function () {
    this.dodik1.x = 203;
    this.dodik1.y = 229;
    this.dodik1.animations.play("pataka_kiss", 30);
    this.dodik2.x = 307;
    this.dodik2.y = 207;
    this.dodik2.animations.play("dodgirl_kiss", 30);
    game.time.events.add(2300, this.loseGame, this);
  },
  initGame10: function () {
    switch (MainGame.numDifficult) {
      case 1:
        this.TIMER_LEVEL = 3500;
        break;
      case 2:
        this.TIMER_LEVEL = 3e3;
        break;
      case 3:
        this.TIMER_LEVEL = 2500;
        break;
      case 4:
        this.TIMER_LEVEL = 2e3;
        break;
      case 5:
        this.TIMER_LEVEL = 1500;
        break;
      case 6:
        this.TIMER_LEVEL = 1e3;
        break;
      default:
        this.TIMER_LEVEL = 1e3;
        break;
    }
    this.arLamps = [];
    this.arLamps.push(this.initLamp(175, 157));
    this.arLamps.push(this.initLamp(234, 173));
    this.arLamps.push(this.initLamp(267, 195));
    this.arLamps.push(this.initLamp(289, 199));
    this.arLamps.push(this.initLamp(335, 192));
    this.arLamps.push(this.initLamp(371, 202));
    this.arLamps.push(this.initLamp(234, 101));
    this.arLamps.push(this.initLamp(262, 125));
    this.arLamps.push(this.initLamp(292, 124));
    this.arLamps.push(this.initLamp(330, 138));
    this.arLamps.push(this.initLamp(139, 230));
    this.arLamps.push(this.initLamp(156, 253));
    this.arLamps.push(this.initLamp(178, 261));
    this.arLamps.push(this.initLamp(219, 261));
    this.arLamps.push(this.initLamp(255, 283));
    this.arLamps.push(this.initLamp(295, 279));
    this.arLamps.push(this.initLamp(315, 293));
    this.arLamps.push(this.initLamp(347, 287));
    this.arLamps.push(this.initLamp(387, 292));
    this.COUNT_CATS = 5;
    this.arCats = [
      "cat1_happy",
      "cat2_happy",
      "cat1_happy",
      "catass1",
      "catass2",
    ];
    this.arCatsZap = [
      "cat_dead1",
      "cat_dead1",
      "cat_dead1",
      "cat_dead2",
      "cat_dead2",
    ];
    this.arCatsX = [293 + 20, 243 - 20, 340 + 20, 193 - 20, 287 - 20];
    this.arCatsY = [132, 155, 217, 238, 300];
    this.cat1 = this.initCat(0);
    this.cat1.events.onInputDown.add(this.g10_clickCat1, this);
    this.cat1o = { clicked: false };
    this.cat2 = this.initCat(1);
    this.cat2.events.onInputDown.add(this.g10_clickCat2, this);
    this.cat2o = { clicked: false };
    this.cat3 = this.initCat(2);
    this.cat3.events.onInputDown.add(this.g10_clickCat3, this);
    this.cat3o = { clicked: false };
    this.cat4 = this.initCat(3);
    this.cat4.events.onInputDown.add(this.g10_clickCat4, this);
    this.cat4o = { clicked: false };
    this.cat5 = this.initCat(4);
    this.cat5.events.onInputDown.add(this.g10_clickCat5, this);
    this.cat5o = { clicked: false };
  },
  initCat: function (vNum) {
    var obj = this.layerMain.add(
      game.add.sprite(this.arCatsX[vNum], this.arCatsY[vNum] - 30, "ss_cats")
    );
    obj.anchor.setTo(0.5, 0.5);
    obj.animations.add(
      this.arCats[vNum],
      Phaser.Animation.generateFrameNames(
        this.arCats[vNum] + "_",
        0,
        14,
        "",
        4
      ),
      30
    );
    obj.animations.add(
      this.arCatsZap[vNum],
      Phaser.Animation.generateFrameNames(
        this.arCatsZap[vNum] + "_",
        0,
        4,
        "",
        4
      ),
      30
    );
    obj.animations.play(this.arCats[vNum], 30, true);
    obj.inputEnabled = true;
    return obj;
  },
  initLamp: function (vX, vY) {
    var obj = this.layerMain.add(game.add.sprite(vX, vY, "ss_cats"));
    obj.anchor.setTo(0.5, 0.5);
    var vType = getRandomInt(1, 5);
    obj.animations.add(
      "lamp",
      Phaser.Animation.generateFrameNames("lamp" + vType + "_", 0, 5, "", 4),
      30
    );
    obj.animations.play("lamp", 30, true);
    obj.animations.currentAnim.stop();
    return obj;
  },
  addEffect: function (vX, vY) {
    var obj = this.layerMain.add(game.add.sprite(vX, vY, "ss_cats"));
    obj.anchor.setTo(0.5, 0.5);
    obj.animations.add(
      "cat_pook",
      Phaser.Animation.generateFrameNames("cat_pook_", 0, 15, "", 4),
      30
    );
    obj.animations.play("cat_pook", 30, false, true);
  },
  clickCat: function (vCat, vObj) {
    if (this.gameStop || MainGame.isPaused) return;
    if (vObj.clicked) return;
    vObj.clicked = true;
    this.addEffect(vCat.x, vCat.y);
    vCat.kill();
    this.COUNT_CATS--;
    if (this.COUNT_CATS == 0) this.winGame10();
  },
  g10_clickCat1: function () {
    this.clickCat(this.cat1, this.cat1o);
  },
  g10_clickCat2: function () {
    this.clickCat(this.cat2, this.cat2o);
  },
  g10_clickCat3: function () {
    this.clickCat(this.cat3, this.cat3o);
  },
  g10_clickCat4: function () {
    this.clickCat(this.cat4, this.cat4o);
  },
  g10_clickCat5: function () {
    this.clickCat(this.cat5, this.cat5o);
  },
  loseGame10: function () {
    this.gameStop = true;
    this.tweenBar.stop();
    this.pauseButton.visible = false;
    this.activateTree();
    if (!this.cat1o.clicked) {
      this.cat1.x += 1;
      this.cat1.y -= 5;
      this.cat1.animations.play(this.arCatsZap[0], 30, true);
    }
    if (!this.cat2o.clicked) {
      this.cat2.x += 1;
      this.cat2.y -= 5;
      this.cat2.animations.play(this.arCatsZap[1], 30, true);
      this.cat2.scale.x = -1;
    }
    if (!this.cat3o.clicked) {
      this.cat3.x += 1;
      this.cat3.y -= 5;
      this.cat3.animations.play(this.arCatsZap[2], 30, true);
    }
    if (!this.cat4o.clicked) {
      this.cat4.x -= 2;
      this.cat4.y += 3;
      this.cat4.animations.play(this.arCatsZap[3], 30, true);
      this.cat4.scale.x = -1;
    }
    if (!this.cat5o.clicked) {
      this.cat5.x -= 2;
      this.cat5.y += 3;
      this.cat5.animations.play(this.arCatsZap[4], 30, true);
      this.cat5.scale.x = -1;
    }
    game.time.events.add(1500, this.loseGame, this);
  },
  activateTree: function () {
    var star = this.layerMain.add(game.add.sprite(226, 10, "ss_cats"));
    star.animations.add(
      "star_win",
      Phaser.Animation.generateFrameNames("star_win_", 0, 27, "", 4),
      30
    );
    star.animations.play("star_win", 30, true);
    for (var i = 0; i < this.arLamps.length; i++)
      this.arLamps[i].animations.play("lamp", 30, true);
  },
  winGame10: function () {
    this.gameStop = true;
    this.tweenBar.stop();
    this.pauseButton.visible = false;
    this.activateTree();
    game.time.events.add(1200, this.clearGame, this);
  },
  fnPause: function () {
    if (!game.sound.mute) {
      MainGame.isGoAway = true;
      game.sound.mute = true;
    } else MainGame.isGoAway = false;
  },
  fnResume: function () {
    if (MainGame.isGoAway) game.sound.mute = false;
  },
};
MainGame.MainMenu = function (game) {
  this.music = null;
  this.playButton = null;
  this.moreGames = null;
  this.creditsButton = null;
  this.musicButton = null;
};
MainGame.MainMenu.prototype = {
  create: function () {
    var bgm1 = game.add.sprite(MainGame.oldWorldX, 0, "bg_menu");
    bgm1.anchor.setTo(0.5, 0);
    this.layerMain = game.add.group();
    this.layerMain.x = MainGame.sdvigX;
    this.box = this.layerMain.add(game.add.sprite(2, 232, "ss_pers"));
    this.box.animations.add(
      "dod1",
      Phaser.Animation.generateFrameNames("dod_dance_yellow_", 0, 16, "", 4),
      30
    );
    this.box.animations.play("dod1", 30, true);
    this.box = this.layerMain.add(game.add.sprite(98, 194, "ss_pers"));
    this.box.animations.add(
      "dod2",
      Phaser.Animation.generateFrameNames("dod_game_orange_", 0, 14, "", 4),
      30
    );
    this.box.animations.play("dod2", 30, true);
    this.box = this.layerMain.add(game.add.sprite(213, 157, "ss_pers"));
    this.box.animations.add(
      "dod3",
      Phaser.Animation.generateFrameNames("dod1_stop_blue_", 0, 16, "", 4),
      30
    );
    this.box.animations.play("dod3", 30, true);
    this.box = this.layerMain.add(game.add.sprite(307, 154, "ss_pers"));
    this.box.animations.add(
      "dod4",
      Phaser.Animation.generateFrameNames("dodDIG_dance_", 0, 25, "", 4),
      30
    );
    this.box.animations.play("dod4", 30, true);
    this.box = this.layerMain.add(game.add.sprite(394, 150, "ss_pers"));
    this.box.animations.add(
      "dod5",
      Phaser.Animation.generateFrameNames("grinch_stop_", 0, 24, "", 4),
      30
    );
    this.box.animations.play("dod5", 30, true);
    addLogo(MainGame.sdvigX, MainGame.Config.GAME_HEIGHT * 0.85, 0.8, false);
    this.playButton = this.layerMain.add(
      game.add.sprite(
        369,
        MainGame.Config.GAME_HEIGHT * 0.82,
        "ss_main",
        "btn_play_0000"
      )
    );
    this.playButton.anchor.setTo(0.5, 0.5);
    this.playButton.inputEnabled = true;
    this.playButton.events.onInputDown.add(this.startGame, this);
    game.add.tween(this.playButton.scale).to(
      {
        x: 1.1,
        y: 1.1,
      },
      630,
      Phaser.Easing.Linear.None,
      true,
      0,
      -1,
      true
    );
    this.moreGames = this.layerMain.add(
      game.add.sprite(
        182,
        MainGame.Config.GAME_HEIGHT * 0.82,
        "ss_main",
        "btn_moregames_0000"
      )
    );
    this.moreGames.anchor.setTo(0.5, 0.5);
    this.moreGames.inputEnabled = true;
    var action = MainGame.linkMoreAPI?.action;
    if (MainGame.logoIsLoaded && !MainGame.linkMoreAPI.error)
      this.moreGames.events.onInputDown.add(action);
    this.creditsButton = this.layerMain.add(
      game.add.sprite(33, 28, "ss_main", "btn_credits_0000")
    );
    this.creditsButton.anchor.setTo(0.5, 0.5);
    this.creditsButton.inputEnabled = true;
    this.creditsButton.events.onInputDown.add(this.goCredits, this);
    this.musicButton = this.layerMain.add(
      game.add.sprite(503, 28, "ss_main", "btn_sound_on_0000")
    );
    this.musicButton.anchor.setTo(0.5, 0.5);
    this.musicButton.inputEnabled = true;
    this.musicButton.events.onInputDown.add(muteSounds, this);
    if (MainGame.isMusicMuted)
      this.musicButton.frameName = "btn_sound_off_0000";
    if (MainGame.firstGo) this.musicButton.frameName = "btn_sound_off_0000";
    else playMusic(0);
    game.input.onDown.addOnce(this.playOnce, this);
    fadeOut();
    MainGame.lifes = 3;
    MainGame.score_n = 0;
    MainGame.score_t = 0;
    MainGame.numLevel = 1;
    MainGame.levelPlayed = 1;
    MainGame.ciclLevel = 1;
    MainGame.numDifficult = 0;
    MainGame.fasterNum = 0;
  },
  playOnce: function () {
    if (!MainGame.firstGo) return;
    MainGame.firstGo = false;
    this.musicButton.frameName = "btn_sound_on_0000";
    playMusic(0);
  },
  goCredits: function () {
    goToState("Credits");
  },
  startGame: function () {
    stopMusic();
    shuffleArr(MainGame.arrGames);
    var temp = MainGame.arrGames[1];
    if (MainGame.arrGames[0] == 3) {
      MainGame.arrGames[0] = temp;
      MainGame.arrGames[1] = 3;
    }
    MainGame.miniGame = MainGame.arrGames[MainGame.ciclLevel - 1];
    if (MainGame.firstTime) this.state.start("Preloader2");
    else if (MainGame.isGDVersion) {
      if (MainGame.isGDapiLoaded) {
        MainGame.isGDfrom = 0;
        GameAPI.GameBreak.request(() => {pauseGame()}, () => {resumeGame()});
      }
    } else this.state.start("Game");
  },
};
MainGame.Faster = function (game) {
  this.text = null;
};
MainGame.Faster.prototype = {
  create: function () {
    game.stage.backgroundColor = "#031D4A";
    game.time.events.add(1e3, this.nextGame, this);
    playSound(2);
    this.layerMain = game.add.group();
    this.layerMain.x = MainGame.sdvigX;
    this.text = this.layerMain.add(
      game.add.sprite(268, 160, "ss_main", "txt_faster_0000")
    );
    this.text.anchor.setTo(0.5, 0.5);
    if (MainGame.fasterNum == 0)
      game.add
        .tween(this.text)
        .to({ alpha: 0.1 }, 200, Phaser.Easing.Linear.None, true, 0, 0, true);
    else if (MainGame.fasterNum == 1) {
      game.add
        .tween(this.text)
        .to({ alpha: 0.1 }, 200, Phaser.Easing.Linear.None, true, 0, -1, true);
      this.text.scale.setTo(1.1, 1.1);
    } else if (MainGame.fasterNum == 2) {
      this.text.y = -100;
      game.add
        .tween(this.text)
        .to({ y: 160 }, 800, Phaser.Easing.Elastic.Out)
        .start();
      this.text.scale.setTo(1.2, 1.2);
    } else if (MainGame.fasterNum == 3)
      game.add
        .tween(this.text)
        .to({ angle: 360 }, 200, Phaser.Easing.Linear.None, true, 0, 2);
    else if (MainGame.fasterNum == 4) {
      this.text.x = 268 - 160;
      this.text.scale.setTo(0, 0);
      game.add
        .tween(this.text.scale)
        .to({ x: 0.8, y: 0.8 }, 200, Phaser.Easing.Linear.None, true);
      this.text2 = this.layerMain.add(
        game.add.sprite(268, 160, "ss_main", "txt_faster_0000")
      );
      this.text2.anchor.setTo(0.5, 0.5);
      this.text2.scale.setTo(0, 0);
      game.add
        .tween(this.text2.scale)
        .to({ x: 0.8, y: 0.8 }, 200, Phaser.Easing.Linear.None, true, 200);
      this.text3 = this.layerMain.add(
        game.add.sprite(268 + 160, 160, "ss_main", "txt_faster_0000")
      );
      this.text3.anchor.setTo(0.5, 0.5);
      this.text3.scale.setTo(0, 0);
      game.add
        .tween(this.text3.scale)
        .to({ x: 0.8, y: 0.8 }, 200, Phaser.Easing.Linear.None, true, 400);
    } else if (MainGame.fasterNum >= 5) {
      this.text.x = 268 - 160;
      this.text.y = 80 + 10;
      this.text.scale.setTo(0.8, 0.8);
      game.add
        .tween(this.text)
        .to({ alpha: 0.1 }, 100, Phaser.Easing.Linear.None, true, 0, -1, true);
      text = this.layerMain.add(
        game.add.sprite(268, 80 + 10, "ss_main", "txt_faster_0000")
      );
      text.anchor.setTo(0.5, 0.5);
      text.scale.setTo(0.8, 0.8);
      game.add
        .tween(text)
        .to({ alpha: 0.1 }, 100, Phaser.Easing.Linear.None, true, 0, -1, true);
      text = this.layerMain.add(
        game.add.sprite(268 + 160, 80 + 10, "ss_main", "txt_faster_0000")
      );
      text.anchor.setTo(0.5, 0.5);
      text.scale.setTo(0.8, 0.8);
      game.add
        .tween(text)
        .to({ alpha: 0.1 }, 100, Phaser.Easing.Linear.None, true, 0, -1, true);
      text = this.layerMain.add(
        game.add.sprite(268 - 160, 80 + 80 + 10, "ss_main", "txt_faster_0000")
      );
      text.anchor.setTo(0.5, 0.5);
      text.scale.setTo(0.8, 0.8);
      game.add
        .tween(text)
        .to({ alpha: 0.1 }, 100, Phaser.Easing.Linear.None, true, 0, -1, true);
      text = this.layerMain.add(
        game.add.sprite(268, 80 + 80 + 10, "ss_main", "txt_faster_0000")
      );
      text.anchor.setTo(0.5, 0.5);
      text.scale.setTo(0.8, 0.8);
      game.add
        .tween(text)
        .to({ alpha: 0.1 }, 100, Phaser.Easing.Linear.None, true, 0, -1, true);
      text = this.layerMain.add(
        game.add.sprite(268 + 160, 80 + 80 + 10, "ss_main", "txt_faster_0000")
      );
      text.anchor.setTo(0.5, 0.5);
      text.scale.setTo(0.8, 0.8);
      game.add
        .tween(text)
        .to({ alpha: 0.1 }, 100, Phaser.Easing.Linear.None, true, 0, -1, true);
      text = this.layerMain.add(
        game.add.sprite(
          268 - 160,
          80 + 80 + 80 + 10,
          "ss_main",
          "txt_faster_0000"
        )
      );
      text.anchor.setTo(0.5, 0.5);
      text.scale.setTo(0.8, 0.8);
      game.add
        .tween(text)
        .to({ alpha: 0.1 }, 100, Phaser.Easing.Linear.None, true, 0, -1, true);
      text = this.layerMain.add(
        game.add.sprite(268, 80 + 80 + 80 + 10, "ss_main", "txt_faster_0000")
      );
      text.anchor.setTo(0.5, 0.5);
      text.scale.setTo(0.8, 0.8);
      game.add
        .tween(text)
        .to({ alpha: 0.1 }, 100, Phaser.Easing.Linear.None, true, 0, -1, true);
      text = this.layerMain.add(
        game.add.sprite(
          268 + 160,
          80 + 80 + 80 + 10,
          "ss_main",
          "txt_faster_0000"
        )
      );
      text.anchor.setTo(0.5, 0.5);
      text.scale.setTo(0.8, 0.8);
      game.add
        .tween(text)
        .to({ alpha: 0.1 }, 100, Phaser.Easing.Linear.None, true, 0, -1, true);
    }
    MainGame.fasterNum++;
  },
  nextGame: function () {
    this.state.start("Game");
  },
};
MainGame.Preloader2 = function (game) {
  this.background = null;
  this.preloadBar = null;
  this.ready = false;
};
MainGame.Preloader2.prototype = {
  preload: function () {
    var bgm1 = game.add.sprite(MainGame.oldWorldX, 0, "bg_menu");
    bgm1.anchor.setTo(0.5, 0);
    addLogo(
      MainGame.Config.SCREEN_MIDX + 20,
      MainGame.Config.SCREEN_MIDY + 70,
      0.9,
      true
    );
    this.background = this.add.sprite(
      MainGame.Config.SCREEN_MIDX - 193,
      MainGame.Config.SCREEN_MIDY + 145,
      "preloaderBackground"
    );
    this.preloadBar = this.add.sprite(
      MainGame.Config.SCREEN_MIDX - 193,
      MainGame.Config.SCREEN_MIDY + 145,
      "preloaderBar"
    );
    this.load.setPreloadSprite(this.preloadBar);
    game.load.bitmapFont(
      "dereza2",
      "assets/fonts/bmf_dereza2_0.png",
      "assets/fonts/bmf_dereza2.fnt"
    );
    game.load.image("bg_pause", "assets/backgrounds/bg_pause.png?r=1");
    game.load.image("bg_axe", "assets/backgrounds/bg_axe.png?r=1");
    game.load.image("bg_battle", "assets/backgrounds/bg_battle.png?r=1");
    game.load.image(
      "bg_bridge_win",
      "assets/backgrounds/bg_bridge_win.png?r=1"
    );
    game.load.image("bg_cats", "assets/backgrounds/bg_cats.png?r=1");
    game.load.image(
      "bg_christmastree",
      "assets/backgrounds/bg_christmastree.png?r=2"
    );
    game.load.image("bg_deer", "assets/backgrounds/bg_deer.png?r=1");
    game.load.image("bg_grinch", "assets/backgrounds/bg_grinch.png?r=1");
    game.load.image("bg_kiss", "assets/backgrounds/bg_kiss.png?r=1");
    game.load.image("bg_skiing", "assets/backgrounds/bg_skiing.png?r=1");
    game.load.image(
      "bg_skiing_ravine",
      "assets/backgrounds/bg_skiing_ravine.png?r=1"
    );
    game.load.image("bg_slapstick", "assets/backgrounds/bg_slapstick.png?r=1");
    game.load.image("bg_tongue", "assets/backgrounds/bg_tongue.png?r=1");
    game.load.image("box", "assets/box.png?r=1");
    game.load.atlasJSONHash(
      "ss_score",
      "assets/entities/ss_score.png?r=1",
      "assets/entities/ss_score.json?r=1"
    );
    game.load.atlasJSONHash(
      "ss_deer",
      "assets/entities/ss_deer.png?r=1",
      "assets/entities/ss_deer.json?r=1"
    );
    game.load.atlasJSONHash(
      "ss_battle",
      "assets/entities/ss_battle.png?r=1",
      "assets/entities/ss_battle.json?r=1"
    );
    game.load.atlasJSONHash(
      "ss_star",
      "assets/entities/ss_star.png?r=1",
      "assets/entities/ss_star.json?r=1"
    );
    game.load.atlasJSONHash(
      "ss_tongue",
      "assets/entities/ss_tongue.png?r=1",
      "assets/entities/ss_tongue.json?r=1"
    );
    game.load.atlasJSONHash(
      "ss_skiing",
      "assets/entities/ss_skiing.png?r=1",
      "assets/entities/ss_skiing.json?r=1"
    );
    game.load.atlasJSONHash(
      "ss_slapstick",
      "assets/entities/ss_slapstick.png?r=2",
      "assets/entities/ss_slapstick.json?r=2"
    );
    game.load.atlasJSONHash(
      "ss_axe",
      "assets/entities/ss_axe.png?r=1",
      "assets/entities/ss_axe.json?r=1"
    );
    game.load.atlasJSONHash(
      "ss_grinch",
      "assets/entities/ss_grinch.png?r=1",
      "assets/entities/ss_grinch.json?r=1"
    );
    game.load.atlasJSONHash(
      "ss_kiss",
      "assets/entities/ss_kiss.png?r=1",
      "assets/entities/ss_kiss.json?r=1"
    );
    game.load.atlasJSONHash(
      "ss_cats",
      "assets/entities/ss_cats.png?r=1",
      "assets/entities/ss_cats.json?r=1"
    );
  },
  create: function () {
    this.preloadBar.cropEnabled = false;
  },
  update: function () {
    if (this.ready == false) {
      this.ready = true;
      MainGame.firstTime = false;
      this.state.start("Game");
      // if (MainGame.isGDVersion)
      //   if (MainGame.isGDapiLoaded) GameAPI.GameBreak.request(() => {pauseGame()}, () => {resumeGame()});
      //   else initGDAPI();
      // else this.state.start("Game");
    }
  },
};
MainGame.Preloader = function (game) {
  this.background = null;
  this.preloadBar = null;
  this.ready = false;
};
MainGame.Preloader.prototype = {
  preload: function () {
    game.stage.backgroundColor = "#0E93CB";
    addLogo(
      MainGame.Config.SCREEN_MIDX + 20,
      MainGame.Config.SCREEN_MIDY + 70,
      0.9,
      true
    );
    this.background = this.add.sprite(
      MainGame.Config.SCREEN_MIDX - 193,
      MainGame.Config.SCREEN_MIDY,
      "preloaderBackground"
    );
    this.preloadBar = this.add.sprite(
      MainGame.Config.SCREEN_MIDX - 193,
      MainGame.Config.SCREEN_MIDY,
      "preloaderBar"
    );
    this.load.setPreloadSprite(this.preloadBar);
    game.load.audio("music-menu", [
      "assets/audio/ogg/menu.ogg",
      "assets/audio/mp3/menu.mp3",
    ]);
    game.load.audio("music-ingame1", [
      "assets/audio/ogg/ingame1.ogg",
      "assets/audio/mp3/ingame1.mp3",
    ]);
    game.load.audio("music-ingame2", [
      "assets/audio/ogg/ingame2.ogg",
      "assets/audio/mp3/ingame2.mp3",
    ]);
    game.load.audio("music-ingame3", [
      "assets/audio/ogg/ingame3.ogg",
      "assets/audio/mp3/ingame3.mp3",
    ]);
    game.load.audio("music-ingame4", [
      "assets/audio/ogg/ingame4.ogg",
      "assets/audio/mp3/ingame4.mp3",
    ]);
    game.load.audio("music-ingame5", [
      "assets/audio/ogg/ingame5.ogg",
      "assets/audio/mp3/ingame5.mp3",
    ]);
    game.load.audio("sfx-fast", ["assets/audio/sfx_f.wav"]);
    game.load.audio("sfx-win", ["assets/audio/sfx_w.wav"]);
    game.load.audio("sfx-lose", ["assets/audio/sfx_l.wav"]);
    game.load.image("bg_menu", "assets/backgrounds/bg_menu.png?r=2");
    game.load.image("bg_credits", "assets/backgrounds/bg_credits.png?r=2");
    game.load.atlasJSONHash(
      "ss_main",
      "assets/entities/ss_main.png?r=1",
      "assets/entities/ss_main.json?r=1"
    );
    game.load.atlasJSONHash(
      "ss_pers",
      "assets/entities/ss_pers.png?r=1",
      "assets/entities/ss_pers.json?r=1"
    );
  },
  create: function () {
    MainGame.s_musicM = game.add.audio("music-menu", 1, true);
    MainGame.s_musicG1 = game.add.audio("music-ingame1", 1, true);
    MainGame.s_musicG2 = game.add.audio("music-ingame2", 1, true);
    MainGame.s_musicG3 = game.add.audio("music-ingame3", 1, true);
    MainGame.s_musicG4 = game.add.audio("music-ingame4", 1, true);
    MainGame.s_musicG5 = game.add.audio("music-ingame5", 1, true);
    MainGame.s_sounds1 = game.add.audio("sfx-fast", 0.4);
    MainGame.s_sounds2 = game.add.audio("sfx-win", 0.6);
    MainGame.s_sounds3 = game.add.audio("sfx-lose", 0.4);
    this.preloadBar.cropEnabled = false;
  },
  update: function () {
    if (this.ready == false) {
      this.ready = true;
      game.state.start("Menu");
      // MainGame.linkAPI.Branding.displaySplashScreen(continueGame);
    }
  },
};
MainGame.Score = function (game) {
  this.dodik1 = null;
  this.dodik2 = null;
  this.dodik3 = null;
  this.groban = null;
  this.grob = null;
  this.textScore = null;
  this.noTimerYet = false;
  this.gameOver = false;
  this.btnReplay = null;
  this.btnHome = null;
};
MainGame.Score.prototype = {
  create: function () {
    game.stage.backgroundColor = "#C5F3F5";
    var posX = 268;
    var posY = 150;
    var sdvigY = 10;
    addLogo(MainGame.sdvigX, 18, 0.8, false);
    this.layerMain = game.add.group();
    this.layerMain.x = MainGame.sdvigX;
    this.dodik1 = this.layerMain.add(
      game.add.sprite(posX - 100, posY - sdvigY, "ss_score")
    );
    this.dodik1.anchor.setTo(0.5, 0.5);
    this.dodik1.animations.add(
      "dod_dance",
      Phaser.Animation.generateFrameNames("dod_dance_", 0, 17, "", 4),
      30
    );
    this.dodik1.animations.play("dod_dance", 30, true);
    if (MainGame.lostLevel) {
      if (MainGame.lifes >= 1) {
        this.dodik2 = this.layerMain.add(
          game.add.sprite(268, posY - sdvigY, "ss_score")
        );
        this.dodik2.anchor.setTo(0.5, 0.5);
        this.dodik2.animations.add(
          "dod_dance",
          Phaser.Animation.generateFrameNames("dod_dance_", 0, 17, "", 4),
          30
        );
        this.dodik2.animations.play("dod_dance", 30, true);
      } else {
        this.dodik2 = this.layerMain.add(
          game.add.sprite(268, posY, "ss_main", "headstone_0000")
        );
        this.dodik2.anchor.setTo(0.5, 0.5);
      }
      if (MainGame.lifes >= 2) {
        this.dodik3 = this.layerMain.add(
          game.add.sprite(posX + 100, posY - sdvigY, "ss_score")
        );
        this.dodik3.anchor.setTo(0.5, 0.5);
        this.dodik3.animations.add(
          "dod_dance",
          Phaser.Animation.generateFrameNames("dod_dance_", 0, 17, "", 4),
          30
        );
        this.dodik3.animations.play("dod_dance", 30, true);
      } else {
        this.dodik3 = this.layerMain.add(
          game.add.sprite(posX + 100, posY, "ss_main", "headstone_0000")
        );
        this.dodik3.anchor.setTo(0.5, 0.5);
      }
      if (MainGame.lifes == 0) stopMusic();
      playSound(3);
    } else {
      if (MainGame.lifes < 3) {
        this.dodik3 = this.layerMain.add(
          game.add.sprite(posX + 100, posY, "ss_main", "headstone_0000")
        );
        this.dodik3.anchor.setTo(0.5, 0.5);
      } else {
        this.dodik3 = this.layerMain.add(
          game.add.sprite(posX + 100, posY - sdvigY, "ss_score")
        );
        this.dodik3.anchor.setTo(0.5, 0.5);
        this.dodik3.animations.add(
          "dod_dance",
          Phaser.Animation.generateFrameNames("dod_dance_", 0, 17, "", 4),
          30
        );
        this.dodik3.animations.play("dod_dance", 30, true);
      }
      if (MainGame.lifes < 2) {
        this.dodik2 = this.layerMain.add(
          game.add.sprite(268, posY, "ss_main", "headstone_0000")
        );
        this.dodik2.anchor.setTo(0.5, 0.5);
      } else {
        this.dodik2 = this.layerMain.add(
          game.add.sprite(268, posY - sdvigY, "ss_score")
        );
        this.dodik2.anchor.setTo(0.5, 0.5);
        this.dodik2.animations.add(
          "dod_dance",
          Phaser.Animation.generateFrameNames("dod_dance_", 0, 17, "", 4),
          30
        );
        this.dodik2.animations.play("dod_dance", 30, true);
      }
      playSound(1);
    }
    var posGrobX = 0;
    if (MainGame.lostLevel && MainGame.lifes < 3) {
      if (MainGame.lifes == 2) posGrobX = posX + 100 - 5;
      else if (MainGame.lifes == 1) posGrobX = posX - 5;
      else if (MainGame.lifes == 0) posGrobX = posX - 100 - 5;
      this.groban = this.layerMain.add(
        game.add.sprite(posGrobX, posY - 90, "ss_score")
      );
      this.groban.anchor.setTo(0.5, 0.5);
      this.groban.animations.add(
        "headstone_down",
        Phaser.Animation.generateFrameNames("headstone_down_", 0, 7, "", 4),
        30
      );
      this.groban.animations.play("headstone_down", 30, false);
    }
    this.gameOver = false;
    this.noTimerYet = false;
    this.textScore = this.layerMain.add(
      game.add.bitmapText(230, 200, "dereza2", String(MainGame.score_t), 54)
    );
    this.textScore.align = "center";
    if (MainGame.lostLevel) {
      if (MainGame.lifes == 0) this.gameOver = true;
      game.time.events.add(1e3, this.checkRekalama, this);
    }
  },
  nextGame: function () {
    addCiclNextGame();
    if (MainGame.lifes > 0) {
      MainGame.miniGame = MainGame.arrGames[MainGame.ciclLevel - 1];
      if (MainGame.levelPlayed > 1 && (MainGame.levelPlayed - 1) % 3 == 0)
        this.state.start("Faster");
      else this.state.start("Game");
    } else {
      this.btnReplay = this.layerMain.add(
        game.add.sprite(268 + 80, 500, "ss_main", "btn_replay_0000")
      );
      this.btnReplay.anchor.setTo(0.5, 0.5);
      this.btnReplay.inputEnabled = true;
      this.btnReplay.events.onInputDown.add(this.startGame, this);
      game.add
        .tween(this.btnReplay)
        .to({ y: 300 }, 1e3, Phaser.Easing.Elastic.Out)
        .start();
      this.btnHome = this.layerMain.add(
        game.add.sprite(268 - 80, 500, "ss_main", "btn_home_0000")
      );
      this.btnHome.anchor.setTo(0.5, 0.5);
      this.btnHome.inputEnabled = true;
      this.btnHome.events.onInputDown.add(this.goToMenu, this);
      game.add
        .tween(this.btnHome)
        .to({ y: 300 }, 1e3, Phaser.Easing.Elastic.Out)
        .start();
      var text_gameOver = this.layerMain.add(
        game.add.sprite(268, -100, "ss_main", "txt_gameover_0000")
      );
      text_gameOver.anchor.setTo(0.5, 0.5);
      game.add
        .tween(text_gameOver)
        .to({ y: 78 }, 1e3, Phaser.Easing.Elastic.Out)
        .start();
    }
  },
  checkRekalama: function () {
    GameAPI.GameBreak.request(this.fnPause, this.fnResume);
  },
  fnPause: function () {
    if (!game.sound.mute) {
      MainGame.isGoAway = true;
      game.sound.mute = true;
    } else MainGame.isGoAway = false;
  },
  fnResume: function () {
    if (MainGame.isGoAway) game.sound.mute = false;
    game.state.states.Score.nextGame();
  },
  goToMenu: function (pointer) {
    this.state.start("Menu");
  },
  startGame: function (pointer) {
    MainGame.lifes = 3;
    MainGame.score_n = 0;
    MainGame.score_t = 0;
    MainGame.numLevel = 1;
    MainGame.levelPlayed = 1;
    MainGame.ciclLevel = 1;
    MainGame.numDifficult = 1;
    MainGame.fasterNum = 0;
    MainGame.miniGame = MainGame.arrGames[MainGame.ciclLevel - 1];
    this.state.start("Game");
  },
  update: function () {
    if (MainGame.lostLevel) {
      if (MainGame.lifes == 2 && this.dodik3.animations.currentAnim.frame == 3)
        this.dodik3.kill();
      if (MainGame.lifes == 1 && this.dodik2.animations.currentAnim.frame == 3)
        this.dodik2.kill();
      if (MainGame.lifes == 0 && this.dodik1.animations.currentAnim.frame == 3)
        this.dodik1.kill();
    }
    if (this.gameOver) return;
    this.updateText();
  },
  goNextGame: function () {
    if (!this.noTimerYet && !MainGame.lostLevel) {
      this.noTimerYet = true;
      game.time.events.add(500, this.checkRekalama, this);
    }
  },
  updateText: function () {
    if (MainGame.score_t < MainGame.score_n) {
      MainGame.score_t += 2;
      this.textScore.text = String(MainGame.score_t);
    } else this.goNextGame();
  },
};
MainGame.Boot = function (game) {};
Phaser.Game.prototype.gamePaused = function (event) {
  if (this._codePaused) this.sound.setMute();
  if (!this._paused) {
    this._paused = true;
    this.time.gamePaused();
    this.onPause.dispatch(event);
  }
};
Phaser.Game.prototype.gameResumed = function (event) {
  if (this._codePaused) this.sound.unsetMute();
  if (this._paused && !this._codePaused) {
    this._paused = false;
    this.time.gameResumed();
    this.input.reset();
    this.onResume.dispatch(event);
  }
};
MainGame.Boot.prototype = {
  init: function () {
    this.input.maxPointers = 2;
    if (this.game.device.desktop) {
      console.log("DESKTOP");
      this.scale.scaleMode = Phaser.ScaleManager.SHOW_ALL;
      this.scale.pageAlignHorizontally = true;
      this.scale.pageAlignVertically = true;
      this.scale.setGameSize(MainGame.Config.GAME_WIDTH, MainGame.Config.GAME_HEIGHT)
      this.scale.setUserScale(MainGame.Config.DEVICE_RATIO)
      this.scale.updateLayout();
      
    } else {
      console.log("MOBILE");
      this.scale.scaleMode = Phaser.ScaleManager.SHOW_ALL;
      this.scale.pageAlignHorizontally = true;
      this.scale.pageAlignVertically = true;
      this.scale.forceLandscape = true;
      this.scale.updateLayout();
      this.scale.forceOrientation(true, false);
      this.scale.setResizeCallback(this.gameResized, this);
      this.scale.enterIncorrectOrientation.add(
        this.enterIncorrectOrientation,
        this
      );
      this.scale.leaveIncorrectOrientation.add(
        this.leaveIncorrectOrientation,
        this
      );
    }
    this.game.onPause.add(this.onGamePause, this);
    this.game.onResume.add(this.onGameResume, this);
    this.load.crossOrigin = "anonymous";
    MainGame.oldWorldX = this.world.centerX;
    MainGame.oldWorldY = this.world.centerY;
    setTimeout(function () {
      window.scrollTo(0, 1);
    }, 100);
  },
  preload: function () {
    this.load.image("preloaderBackground", "assets/preloader_back.png?r=2");
    this.load.image("preloaderBar", "assets/preloader_bar.png?r=2");
    if (
      MainGame.linkLogoAPI.image != null &&
      MainGame.linkLogoAPI.image != false
    )
      game.load.image("logoSponsor", MainGame.linkLogoAPI.image);
  },
  create: function () {
    this.state.start("Preloader");
  },
  onGamePause: function () {
    if (!game.device.webAudio) return;
    if (!game.sound.mute) {
      MainGame.isGoAway = true;
      game.sound.mute = true;
    } else MainGame.isGoAway = false;
  },
  onGameResume: function () {
    if (!game.device.webAudio) return;
    if (MainGame.isGoAway) game.sound.mute = false;
  },
  enterIncorrectOrientation: function () {
    setTimeout(function () {
      window.scrollTo(0, 1);
    }, 100);
    MainGame.orientated = false;
    document.getElementById("orientation").style.display = "block";
    if (!game.device.android) {
      document.getElementById("orientation").style.width =
        window.innerWidth + "px";
      document.getElementById("orientation").style.height =
        window.innerHeight + "px";
    }
  },
  leaveIncorrectOrientation: function () {
    MainGame.orientated = true;
    if (MainGame.loadIncorrect) window.location.reload();
    document.getElementById("orientation").style.display = "none";
  },
};
