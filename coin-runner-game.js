// Coin Runner Game - Wait for DOM to be ready
(function() {
  'use strict';
  
  // Wait for DOM to be fully loaded
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGame);
  } else {
    initGame();
  }
  
  function initGame() {
    console.log('🎮 Initializing Coin Runner game...');
    
    // Update DOM selectors for coin-runner specific IDs
    const canvas = document.getElementById('c-coin-runner');
        const hudLevel = document.getElementById('hudLevel');
        const hudBanked = document.getElementById('hudBanked');
        const hudCarried = document.getElementById('hudCarried');
        const hudCombo = document.getElementById('hudCombo');
        const comboPill = document.getElementById('combopill');
        const hudTime = document.getElementById('hudTime');
        const hudLives = document.getElementById('hudLives');
        const overlay = document.getElementById('overlay-coin-runner');
        const panel = document.getElementById('panel');
        const panelTitle = document.getElementById('panelTitle');
        const panelSub = document.getElementById('panelSub');
        const panelBtns = document.getElementById('panelBtns');
        const btnPrimary = document.getElementById('btnPrimary');
        const btnUpgrades = document.getElementById('btnUpgrades');
        const btnSkins = document.getElementById('btnSkins');
        const btnShop = document.getElementById('btnShop');
        const btnAchievements = document.getElementById('btnAchievements');
        const btnSettings = document.getElementById('btnSettings');
        const upgradeShop = document.getElementById('upgradeShop');
        const skinsShop = document.getElementById('skinsShop');
        const realShop = document.getElementById('realShop');
        const achievementsPanel = document.getElementById('achievementsPanel');
        const settingsEl = document.getElementById('settings');
        const skinsGrid = document.getElementById('skinsGrid');
        const achievementsGrid = document.getElementById('achievementsGrid');
        const currentSkinName = document.getElementById('currentSkinName');
        const achievementCount = document.getElementById('achievementCount');
        const vol = document.getElementById('vol'), volv = document.getElementById('volv');
        const reduceMotionEl = document.getElementById('reduceMotion');
        const oneHandEl = document.getElementById('oneHand');
        const resetProg = document.getElementById('resetProg');
        const bestTimes = document.getElementById('bestTimes');
        const toastEl = document.getElementById('toast');
        const totalCoinsEl = document.getElementById('totalCoins');
        const upgradeGrid = document.getElementById('upgradeGrid');
        
        const W = 960, H = 720;
        let ctx = canvas ? canvas.getContext('2d') : null;
        
        if (!ctx) {
          console.error('Canvas not found!');
        } else {
          
/*** 10 COLORFUL LEVEL THEMES - Progressive Rainbow with unique patterns ***/
const LEVEL_THEMES = [
  { name: 'Steel Grey', bg1: '#b8b8b8', bg2: '#888888', base: '#606060', accent: '#2a2a2a', coin: '#1a1a1a', player: '#000000', pattern: 'grid' },
  { name: 'Emerald Surge', bg1: '#a8d8a8', bg2: '#60a860', base: '#2d5f2d', accent: '#0d3f0d', coin: '#1a1a1a', player: '#052005', pattern: 'waves' },
  { name: 'Azure Wave', bg1: '#a0c0ff', bg2: '#5080d0', base: '#2050a0', accent: '#103070', coin: '#001040', player: '#000520', pattern: 'dots' },
  { name: 'Violet Storm', bg1: '#d0a0ff', bg2: '#9050d0', base: '#6020a0', accent: '#401070', coin: '#200050', player: '#100030', pattern: 'diagonal' },
  { name: 'Golden Blaze', bg1: '#fff0a0', bg2: '#ffd050', base: '#d0a020', accent: '#907010', coin: '#504010', player: '#302010', pattern: 'rings' },
  { name: 'Crimson Fire', bg1: '#ffa0a0', bg2: '#d05050', base: '#a02020', accent: '#701010', coin: '#400808', player: '#200404', pattern: 'flames' },
  { name: 'Cyber Teal', bg1: '#a0f0f0', bg2: '#50c0c0', base: '#208080', accent: '#105050', coin: '#082828', player: '#041414', pattern: 'circuit' },
  { name: 'Neon Fusion', bg1: '#ffa0ff', bg2: '#ff50ff', base: '#c020c0', accent: '#801080', coin: '#400840', player: '#200420', pattern: 'pulse' },
  { name: 'Toxic Lime', bg1: '#d0ff80', bg2: '#a0d040', base: '#70a010', accent: '#507008', coin: '#304004', player: '#182002', pattern: 'hex' },
  { name: 'Inferno Chaos', bg1: '#ff8080', bg2: '#ff40ff', base: '#c020c0', accent: '#801080', coin: '#ffd000', player: '#000000', pattern: 'chaos' }
];
let currentTheme = LEVEL_THEMES[0];
function applyTheme(lv) {
  currentTheme = LEVEL_THEMES[(lv - 1) % LEVEL_THEMES.length];
}

/*** SPEC baseline with RETRO theme ***/
const SPEC = {
  game_title: "COIN RUNNER",
  world: {
    size_px: [960, 720],
    base_area: { x: 40, y: 280, w: 120, h: 160, color: "#666666" },
    walls_margin_px: 24,
    camera_shake_px: 2
  },
  player: {
    radius_px: 14,
    color: "#000000",
    speed_px_s: 200,
    accel_px_s2: 1100,
    friction: 0.86,
    dash: {
      speed_px_s: 420,
      duration_ms: 180,
      cooldown_ms: 1400
    },
    carry_slow_pct: 0.87,
    lives: 3,
    invulnerability_ms_on_hit: 1200
  },
  coins: {
    per_level: 14,
    value: 1,
    spawn_padding_px: 48,
    magnet_radius_px: 36,
    pickup_sound: "bleep_up"
  },
  banking: {
    coins_to_level_up: 10,
    bank_sound: "chime",
    text_pop_scale: [0.8, 1.2],
    text_pop_ms: 220
  },
  enemies: [
    {
      id: "patroller",
      radius_px: 14,
      color: "#333333",
      count_by_level: [2, 3, 4, 5, 6],
      speed_px_s_by_level: [110, 130, 150, 170, 190],
      ai: "patrol_and_chase_if_close",
      chase_range_px: 180
    },
    {
      id: "orbiter",
      radius_px: 10,
      color: "#666666",
      count_by_level: [1, 2, 2, 3, 3],
      speed_px_s_by_level: [85, 100, 120, 140, 160],
      ai: "orbit_random_waypoints"
    }
  ],
  powerups: {
    magnet: { radius_px: 120, duration_s: 5, p_spawn: 0.20 },
    shield: { duration_s: 4, p_spawn: 0.12 },
    dash_refill: { p_spawn: 0 },
    speed: { duration_s: 4, p_spawn: 0.12 }
  },
  collision: {
    forgiveness_px: 4,
    hit_knockback_px: 18,
    drop_scatter_px: 40
  },
  levels: {
    max_levels: 10,
    time_bonus_per_level_s: 10,
    arena_padding_shrink_px_per_level: 3
  },
  scoring: {
    score_per_banked_coin: 10,
    score_per_levelup: 100,
    combo_bank_window_ms: 900,
    combo_multiplier_step: 0.2,
    combo_multiplier_cap: 2.0
  },
  ui: {
    theme: {
      bg: "#999999",
      fg: "#000000",
      accent: "#333333",
      good: "#666666",
      warn: "#000000",
      bad: "#1a1a1a"
    },
    hud: ["level", "banked", "carried", "timer", "lives"],
    big_toasts: true,
    tutorial_prompts: [
      "Move: WASD / Arrows â€¢ Space: Dash",
      "Collect coins quickly for STREAK BONUSES!",
      "Carrying more coins = BIGGER RISK but more points!",
      "Return to SAFE ZONE to bank safely",
      "Bank 10 coins â†’ Level Up! Faster clears = better rewards!",
      "Watch for red warnings - enemies nearby!",
      "Enemies predict your moves - outsmart them!",
      "Level times are saved - beat your records!"
    ]
  },
  audio: {
    master_gain: 0.7,
    bleep_up: { type: "square", dur_ms: 60, pitch_start_hz: 660, pitch_end_hz: 880 },
    chime: { type: "sine", dur_ms: 240, pitch_start_hz: 523, pitch_end_hz: 659 },
    hit: { type: "noise", dur_ms: 140 },
    dash: { type: "triangle", dur_ms: 120, pitch_start_hz: 330, pitch_end_hz: 420 }
  },
  accessibility: {
    colorblind_safe: true,
    reduce_motion_toggle: true,
    one_hand_toggle: true
  },
  tuning_for_playability: {
    first_level_should_be_beat_in_seconds_max: 90,
    enemy_spawn_delay_first_level_ms: 1500,
    powerup_guaranteed_first_30s: true
  }
};

/*** UPGRADE SYSTEM ***/
const UPGRADES = {
  speed: {
    name: "Speed Boost",
    description: "Increase movement speed",
    maxLevel: 5,
    baseCost: 50,
    costMultiplier: 1.5,
    effect: (level) => 1 + (level * 0.12)
  },
  dash_power: {
    name: "Dash Power",
    description: "Faster dash speed",
    maxLevel: 5,
    baseCost: 60,
    costMultiplier: 1.6,
    effect: (level) => 1 + (level * 0.15)
  },
  dash_cooldown: {
    name: "Dash Cooldown",
    description: "Reduce dash cooldown",
    maxLevel: 5,
    baseCost: 70,
    costMultiplier: 1.7,
    effect: (level) => 1 - (level * 0.12)
  },
  magnet_radius: {
    name: "Magnet Range",
    description: "Larger coin pickup range",
    maxLevel: 5,
    baseCost: 40,
    costMultiplier: 1.4,
    effect: (level) => 1 + (level * 0.20)
  },
  extra_lives: {
    name: "Extra Lives",
    description: "Start with more lives",
    maxLevel: 3,
    baseCost: 100,
    costMultiplier: 2.0,
    effect: (level) => level
  },
  carry_capacity: {
    name: "Carry Speed",
    description: "Move faster while carrying coins",
    maxLevel: 5,
    baseCost: 50,
    costMultiplier: 1.5,
    effect: (level) => 0.87 + (level * 0.025)
  }
};

/*** Storage helpers ***/
function save(k, v) {
  try {
    const key = 'CR_' + k;
    const value = JSON.stringify(v);
    localStorage.setItem(key, value);
    console.log('LocalStorage SAVE:', key, v);
  } catch (e) {
    console.error('LocalStorage save error:', e);
  }
}
function load(k, d) {
  try {
    const key = 'CR_' + k;
    const v = localStorage.getItem(key);
    const result = v ? JSON.parse(v) : d;
    console.log('LocalStorage LOAD:', key, result);
    return result;
  } catch (e) {
    console.error('LocalStorage load error:', e);
    return d;
  }
}

/*** ACHIEVEMENTS ***/
const ACHIEVEMENTS = {
  first_blood: { name: 'ðŸ©¸ First Blood', desc: 'Reach Level 2', check: (stats) => stats.maxLevel >= 2, reward: 'skin_red' },
  speed_demon: { name: 'âš¡ Speed Demon', desc: 'Reach Level 5 in under 3 minutes', check: (stats) => stats.level5Time && stats.level5Time < 180, reward: 'skin_cyan' },
  survivor: { name: 'â¤ï¸ Survivor', desc: 'Complete a level without losing a life', check: (stats) => stats.noHitLevel, reward: 'skin_green' },
  coin_collector: { name: 'ðŸ’° Coin Collector', desc: 'Bank 100 coins in one run', check: (stats) => stats.maxBanked >= 100, reward: 'skin_gold' },
  combo_master: { name: 'ðŸ”¥ Combo Master', desc: 'Reach x2.0 combo multiplier', check: (stats) => stats.maxCombo >= 2.0, reward: 'skin_purple' },
  untouchable: { name: 'ðŸ‘» Untouchable', desc: 'Reach Level 3 with all lives', check: (stats) => stats.level3FullLives, reward: 'skin_white' },
  dash_master: { name: 'ðŸ’¨ Dash Master', desc: 'Use dash 50 times', check: (stats) => stats.totalDashes >= 50, reward: 'skin_blue' },
  hoarder: { name: 'ðŸŽ’ Hoarder', desc: 'Carry 10 coins at once', check: (stats) => stats.maxCarried >= 10, reward: 'skin_pink' },
  champion: { name: 'ðŸ† Champion', desc: 'Reach Level 10', check: (stats) => stats.maxLevel >= 10, reward: 'skin_rainbow' },
  shopaholic: { name: 'ðŸ›’ Shopaholic', desc: 'Max out any upgrade', check: (stats) => stats.maxedUpgrade, reward: 'skin_silver' }
};

const SKINS = {
  default: { name: 'Classic', type: 'solid', color: '#000000', cost: 0, unlocked: true, desc: 'The original' },
  skin_red: { name: 'Crimson', type: 'pulse', color: '#ff0000', cost: 0, unlocked: false, achievement: 'first_blood', desc: 'Reach Level 2' },
  skin_cyan: { name: 'Cyber', type: 'circuit', color: '#00ffff', cost: 0, unlocked: false, achievement: 'speed_demon', desc: 'Reach Level 5 in under 3 min' },
  skin_green: { name: 'Survivor', type: 'shield', color: '#00ff00', cost: 0, unlocked: false, achievement: 'survivor', desc: 'Complete level without damage' },
  skin_gold: { name: 'Golden', type: 'sparkle', color: '#ffd700', cost: 0, unlocked: false, achievement: 'coin_collector', desc: 'Bank 100 coins in one run' },
  skin_purple: { name: 'Royal', type: 'gradient', color: '#a020f0', color2: '#ff00ff', cost: 0, unlocked: false, achievement: 'combo_master', desc: 'Reach x2.0 combo' },
  skin_white: { name: 'Ghost', type: 'fade', color: '#ffffff', cost: 0, unlocked: false, achievement: 'untouchable', desc: 'Reach Level 3 with all lives' },
  skin_blue: { name: 'Electric', type: 'lightning', color: '#0080ff', cost: 0, unlocked: false, achievement: 'dash_master', desc: 'Use dash 50 times' },
  skin_pink: { name: 'Bubblegum', type: 'dots', color: '#ff69b4', cost: 0, unlocked: false, achievement: 'hoarder', desc: 'Carry 10 coins at once' },
  skin_rainbow: { name: 'Rainbow', type: 'rainbow', color: 'rainbow', cost: 0, unlocked: false, achievement: 'champion', desc: 'Reach Level 10' },
  skin_silver: { name: 'Platinum', type: 'metallic', color: '#c0c0c0', cost: 0, unlocked: false, achievement: 'shopaholic', desc: 'Max out any upgrade' },
  // Purchasable skins
  skin_checker: { name: 'Checkered', type: 'checker', color: '#000000', color2: '#ffffff', cost: 100, unlocked: false, desc: 'Classic racing pattern' },
  skin_fire: { name: 'Inferno', type: 'fire', color: '#ff4500', color2: '#ffd700', cost: 500, unlocked: false, desc: 'Burning hot flames' },
  skin_ice: { name: 'Frozen', type: 'ice', color: '#00ffff', color2: '#ffffff', cost: 1000, unlocked: false, desc: 'Crystalline ice' },
  skin_void: { name: 'Void', type: 'void', color: '#1a0033', color2: '#6600ff', cost: 5000, unlocked: false, desc: 'Consume the darkness' },
  skin_galaxy: { name: 'Galaxy', type: 'galaxy', color: '#000033', cost: 10000, unlocked: false, desc: 'The cosmos itself' }
};

/*** Settings & Progression ***/
const Settings = {
  volume: load('vol', SPEC.audio.master_gain),
  reduceMotion: load('reduceMotion', false),
  oneHand: load('oneHand', false),
  tutorialDone: load('tutorialDone', false),
  bestTimes: (() => {
    // ROBUST LOAD: Ensure bestTimes is properly loaded
    const loaded = load('bestTimes', {});
    console.log('ðŸ”µ INIT: Loading bestTimes from storage:', loaded);
    console.log('ðŸ”µ INIT: Raw localStorage:', localStorage.getItem('CR_bestTimes'));
    return loaded;
  })(),
  totalCoins: load('totalCoins', 0),
  currentSkin: load('currentSkin', 'default'),
  unlockedSkins: load('unlockedSkins', ['default']),
  achievements: load('achievements', {}),
  stats: load('stats', {
    maxLevel: 1,
    maxBanked: 0,
    maxCarried: 0,
    maxCombo: 1.0,
    totalDashes: 0,
    level5Time: null,
    level3FullLives: false,
    noHitLevel: false,
    maxedUpgrade: false
  }),
  upgrades: load('upgrades', {
    speed: 0,
    dash_power: 0,
    dash_cooldown: 0,
    magnet_radius: 0,
    extra_lives: 0,
    carry_capacity: 0
  }),
  save() {
    try {
      save('vol', this.volume);
      save('reduceMotion', this.reduceMotion);
      save('oneHand', this.oneHand);
      // DOUBLE SAVE for bestTimes to ensure it persists
      save('bestTimes', this.bestTimes);
      localStorage.setItem('CR_bestTimes', JSON.stringify(this.bestTimes));
      save('tutorialDone', this.tutorialDone);
      save('totalCoins', this.totalCoins);
      save('upgrades', this.upgrades);
      save('currentSkin', this.currentSkin);
      save('unlockedSkins', this.unlockedSkins);
      save('achievements', this.achievements);
      save('stats', this.stats);
      console.log('âœ… Saved all data including bestTimes:', this.bestTimes);
      console.log('âœ… Verified CR_bestTimes in localStorage:', localStorage.getItem('CR_bestTimes'));
    } catch (e) {
      console.error('âŒ Save failed:', e);
    }
  },
  reset() {
    if (!confirm('Reset ALL progress including upgrades, coins, achievements, and skins? This cannot be undone!')) return;
    localStorage.removeItem('CR_vol');
    localStorage.removeItem('CR_reduceMotion');
    localStorage.removeItem('CR_oneHand');
    localStorage.removeItem('CR_bestTimes');
    localStorage.removeItem('CR_tutorialDone');
    localStorage.removeItem('CR_totalCoins');
    localStorage.removeItem('CR_upgrades');
    localStorage.removeItem('CR_currentSkin');
    localStorage.removeItem('CR_unlockedSkins');
    localStorage.removeItem('CR_achievements');
    localStorage.removeItem('CR_stats');
    this.volume = SPEC.audio.master_gain;
    this.reduceMotion = false;
    this.oneHand = false;
    this.bestTimes = {};
    this.tutorialDone = false;
    this.totalCoins = 0;
    this.currentSkin = 'default';
    this.unlockedSkins = ['default'];
    this.achievements = {};
    this.stats = {
      maxLevel: 1,
      maxBanked: 0,
      maxCarried: 0,
      maxCombo: 1.0,
      totalDashes: 0,
      level5Time: null,
      level3FullLives: false,
      noHitLevel: false,
      maxedUpgrade: false
    };
    this.upgrades = {
      speed: 0,
      dash_power: 0,
      dash_cooldown: 0,
      magnet_radius: 0,
      extra_lives: 0,
      carry_capacity: 0
    };
    this.save();
    renderUpgradeShop();
    renderBestTimes();
    renderSkinsShop();
    renderAchievements();
    toast('All progress reset!');
  }
};

/*** DOM ***/
let ctx = canvas.getContext('2d');

/*** Canvas scaling handled by CSS - no JS scaling needed ***/
// Canvas will automatically scale to fit the container with CSS max-width/max-height

/*** RNG ***/
let rngSeed = (Math.random() * 1e9) | 0;
function srand(s) { rngSeed = s >>> 0; }
function rand() {
  let x = rngSeed | 0;
  x ^= x << 13;
  x ^= x >>> 17;
  x ^= x << 5;
  rngSeed = x >>> 0;
  return rngSeed / 4294967296;
}
function rrange(a, b) { return a + (b - a) * rand(); }

/*** Audio ***/
const SFX_VOL = { bleep_up: 0.10, chime: 0.16, hit: 0.18, dash: 0.16 };
const Audio = {
  ctx: null, gain: null, master: SPEC.audio.master_gain,
  init() {
    if (this.ctx) return;
    this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    this.gain = this.ctx.createGain();
    this.gain.gain.value = this.master * load('vol', SPEC.audio.master_gain);
    this.gain.connect(this.ctx.destination);
  },
  setVolume(v) { if (!this.ctx) return; this.gain.gain.value = v; },
  now() { return this.ctx ? this.ctx.currentTime : 0; },
  play(name) {
    const def = SPEC.audio[name];
    if (!def) return;
    this.init();
    const base = SFX_VOL[name] ?? 0.14;
    if (def.type === 'noise') {
      const dur = def.dur_ms / 1000;
      const buf = this.ctx.createBuffer(1, Math.ceil(this.ctx.sampleRate * dur), this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * 0.6;
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      const g = this.ctx.createGain();
      g.gain.value = base;
      src.connect(g);
      g.connect(this.gain);
      src.start();
    } else {
      const osc = this.ctx.createOscillator();
      osc.type = def.type;
      const g = this.ctx.createGain();
      g.gain.value = base;
      const t = this.now();
      const dur = def.dur_ms / 1000;
      if (def.pitch_start_hz && def.pitch_end_hz) {
        osc.frequency.setValueAtTime(def.pitch_start_hz, t);
        osc.frequency.linearRampToValueAtTime(def.pitch_end_hz, t + dur);
      } else {
        osc.frequency.setValueAtTime(440, t);
      }
      osc.connect(g);
      g.connect(this.gain);
      osc.start(t);
      osc.stop(t + dur);
    }
  }
};

/*** Music bus with LFO tremolo + filter, plus 3 layers: lead, bass, hats ***/
const Music = {
  timer: null, bpm: 100, step: 0, targetVol: 0.5,
  init() {
    Audio.init();
    if (this.bus) return;
    const ctx = Audio.ctx;
    this.bus = ctx.createGain();
    this.bus.gain.value = 0.0;
    // tremolo
    this.trem = ctx.createGain();
    this.trem.gain.value = 0.25;
    this.lfo = ctx.createOscillator();
    this.lfo.frequency.value = 3.2;
    const offset = ctx.createConstantSource();
    offset.offset.value = 0.85;
    const sum = ctx.createGain();
    this.lfo.connect(this.trem);
    this.trem.connect(sum.gain);
    offset.connect(sum.gain);
    // filter chain
    this.filter = ctx.createBiquadFilter();
    this.filter.type = 'lowpass';
    this.filter.frequency.value = 2200;
    const lfoF = ctx.createOscillator();
    lfoF.frequency.value = 0.12;
    const lfoFG = ctx.createGain();
    lfoFG.gain.value = 600;
    lfoF.connect(lfoFG);
    lfoFG.connect(this.filter.frequency);
    // connect graph
    sum.connect(this.bus);
    this.bus.connect(this.filter);
    this.filter.connect(Audio.gain);
    // layer gains
    this.lead = ctx.createGain();
    this.lead.gain.value = 0.22;
    this.bass = ctx.createGain();
    this.bass.gain.value = 0.26;
    this.hats = ctx.createGain();
    this.hats.gain.value = 0.08;
    this.lead.connect(sum);
    this.bass.connect(sum);
    this.hats.connect(sum);
    // start modulators
    this.lfo.start();
    offset.start();
    lfoF.start();
  },
  hz(midi) { return 440 * Math.pow(2, (midi - 69) / 12); },
  start(level) {
    this.stop(true);
    this.init();
    const idx = (level - 1) % SONGS.length;
    const song = SONGS[idx];
    this.song = song;
    this.bpm = song.bpm || (100 + (level - 1) * 8);
    const interval = 60000 / this.bpm / 4;
    this.step = 0;
    const t = Audio.now();
    this.bus.gain.cancelScheduledValues(t);
    this.bus.gain.setValueAtTime(Math.max(0.0, this.bus.gain.value), t);
    this.bus.gain.linearRampToValueAtTime(this.targetVol, t + 0.6);
    this.timer = setInterval(() => this.tick(), interval);
  },
  stop(immediate = false) {
    if (!this.bus) return;
    const t = Audio.now();
    this.bus.gain.cancelScheduledValues(t);
    this.bus.gain.linearRampToValueAtTime(0.0, t + (immediate ? 0.1 : 0.4));
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  },
  note(node, midi, lenBeats = 1) {
    const ctx = Audio.ctx;
    const o = ctx.createOscillator();
    o.type = this.song.wave || 'square';
    o.frequency.value = this.hz(midi);
    const g = ctx.createGain();
    g.gain.value = (node === this.bass ? 0.35 : (node === this.hats ? 0.12 : 0.25)) * (this.song.vol || 0.22);
    const now = Audio.now();
    const dur = lenBeats * (60 / this.bpm);
    o.connect(g);
    g.connect(node);
    o.start(now);
    o.stop(now + dur * 0.98);
  },
  hat() {
    const ctx = Audio.ctx;
    const dur = 0.03;
    const buf = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * dur), ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / data.length, 2);
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 6000;
    src.connect(hp);
    hp.connect(this.hats);
    src.start();
  },
  tick() {
    if (!this.song) return;
    const pat = this.song.pattern;
    const step = this.step++ % pat.length;
    const n = pat[step];
    if (n.rest) {
      this.hat();
      return;
    }
    // lead
    this.note(this.lead, n.midi, n.len || 1);
    // bass: octave down on quarter notes
    if (step % 2 === 0) this.note(this.bass, (n.midi - 12), 2);
    // hats each step
    this.hat();
  }
};

const SONGS = [
  { name: 'Steel Grey', wave: 'sine', bpm: 104, vol: 0.9, pattern: [{ midi: 60, len: 2 }, { midi: 62 }, { midi: 65 }, { midi: 69, len: 2 }, { midi: 60, len: 2 }, { midi: 62 }, { midi: 65 }, { midi: 67 }] },
  { name: 'Emerald Surge', wave: 'triangle', bpm: 112, vol: 0.95, pattern: [{ midi: 57 }, { midi: 60 }, { midi: 64 }, { midi: 67 }, { midi: 57 }, { midi: 60 }, { midi: 64 }, { midi: 69 }] },
  { name: 'Azure Wave', wave: 'square', bpm: 120, vol: 1.0, pattern: [{ midi: 62 }, { midi: 65 }, { midi: 69 }, { midi: 74, len: 2 }, { midi: 62 }, { midi: 65 }, { midi: 69 }, { midi: 74 }] },
  { name: 'Violet Storm', wave: 'sawtooth', bpm: 128, vol: 1.0, pattern: [{ midi: 55 }, { midi: 59 }, { midi: 62 }, { midi: 67 }, { midi: 59 }, { midi: 62 }, { midi: 67 }, { midi: 71 }] },
  { name: 'Golden Blaze', wave: 'square', bpm: 136, vol: 1.0, pattern: [{ midi: 52 }, { midi: 55 }, { midi: 59 }, { midi: 64 }, { midi: 55 }, { midi: 59 }, { midi: 64 }, { midi: 67 }] },
  { name: 'Crimson Fire', wave: 'triangle', bpm: 144, vol: 1.0, pattern: [{ midi: 64 }, { midi: 67 }, { midi: 71 }, { midi: 76, len: 2 }, { midi: 64 }, { midi: 67 }, { midi: 71 }, { midi: 76 }] },
  { name: 'Cyber Teal', wave: 'sawtooth', bpm: 152, vol: 1.0, pattern: [{ midi: 65 }, { midi: 69 }, { midi: 72 }, { midi: 77 }, { midi: 69 }, { midi: 72 }, { midi: 77 }, { midi: 81 }] },
  { name: 'Neon Fusion', wave: 'square', bpm: 160, vol: 1.0, pattern: [{ midi: 48, len: 2 }, { midi: 55 }, { midi: 60 }, { midi: 64 }, { midi: 48, len: 2 }, { midi: 55 }, { midi: 60 }, { midi: 67 }] },
  { name: 'Toxic Lime', wave: 'sine', bpm: 168, vol: 1.0, pattern: [{ midi: 69 }, { midi: 72 }, { midi: 76 }, { midi: 81, len: 2 }, { midi: 69 }, { midi: 72 }, { midi: 76 }, { midi: 81 }] },
  { name: 'Inferno Chaos', wave: 'triangle', bpm: 176, vol: 1.0, pattern: [{ midi: 50 }, { midi: 53 }, { midi: 57 }, { midi: 62 }, { midi: 53 }, { midi: 57 }, { midi: 62 }, { midi: 65 }] }
];

vol.value = Settings.volume;
volv.textContent = Math.round(Settings.volume * 100) + '%';
reduceMotionEl.checked = Settings.reduceMotion;
oneHandEl.checked = Settings.oneHand;

/*** UI ***/
const UI = {
  state: 'title',
  pausedStart: 0,
  pausedAccum: 0,
  show(state, opts = {}) {
    if (this.state === 'playing' && state !== 'playing') {
      this.pausedStart = performance.now();
      Music.stop();
    }
    if (this.state !== 'playing' && state === 'playing' && this.pausedStart) {
      this.pausedAccum += performance.now() - this.pausedStart;
      this.pausedStart = 0;
      Music.start(State.level);
    }
    this.state = state;
    overlay.hidden = (state === 'playing');

    if (state === 'title') {
      panelTitle.textContent = SPEC.game_title;
      panelSub.textContent = 'Collect & bank coins to level up. Beat Level 10 to win!';
      btnPrimary.textContent = 'Play';
      upgradeShop.hidden = true;
      settingsEl.hidden = true;
      document.getElementById('how').hidden = false;
      renderBestTimes();
    } else if (state === 'paused') {
      panelTitle.textContent = 'Paused';
      panelSub.textContent = 'Take a break. Resume when ready.';
      btnPrimary.textContent = 'Resume';
      upgradeShop.hidden = true;
      settingsEl.hidden = false;
      document.getElementById('how').hidden = true;
      renderBestTimes();
    } else if (state === 'gameover') {
      panelTitle.textContent = 'Game Over';
      const coins = State.banked + (State.carried * 0); // Carried coins are lost
      panelSub.textContent = (opts?.reason || 'You ran out of lives.') + ` | Level ${State.level} | ${coins} Coins Banked`;
      btnPrimary.textContent = 'Play Again';
      upgradeShop.hidden = true;
      settingsEl.hidden = false;
      document.getElementById('how').hidden = true;
      renderBestTimes();
    } else if (state === 'playing') {
      if (this.pausedStart) {
        this.pausedAccum += performance.now() - this.pausedStart;
        this.pausedStart = 0;
      }
    }

    if (state !== 'playing' && this.pausedStart === 0) {
      this.pausedStart = performance.now();
    }
  }
};
UI.show('title');

/*** Formatters ***/
function fmtTime(s) {
  s = Math.max(0, s | 0);
  const m = (s / 60) | 0, ss = (s % 60) | 0;
  return String(m).padStart(2, '0') + ':' + String(ss).padStart(2, '0');
}

function renderBestTimes() {
  // Read from current Settings (don't overwrite!)
  const map = Settings.bestTimes || {};
  console.log('Rendering best times:', map);
  
  let html = '';
  const levels = Object.keys(map).map(n => +n).sort((a, b) => a - b);
  if (levels.length === 0) {
    html = '<div style="opacity:.75">None yet. Reach Level 2 to record a time.</div>';
  } else {
    for (const lv of levels) {
      html += `Level ${lv}: ${fmtTime(map[lv])}<br/>`;
    }
  }
  bestTimes.innerHTML = html;
}

function renderUpgradeShop() {
  totalCoinsEl.textContent = Settings.totalCoins;
  upgradeGrid.innerHTML = '';

  for (const [key, upgrade] of Object.entries(UPGRADES)) {
    const currentLevel = Settings.upgrades[key] || 0;
    const cost = Math.floor(upgrade.baseCost * Math.pow(upgrade.costMultiplier, currentLevel));
    const isMaxed = currentLevel >= upgrade.maxLevel;
    const canAfford = Settings.totalCoins >= cost;

    const card = document.createElement('div');
    card.className = 'upgrade-card';
    card.innerHTML = `
      <h4>${upgrade.name}</h4>
      <p>${upgrade.description}</p>
      <p class="upgrade-level">Level: ${currentLevel}/${upgrade.maxLevel}</p>
      ${!isMaxed ? `<p class="upgrade-cost">Cost: ${cost} coins</p>` : '<p style="font-weight:700;color:#000;">MAX LEVEL</p>'}
    `;

    if (!isMaxed) {
      const buyBtn = document.createElement('button');
      buyBtn.className = canAfford ? 'btn' : 'btn btn-disabled';
      buyBtn.textContent = 'Buy';
      buyBtn.style.marginTop = '8px';
      buyBtn.style.width = '100%';
      buyBtn.disabled = !canAfford;
      buyBtn.onclick = () => buyUpgrade(key);
      card.appendChild(buyBtn);
    }

    upgradeGrid.appendChild(card);
  }
}

function buyUpgrade(key) {
  const upgrade = UPGRADES[key];
  const currentLevel = Settings.upgrades[key] || 0;
  const cost = Math.floor(upgrade.baseCost * Math.pow(upgrade.costMultiplier, currentLevel));

  if (currentLevel >= upgrade.maxLevel) {
    toast('Already at max level!');
    return;
  }

  if (Settings.totalCoins < cost) {
    toast('Not enough coins!');
    return;
  }

  Settings.totalCoins -= cost;
  Settings.upgrades[key] = currentLevel + 1;
  
  // Check if maxed
  if (currentLevel + 1 >= upgrade.maxLevel) {
    Settings.stats.maxedUpgrade = true;
    checkAchievements();
  }
  
  Settings.save();
  renderUpgradeShop();
  Audio.play('chime');
  toast(`${upgrade.name} upgraded to level ${currentLevel + 1}!`);
}

function renderSkinsShop() {
  currentSkinName.textContent = SKINS[Settings.currentSkin]?.name || 'Classic';
  skinsGrid.innerHTML = '';

  for (const [key, skin] of Object.entries(SKINS)) {
    const isUnlocked = Settings.unlockedSkins.includes(key);
    const isCurrent = Settings.currentSkin === key;
    const canBuy = !isUnlocked && skin.cost > 0 && Settings.totalCoins >= skin.cost;

    const card = document.createElement('div');
    card.className = 'upgrade-card';
    card.style.borderColor = skin.color === 'rainbow' ? '#ff00ff' : (isUnlocked ? skin.color : '#666');
    
    let statusText = '';
    if (isCurrent) statusText = '<p style="font-weight:700;color:#00ff00;">âœ“ EQUIPPED</p>';
    else if (isUnlocked) statusText = '<p style="font-weight:700;color:#00aa00;">UNLOCKED</p>';
    else if (skin.achievement) {
      const achiev = ACHIEVEMENTS[skin.achievement];
      statusText = `<p style="font-size:11px;opacity:0.8;">ðŸ† ${achiev.name}</p>`;
    } else if (skin.cost > 0) {
      statusText = `<p class="upgrade-cost">Cost: ${skin.cost} coins</p>`;
    } else {
      statusText = '<p style="opacity:0.7;">LOCKED</p>';
    }

    // Skin preview
    const preview = document.createElement('div');
    preview.style.cssText = 'width:40px;height:40px;border-radius:50%;margin:0 auto 8px;border:3px solid #000;position:relative;overflow:hidden;';
    if (skin.type === 'rainbow') {
      preview.style.background = 'linear-gradient(90deg, #ff0000, #ff00ff, #0000ff, #00ffff, #00ff00, #ffff00, #ff0000)';
    } else if (skin.type === 'gradient') {
      preview.style.background = `linear-gradient(135deg, ${skin.color}, ${skin.color2})`;
    } else if (skin.type === 'checker') {
      preview.style.background = `repeating-conic-gradient(${skin.color} 0deg 90deg, ${skin.color2} 90deg 180deg) 0 0 / 10px 10px`;
    } else if (skin.type === 'fire') {
      preview.style.background = `linear-gradient(0deg, ${skin.color}, ${skin.color2})`;
    } else if (skin.type === 'ice') {
      preview.style.background = `radial-gradient(circle, ${skin.color2}, ${skin.color})`;
    } else if (skin.type === 'void') {
      preview.style.background = `radial-gradient(circle, ${skin.color2}, ${skin.color})`;
    } else if (skin.type === 'galaxy') {
      preview.style.background = `radial-gradient(circle at 30% 30%, #ff00ff 0%, #4400ff 25%, ${skin.color} 50%)`;
    } else {
      preview.style.background = skin.color;
    }
    
    card.innerHTML = `
      <h4>${skin.name}</h4>
      <p style="font-size:10px;opacity:0.8;margin:4px 0;">${skin.desc}</p>
      ${statusText}
    `;
    card.insertBefore(preview, card.firstChild);

    if (!isCurrent) {
      if (isUnlocked) {
        const equipBtn = document.createElement('button');
        equipBtn.className = 'btn';
        equipBtn.textContent = 'Equip';
        equipBtn.style.marginTop = '8px';
        equipBtn.style.width = '100%';
        equipBtn.onclick = () => {
          Settings.currentSkin = key;
          Settings.save();
          renderSkinsShop();
          Audio.play('bleep_up');
          toast(`Equipped ${skin.name}!`);
        };
        card.appendChild(equipBtn);
      } else if (canBuy) {
        const buyBtn = document.createElement('button');
        buyBtn.className = 'btn';
        buyBtn.textContent = 'Buy';
        buyBtn.style.marginTop = '8px';
        buyBtn.style.width = '100%';
        buyBtn.onclick = () => {
          Settings.totalCoins -= skin.cost;
          Settings.unlockedSkins.push(key);
          Settings.currentSkin = key;
          Settings.save();
          renderSkinsShop();
          Audio.play('chime');
          toast(`Purchased ${skin.name}!`);
        };
        card.appendChild(buyBtn);
      }
    }

    skinsGrid.appendChild(card);
  }
}

// Real Products Shop - Compact Version
let productsCache = null;
function renderRealShop() {
  const g = document.getElementById('productsGrid'), l = document.getElementById('productsLoading');
  if (!productsCache) {
    l.style.display = 'block'; g.innerHTML = '';
    fetch(`https://${window.location.hostname}.bigcartel.com/api/store`)
      .then(r => r.json())
      .then(d => { productsCache = d.products || []; displayProducts(); l.style.display = 'none'; })
      .catch(e => { g.innerHTML = '<p style="text-align:center;padding:20px;color:#f00;">Error loading products</p>'; l.style.display = 'none'; });
  } else displayProducts();
}
function displayProducts() {
  const g = document.getElementById('productsGrid'), p = (productsCache || []).filter(x => x.status === 'active');
  g.innerHTML = p.length ? '' : '<p style="text-align:center;padding:20px;">No products</p>';
  p.forEach(x => {
    const c = document.createElement('div'), o = x.options && x.options[0], m = x.options && x.options.length > 1, s = x.status === 'sold-out' || (o && o.sold_out);
    c.className = 'upgrade-card'; c.style.position = 'relative';
    c.innerHTML = `${x.images && x.images[0] ? `<img src="${x.images[0].url}" alt="${x.name}" style="width:100%;height:150px;object-fit:cover;border-radius:4px;margin-bottom:8px;">` : ''}<h4 style="margin:8px 0;">${x.name}</h4><p style="font-size:12px;opacity:.8;margin:4px 0;min-height:40px;">${x.description || ''}</p><p class="upgrade-cost" style="font-size:14px;font-weight:bold;margin:8px 0;">${x.default_price ? '$' + (x.default_price / 100).toFixed(2) : 'Price varies'}</p>`;
    if (!s) {
      const f = document.createElement('form'); f.method = 'post'; f.action = '/cart'; f.acceptCharset = 'utf8'; f.style.marginTop = '8px';
      const u = document.createElement('input'); u.type = 'hidden'; u.name = 'utf8'; u.value = 'âœ“'; f.appendChild(u);
      if (m) {
        const sel = document.createElement('select'); sel.name = 'cart[add][id]'; sel.required = true; sel.style.cssText = 'width:100%;padding:8px;margin-bottom:8px;border:2px solid #333;background:#fff;font-family:inherit';
        const ph = document.createElement('option'); ph.value = ''; ph.disabled = true; ph.selected = true; ph.textContent = 'Select option'; sel.appendChild(ph);
        x.options.forEach(opt => { if (!opt.sold_out) { const op = document.createElement('option'); op.value = opt.id; op.textContent = opt.name; sel.appendChild(op); } });
        f.appendChild(sel);
      } else if (o) {
        const oi = document.createElement('input'); oi.type = 'hidden'; oi.name = 'cart[add][id]'; oi.value = o.id; f.appendChild(oi);
      }
      const b = document.createElement('button'); b.type = 'submit'; b.className = 'btn'; b.textContent = 'Add to Cart'; b.style.cssText = 'width:100%;padding:10px;background:linear-gradient(180deg,#4CAF50,#45a049);color:#fff;border:2px solid #000;font-weight:bold;cursor:pointer;font-family:inherit';
      b.onmouseover = () => b.style.background = 'linear-gradient(180deg,#45a049,#3d8b40)';
      b.onmouseout = () => b.style.background = 'linear-gradient(180deg,#4CAF50,#45a049)';
      f.appendChild(b); c.appendChild(f);
      f.onsubmit = () => { b.textContent = 'Adding...'; b.disabled = true; setTimeout(() => { b.textContent = 'Add to Cart'; b.disabled = false; }, 2000); };
    } else {
      const sb = document.createElement('button'); sb.className = 'btn btn-disabled'; sb.textContent = 'Sold Out'; sb.disabled = true; sb.style.cssText = 'width:100%;margin-top:8px;opacity:.5'; c.appendChild(sb);
    }
    g.appendChild(c);
  });
}

function renderAchievements() {
  const unlocked = Object.keys(Settings.achievements).filter(k => Settings.achievements[k]);
  achievementCount.textContent = `${unlocked.length}/${Object.keys(ACHIEVEMENTS).length}`;
  achievementsGrid.innerHTML = '';

  for (const [key, achiev] of Object.entries(ACHIEVEMENTS)) {
    const isUnlocked = Settings.achievements[key];
    
    const card = document.createElement('div');
    card.className = 'upgrade-card';
    card.style.opacity = isUnlocked ? '1' : '0.6';
    card.style.borderColor = isUnlocked ? '#ffd700' : '#666';
    
    card.innerHTML = `
      <h4>${achiev.name}</h4>
      <p style="font-size:12px;margin:8px 0;">${achiev.desc}</p>
      ${isUnlocked ? '<p style="font-weight:700;color:#ffd700;">âœ“ COMPLETED</p>' : '<p style="opacity:0.7;">ðŸ”’ LOCKED</p>'}
      <p style="font-size:11px;margin-top:8px;">Reward: ${SKINS[achiev.reward]?.name || 'Skin'}</p>
    `;

    achievementsGrid.appendChild(card);
  }
}

function checkAchievements() {
  let newUnlocks = [];
  
  for (const [key, achiev] of Object.entries(ACHIEVEMENTS)) {
    if (!Settings.achievements[key] && achiev.check(Settings.stats)) {
      Settings.achievements[key] = true;
      newUnlocks.push(achiev);
      
      // Unlock the skin reward
      if (achiev.reward && !Settings.unlockedSkins.includes(achiev.reward)) {
        Settings.unlockedSkins.push(achiev.reward);
      }
    }
  }
  
  if (newUnlocks.length > 0) {
    Settings.save();
    for (const achiev of newUnlocks) {
      toast(`ðŸ† ACHIEVEMENT: ${achiev.name}! Unlocked ${SKINS[achiev.reward]?.name} skin!`, 4000);
      Audio.play('chime');
    }
  }
}

/*** FX ***/
const particles = [], pops = [];
function spawnCircleBurst(x, y, color, n = 14, spd = 130, life = 0.55, size = 2) {
  const rm = Settings.reduceMotion;
  const count = rm ? Math.max(6, (n / 3) | 0) : n;
  for (let i = 0; i < count; i++)
    particles.push({
      x, y,
      vx: Math.cos(i / count * 2 * Math.PI + rrange(-.25, .25)) * rrange(spd * .5, spd),
      vy: Math.sin(i / count * 2 * Math.PI + rrange(-.25, .25)) * rrange(spd * .5, spd),
      life, age: 0, color, size
    });
}

function popText(txt, x, y, color = '#000000') {
  pops.push({
    txt, x, y, age: 0,
    dur: SPEC.banking.text_pop_ms / 1000,
    scale0: SPEC.banking.text_pop_scale[0],
    scale1: SPEC.banking.text_pop_scale[1],
    color
  });
}

/*** Input - NO CHEAT HOTKEYS ***/
const keys = {};
addEventListener('keydown', e => {
  if (e.repeat) return;
  keys[e.code] = true;
  if (['Space', 'Enter', 'KeyP', 'KeyR', 'Digit0', 'Numpad0'].includes(e.code)) e.preventDefault();
  if (!Audio.ctx) try { Audio.init(); } catch { }

  // P = Pause
  if (e.code === 'KeyP') {
    if (UI.state === 'playing') { UI.show('paused'); }
    else if (UI.state === 'paused') { UI.show('playing'); }
  }

  // R = Restart
  if (e.code === 'KeyR') {
    startRun();
  }

  // 0 = Reset Progress
  if (e.code === 'Digit0' || e.code === 'Numpad0') {
    Settings.reset();
  }

  // Enter/Space to start from title/gameover
  if (UI.state === 'title' && (e.code === 'Enter' || e.code === 'Space')) startRun();
  if (UI.state === 'gameover' && (e.code === 'Enter' || e.code === 'Space')) startRun();
});
addEventListener('keyup', e => { keys[e.code] = false; });

/*** Buttons ***/
btnPrimary.onclick = () => {
  if (UI.state === 'title' || UI.state === 'gameover') startRun();
  else if (UI.state === 'paused') UI.show('playing');
};

btnUpgrades.onclick = () => {
  upgradeShop.hidden = !upgradeShop.hidden;
  skinsShop.hidden = true;
  realShop.hidden = true;
  achievementsPanel.hidden = true;
  settingsEl.hidden = true;
  document.getElementById('how').hidden = true;
  if (!upgradeShop.hidden) renderUpgradeShop();
};

btnSkins.onclick = () => {
  skinsShop.hidden = !skinsShop.hidden;
  upgradeShop.hidden = true;
  realShop.hidden = true;
  achievementsPanel.hidden = true;
  settingsEl.hidden = true;
  document.getElementById('how').hidden = true;
  if (!skinsShop.hidden) renderSkinsShop();
};

btnShop.onclick = () => {
  realShop.hidden = !realShop.hidden;
  upgradeShop.hidden = true;
  skinsShop.hidden = true;
  achievementsPanel.hidden = true;
  settingsEl.hidden = true;
  document.getElementById('how').hidden = true;
  if (!realShop.hidden) renderRealShop();
};

btnAchievements.onclick = () => {
  achievementsPanel.hidden = !achievementsPanel.hidden;
  upgradeShop.hidden = true;
  skinsShop.hidden = true;
  realShop.hidden = true;
  settingsEl.hidden = true;
  document.getElementById('how').hidden = true;
  if (!achievementsPanel.hidden) renderAchievements();
};

btnSettings.onclick = () => {
  settingsEl.hidden = !settingsEl.hidden;
  upgradeShop.hidden = true;
  skinsShop.hidden = true;
  realShop.hidden = true;
  achievementsPanel.hidden = true;
  document.getElementById('how').hidden = true;
  if (!settingsEl.hidden) renderBestTimes();
};

vol.oninput = () => {
  const v = +vol.value;
  Settings.volume = v;
  Settings.save();
  volv.textContent = Math.round(v * 100) + '%';
  Audio.init();
  Audio.setVolume(v);
};

reduceMotionEl.oninput = () => {
  Settings.reduceMotion = reduceMotionEl.checked;
  Settings.save();
};

oneHandEl.oninput = () => {
  Settings.oneHand = oneHandEl.checked;
  Settings.save();
};

resetProg.onclick = () => {
  Settings.reset();
};

document.getElementById('debugStorage').onclick = () => {
  console.log('=== STORAGE DEBUG ===');
  console.log('Settings.bestTimes object:', Settings.bestTimes);
  console.log('localStorage CR_bestTimes:', localStorage.getItem('CR_bestTimes'));
  console.log('All CR_ keys:', Object.keys(localStorage).filter(k => k.startsWith('CR_')));
  
  // Test save/load
  const testKey = 'testTime_' + Date.now();
  Settings.bestTimes[testKey] = 123.45;
  Settings.save();
  
  // Reload and check
  const reloaded = load('bestTimes', {});
  console.log('After test save, reloaded:', reloaded);
  console.log('Test key present?', testKey in reloaded);
  
  alert('Check console for storage debug info');
};

/*** Toast ***/
let toastTimer = null;
function toast(t, ms = 1400) {
  toastEl.textContent = t;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.hidden = true, ms);
}

/*** Entities & State ***/
const BASE = SPEC.world.base_area;
const PAD0 = SPEC.world.walls_margin_px;
const ARENA_SHRINK = SPEC.levels.arena_padding_shrink_px_per_level;
const FORGIVE = SPEC.collision.forgiveness_px;
const MAX_LEVELS = SPEC.levels.max_levels;

function arenaBounds() {
  const pad = State.arenaPad;
  return { x: pad, y: pad, w: W - pad * 2, h: H - pad * 2 };
}

function baseRect() {
  const a = arenaBounds();
  return { x: a.x + (a.w - BASE.w) / 2, y: a.y + 16, w: BASE.w, h: BASE.h };
}

function circleRectOverlap(cx, cy, r, rx, ry, rw, rh) {
  const nx = Math.max(rx, Math.min(cx, rx + rw));
  const ny = Math.max(ry, Math.min(cy, ry + rh));
  return Math.hypot(cx - nx, cy - ny) <= r;
}

function notInBase(x, y, r = 0) {
  const b = baseRect();
  return !(x >= b.x - r && x <= b.x + b.w + r && y >= b.y - r && y <= b.y + b.h + r);
}

function playerInBase() {
  const p = State.player;
  if (!p) return false;
  const b = baseRect();
  return circleRectOverlap(p.x, p.y, p.r, b.x, b.y, b.w, b.h);
}

const State = {
  level: 1,
  lives: SPEC.player.lives,
  carried: 0,
  banked: 0,
  score: 0,
  comboMul: 1.0,
  comboTimer: 0,
  arenaPad: PAD0,
  enemies: [],
  coins: [],
  powerups: [],
  player: null,
  timers: {
    enemyEnableAt: 0,
    guaranteeDropAt: 0,
    bankProgress: 0,
    dashCD: 0,
    dashTimer: 0,
    invuln: 0
  },
  flags: {
    shield: false,
    magnet: false,
    speed: false
  },
  magnetTimer: 0,
  shieldTimer: 0,
  speedTimer: 0,
  ghostShake: 0,
  powerupFlash: 0,
  wasHitThisLevel: false,
  currentLevelStartTime: null,
  levelPausedAccum: 0,
  coinStreak: 0,
  lastCoinTime: null,
  tutorial: !Settings.tutorialDone,
  tutorialTimer: 20
};

class Player {
  constructor() {
    this.x = W / 2;
    this.y = H / 2 + 60;
    this.vx = 0;
    this.vy = 0;
    this.r = SPEC.player.radius_px;
    this.color = SPEC.player.color;
    this.lastMove = { x: 1, y: 0 };
    this.trail = [];
  }
}

function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

function getUpgradedValue(key) {
  const upgrade = UPGRADES[key];
  const level = Settings.upgrades[key] || 0;
  return upgrade.effect(level);
}

function spawnCoins() {
  State.coins.length = 0;
  const { x, y, w, h } = arenaBounds();
  const pad = SPEC.coins.spawn_padding_px;
  const b = baseRect();
  
  for (let i = 0; i < SPEC.coins.per_level; i++) {
    let cx, cy, tries = 0;
    do {
      cx = rrange(x + pad, x + w - pad);
      cy = rrange(y + pad, y + h - pad);
      tries++;
      // Ensure coin is NOT in base with extra padding
      const inBase = (cx >= b.x - 30 && cx <= b.x + b.w + 30 && cy >= b.y - 30 && cy <= b.y + b.h + 30);
      if (!inBase) break;
    } while (tries < 100);
    State.coins.push({ x: cx, y: cy, r: 6, collected: false, vx: 0, vy: 0 });
  }
}

function spawnEnemies() {
  State.enemies.length = 0;
  const li = Math.max(0, Math.min(State.level - 1, SPEC.enemies[0].count_by_level.length - 1));
  const { x, y, w, h } = arenaBounds();

  function place(radius) {
    let ex, ey, tries = 0;
    do {
      ex = rrange(x + radius + 8, x + w - radius - 8);
      ey = rrange(y + radius + 8, y + h - radius - 8);
      tries++;
    } while (!notInBase(ex, ey, 24) || Math.hypot(ex - (State.player ? State.player.x : W / 2), ey - (State.player ? State.player.y : H / 2)) < 120);
    return { x: ex, y: ey };
  }

  let np = SPEC.enemies[0].count_by_level[li];
  let no = SPEC.enemies[1].count_by_level[li];
  const extra = Math.max(0, State.level - SPEC.enemies[0].count_by_level.length);
  np += extra;
  if (State.level >= 7) no += 1;

  for (let i = 0; i < np; i++) {
    const sp = place(SPEC.enemies[0].radius_px);
    State.enemies.push({
      type: 'patroller',
      x: sp.x, y: sp.y,
      r: SPEC.enemies[0].radius_px,
      speed: SPEC.enemies[0].speed_px_s_by_level[li],
      color: SPEC.enemies[0].color,
      dir: rrange(0, Math.PI * 2),
      active: false
    });
  }

  for (let i = 0; i < no; i++) {
    const sp = place(SPEC.enemies[1].radius_px);
    State.enemies.push({
      type: 'orbiter',
      x: sp.x, y: sp.y,
      r: SPEC.enemies[1].radius_px,
      speed: SPEC.enemies[1].speed_px_s_by_level[li],
      color: SPEC.enemies[1].color,
      angle: rrange(0, Math.PI * 2),
      target: { x: rrange(x + w * .35, x + w * .65), y: rrange(y + h * .35, y + h * .65) },
      active: false
    });
  }

  const delay = (State.level === 1) ? SPEC.tuning_for_playability.enemy_spawn_delay_first_level_ms : 0;
  State.timers.enemyEnableAt = performance.now() + delay;
}

function maybeSpawnPowerup(force = false) {
  const rPick = rand();
  let type = null;
  if (force) {
    const r = rand();
    type = (r < 1 / 3) ? 'magnet' : (r < 2 / 3) ? 'shield' : 'speed';
  } else {
    if (rPick < SPEC.powerups.magnet.p_spawn) type = 'magnet';
    else if (rPick < SPEC.powerups.magnet.p_spawn + SPEC.powerups.shield.p_spawn) type = 'shield';
    else if (rPick < SPEC.powerups.magnet.p_spawn + SPEC.powerups.shield.p_spawn + SPEC.powerups.speed.p_spawn) type = 'speed';
  }
  if (!type) return;
  const { x, y, w, h } = arenaBounds();
  let px, py, tries = 0;
  do {
    px = rrange(x + w * .35, x + w * .65) + rrange(-80, 80);
    py = rrange(y + h * .35, y + h * .65) + rrange(-80, 80);
    tries++;
  } while (!notInBase(px, py, 20) && tries < 40);
  State.powerups.push({ type, x: px, y: py, r: 11 });
}

/*** Run control ***/
let startTime = 0;
function startRun() {
  srand((Math.random() * 0xFFFFFFFF) >>> 0);
  State.level = 1;
  State.lives = SPEC.player.lives + getUpgradedValue('extra_lives');
  State.banked = 0;
  State.carried = 0;
  State.score = 0;
  State.comboMul = 1.0;
  State.comboTimer = 0;
  State.flags.shield = false;
  State.flags.magnet = false;
  State.magnetTimer = 0;
  State.shieldTimer = 0;
  State.arenaPad = PAD0;
  State.player = new Player();
  State.coins.length = 0;
  State.enemies.length = 0;
  State.powerups.length = 0;
  State.tutorial = !Settings.tutorialDone;
  State.tutorialTimer = 20;
  State.wasHitThisLevel = false;
  State.currentLevelStartTime = null; // First level uses startTime
  State.levelPausedAccum = 0;
  State.coinStreak = 0;
  State.lastCoinTime = null;
  spawnCoins();
  spawnEnemies();
  startTime = performance.now();
  UI.pausedAccum = 0;
  if (SPEC.tuning_for_playability.powerup_guaranteed_first_30s) {
    State.timers.guaranteeDropAt = performance.now() + 30000;
  } else {
    State.timers.guaranteeDropAt = 0;
  }
  State.timers.bankProgress = 0;
  State.timers.dashCD = 0;
  State.timers.dashTimer = 0;
  State.timers.invuln = 0;
  State.ghostShake = 0;
  particles.length = 0;
  pops.length = 0;
  applyTheme(State.level);
  UI.show('playing');
  Audio.init();
  Audio.setVolume(Settings.volume);
  Music.start(State.level);
  
  // Show level intro
  toast(`LEVEL 1 - ${LEVEL_THEMES[0].name}`, 2500);
}

/*** Banking & Level ***/
function doBank() {
  if (State.carried <= 0) return;

  // Award permanent coins
  Settings.totalCoins += State.carried;
  Settings.save();

  const withinCombo = (State.comboTimer > 0);
  if (withinCombo) {
    State.comboMul = Math.min(SPEC.scoring.combo_multiplier_cap, State.comboMul + SPEC.scoring.combo_multiplier_step);
  } else {
    State.comboMul = 1.0;
  }
  State.comboTimer = SPEC.scoring.combo_bank_window_ms / 1000;
  
  // Track max combo for achievements
  Settings.stats.maxCombo = Math.max(Settings.stats.maxCombo, State.comboMul);
  checkAchievements();

  const addScore = Math.round(SPEC.scoring.score_per_banked_coin * State.carried * State.comboMul);
  State.score += addScore;

  popText('+' + State.carried + ' ðŸ’°', State.player.x, State.player.y - 26, '#ffffff');
  spawnCircleBurst(State.player.x, State.player.y, currentTheme.accent, 18, 140, .55, 2);

  State.banked += State.carried;
  
  // Track max banked for achievements
  Settings.stats.maxBanked = Math.max(Settings.stats.maxBanked, State.banked);
  checkAchievements();
  Audio.play(SPEC.banking.bank_sound);
  miniHitPause();

  while (State.banked >= SPEC.banking.coins_to_level_up) {
    State.banked -= SPEC.banking.coins_to_level_up;
    levelUp();
  }
  State.carried = 0;
}

function levelUp() {
  const reachedLevel = State.level + 1;
  
  // FIXED: Calculate time for CURRENT level only (from last level up or start)
  const currentLevelTime = State.currentLevelStartTime 
    ? ((performance.now() - State.currentLevelStartTime - (UI.pausedAccum - State.levelPausedAccum)) | 0) / 1000
    : ((performance.now() - startTime - UI.pausedAccum) | 0) / 1000;
  
  const best = Settings.bestTimes[reachedLevel];
  
  // Track stats for achievements
  Settings.stats.maxLevel = Math.max(Settings.stats.maxLevel, reachedLevel);
  if (reachedLevel === 5) Settings.stats.level5Time = currentLevelTime;
  if (reachedLevel === 3) {
    const maxLives = SPEC.player.lives + getUpgradedValue('extra_lives');
    if (State.lives >= maxLives) Settings.stats.level3FullLives = true;
  }
  if (!State.wasHitThisLevel) Settings.stats.noHitLevel = true;
  
  console.log('ðŸŽ¯ Level Up:', {
    reachedLevel,
    currentLevelTime,
    currentBest: best,
    willSave: !best || currentLevelTime < best
  });
  
  // Save the time if it's first time OR a new best
  if (!best || currentLevelTime < best) {
    Settings.bestTimes[reachedLevel] = currentLevelTime;
    
    // DIRECT save to localStorage
    try {
      localStorage.setItem('CR_bestTimes', JSON.stringify(Settings.bestTimes));
      console.log('âœ… Best time saved:', currentLevelTime, 'seconds for level', reachedLevel);
    } catch (e) {
      console.error('âŒ Save failed:', e);
    }
    
    // Visual feedback
    if (!best) {
      toast(`ðŸ† Level ${reachedLevel} Complete! Time: ${fmtTime(currentLevelTime)}`, 3000);
    } else {
      const improvement = best - currentLevelTime;
      toast(`âš¡ NEW RECORD! ${fmtTime(currentLevelTime)} (-${fmtTime(improvement)} faster!)`, 3000);
    }
    
    renderBestTimes();
  }

  if (SPEC.ui.big_toasts) {
    toast(`LEVEL ${reachedLevel} - ${LEVEL_THEMES[(reachedLevel - 1) % LEVEL_THEMES.length].name}`, 2000);
    // Bonus coins - more for faster clears!
    const bonusCoins = currentLevelTime < 30 ? 20 : currentLevelTime < 60 ? 15 : 10;
    Settings.totalCoins += bonusCoins;
    Settings.save();
    popText(`+${bonusCoins} BONUS!`, State.player.x, State.player.y - 40, '#ffff00');
  }
  if (!Settings.reduceMotion) State.ghostShake = 8;
  
  // Reset hit tracker for next level
  State.wasHitThisLevel = false;
  
  // Check for new achievements
  checkAchievements();

  State.level++;
  Settings.tutorialDone = true;
  Settings.save();
  State.arenaPad = PAD0 + ARENA_SHRINK * (State.level - 1);
  applyTheme(State.level);
  
  // Heal 1 life on level up (but don't exceed starting lives + upgrades)
  const maxLives = SPEC.player.lives + getUpgradedValue('extra_lives');
  if (State.lives < maxLives) {
    State.lives++;
    popText('+1 LIFE!', State.player.x, State.player.y + 20, '#00ff00');
  }
  
  // RESET timer for next level
  State.currentLevelStartTime = performance.now();
  State.levelPausedAccum = UI.pausedAccum;
  
  spawnCoins();
  spawnEnemies();
  Music.start(State.level);
}

/*** Hits ***/
function handleHit(forceLose = false) {
  // Safe in base - no damage
  if (playerInBase() && !forceLose) {
    return;
  }

  // Shield blocks hit
  if (State.flags.shield) {
    State.flags.shield = false;
    State.shieldTimer = 0;
    spawnCircleBurst(State.player.x, State.player.y, currentTheme.accent, 20, 200, .6, 3);
    popText('SHIELD BREAK!', State.player.x, State.player.y - 30, '#ffff00');
    Audio.play('hit');
    State.timers.invuln = SPEC.player.invulnerability_ms_on_hit / 1000 * 0.5; // Half invuln after shield break
    if (!Settings.reduceMotion) State.ghostShake = 6;
    return;
  }

  // ALWAYS lose a life when hit (clearer mechanic)
  State.lives--;
  State.wasHitThisLevel = true;
  
  // Drop carried coins too
  if (State.carried > 0) {
    dropCarriedCoins();
  }
  
  // Full invulnerability
  State.timers.invuln = SPEC.player.invulnerability_ms_on_hit / 1000;
  miniHitPause();
  Audio.play('hit');
  
  if (State.lives <= 0) {
    Music.stop();
    UI.show('gameover', { reason: 'Out of lives. Upgrade and try again!' });
  } else {
    // Visual feedback
    spawnCircleBurst(State.player.x, State.player.y, '#ff0000', 18, 200, .6, 3);
    popText('-1 LIFE!', State.player.x, State.player.y - 30, '#ff0000');
    if (!Settings.reduceMotion) State.ghostShake = 10;
  }
}

function dropCarriedCoins() {
  const n = State.carried;
  State.carried = 0;
  const ab = arenaBounds();
  
  for (let i = 0; i < n; i++) {
    const ang = rrange(0, Math.PI * 2);
    const dist = rrange(6, SPEC.collision.drop_scatter_px);
    let cx = State.player.x + Math.cos(ang) * dist;
    let cy = State.player.y + Math.sin(ang) * dist;
    
    // Clamp to arena bounds with padding
    cx = clamp(cx, ab.x + 10, ab.x + ab.w - 10);
    cy = clamp(cy, ab.y + 10, ab.y + ab.h - 10);
    
    State.coins.push({
      x: cx, y: cy, r: 6, collected: false,
      vx: Math.cos(ang) * rrange(10, 60),
      vy: Math.sin(ang) * rrange(10, 60)
    });
  }
  spawnCircleBurst(State.player.x, State.player.y, currentTheme.coin, 16, 180, .55, 2);
}

/*** Micro hit-pause ***/
let hitPauseTimer = 0;
function miniHitPause() {
  if (!Settings.reduceMotion) hitPauseTimer = 0.040;
}

/*** Fixed Update 60Hz ***/
const FIXED_DT = 1 / 60;
setInterval(() => {
  if (UI.state === 'playing') {
    if (hitPauseTimer > 0) {
      hitPauseTimer -= FIXED_DT;
      return;
    }
    step(FIXED_DT);
  }
}, 1000 / 60);

/*** Step ***/
function step(dt) {
  if (State.comboTimer > 0) {
    State.comboTimer -= dt;
    if (State.comboTimer <= 0) {
      State.comboMul = 1.0;
      State.comboTimer = 0;
    }
  }

  if (State.timers.invuln > 0) State.timers.invuln -= dt;
  if (State.timers.dashCD > 0) State.timers.dashCD -= dt;
  if (State.timers.dashTimer > 0) State.timers.dashTimer -= dt;
  if (State.tutorialTimer > 0) State.tutorialTimer -= dt;
  if (State.powerupFlash > 0) State.powerupFlash -= dt;

  if (State.timers.guaranteeDropAt && performance.now() >= State.timers.guaranteeDropAt) {
    maybeSpawnPowerup(true);
    State.timers.guaranteeDropAt = 0;
  }

  const p = State.player;
  const speedMul = getUpgradedValue('speed');
  const spdFx = (State.flags && State.flags.speed) ? 1.35 : 1;
  const useArrowsOnly = Settings.oneHand;

  let up = (keys['KeyW'] || keys['ArrowUp']) && (!useArrowsOnly || keys['ArrowUp']);
  let down = (keys['KeyS'] || keys['ArrowDown']) && (!useArrowsOnly || keys['ArrowDown']);
  let left = (keys['KeyA'] || keys['ArrowLeft']) && (!useArrowsOnly || keys['ArrowLeft']);
  let right = (keys['KeyD'] || keys['ArrowRight']) && (!useArrowsOnly || keys['ArrowRight']);

  if (useArrowsOnly) {
    up = keys['ArrowUp'];
    down = keys['ArrowDown'];
    left = keys['ArrowLeft'];
    right = keys['ArrowRight'];
  }

  let ix = (right ? 1 : 0) - (left ? 1 : 0), iy = (down ? 1 : 0) - (up ? 1 : 0);
  const accel = SPEC.player.accel_px_s2 * dt * speedMul * spdFx;

  if (ix || iy) {
    const L = Math.hypot(ix, iy) || 1;
    ix /= L;
    iy /= L;
    p.vx += ix * accel;
    p.vy += iy * accel;
    p.lastMove = { x: ix, y: iy };
  } else {
    p.vx *= SPEC.player.friction;
    p.vy *= SPEC.player.friction;
  }

  const carrySlow = getUpgradedValue('carry_capacity');
  const maxSpd = SPEC.player.speed_px_s * speedMul * spdFx * (State.carried > 0 ? carrySlow : 1.0);
  const vL = Math.hypot(p.vx, p.vy);
  if (vL > maxSpd) {
    p.vx = p.vx / vL * maxSpd;
    p.vy = p.vy / vL * maxSpd;
  }

  const dashKey = Settings.oneHand ? keys['Enter'] : keys['Space'];
  if (dashKey && State.timers.dashCD <= 0 && State.timers.dashTimer <= 0) {
    const ddir = (Math.hypot(p.lastMove.x, p.lastMove.y) > 0.1) ? p.lastMove : { x: 1, y: 0 };
    const dashPowerMul = getUpgradedValue('dash_power');
    const dashCDMul = getUpgradedValue('dash_cooldown');
    p.vx = ddir.x * SPEC.player.dash.speed_px_s * dashPowerMul;
    p.vy = ddir.y * SPEC.player.dash.speed_px_s * dashPowerMul;
    State.timers.dashTimer = SPEC.player.dash.duration_ms / 1000;
    State.timers.dashCD = (SPEC.player.dash.cooldown_ms / 1000) * dashCDMul;
    
    // Track total dashes for achievements
    Settings.stats.totalDashes++;
    checkAchievements();
    
    Audio.play('dash');
  }

  p.x += p.vx * dt;
  p.y += p.vy * dt;

  const a = arenaBounds();
  if (p.x < a.x + p.r) { p.x = a.x + p.r; p.vx *= -.3; }
  if (p.x > a.x + a.w - p.r) { p.x = a.x + a.w - p.r; p.vx *= -.3; }
  if (p.y < a.y + p.r) { p.y = a.y + p.r; p.vy *= -.3; }
  if (p.y > a.y + a.h - p.r) { p.y = a.y + a.h - p.r; p.vy *= -.3; }

  const magnetMul = getUpgradedValue('magnet_radius');
  const pickRadius = p.r + SPEC.coins.magnet_radius_px * magnetMul + (State.flags.magnet ? SPEC.powerups.magnet.radius_px : 0);

  for (const c of State.coins) {
    if (c.collected) continue;
    const dx = c.x - p.x, dy = c.y - p.y;
    const d = Math.hypot(dx, dy);
    if (d < pickRadius && d > 1) {
      const pull = clamp((pickRadius - d) / pickRadius, 0.08, 0.55);
      c.vx -= (dx / d) * pull * 170 * dt;
      c.vy -= (dy / d) * pull * 170 * dt;
    } else {
      c.vx *= 0.98;
      c.vy *= 0.98;
    }
    c.x += c.vx * dt;
    c.y += c.vy * dt;
    
    // Keep coins within arena bounds
    const a = arenaBounds();
    if (c.x < a.x + c.r) { c.x = a.x + c.r; c.vx *= -0.5; }
    if (c.x > a.x + a.w - c.r) { c.x = a.x + a.w - c.r; c.vx *= -0.5; }
    if (c.y < a.y + c.r) { c.y = a.y + c.r; c.vy *= -0.5; }
    if (c.y > a.y + a.h - c.r) { c.y = a.y + a.h - c.r; c.vy *= -0.5; }
    
    if (d <= p.r + FORGIVE) {
      c.collected = true;
      State.carried += SPEC.coins.value;
      
      // COIN STREAK SYSTEM - collect coins quickly for bonus multiplier!
      const now = performance.now();
      if (State.lastCoinTime && (now - State.lastCoinTime) < 800) {
        State.coinStreak = (State.coinStreak || 0) + 1;
        if (State.coinStreak >= 3) {
          const streakBonus = Math.min(State.coinStreak - 2, 5);
          popText(`${State.coinStreak}x STREAK!`, c.x, c.y - 20, '#ffff00');
          // Bonus coin every 3+ streak
          if (State.coinStreak % 3 === 0) {
            State.carried++;
            popText('+1 BONUS!', c.x, c.y + 10, '#00ff00');
          }
        }
      } else {
        State.coinStreak = 0;
      }
      State.lastCoinTime = now;
      
      // Track max carried for achievements
      Settings.stats.maxCarried = Math.max(Settings.stats.maxCarried, State.carried);
      checkAchievements();
      
      Audio.play(SPEC.coins.pickup_sound);
      
      // Bigger burst for streak coins
      const burstSize = State.coinStreak > 0 ? 14 + State.coinStreak * 2 : 12;
      spawnCircleBurst(c.x, c.y, currentTheme.coin, burstSize, 140, .45, 2);
    }
  }

  for (let i = State.powerups.length - 1; i >= 0; i--) {
    const u = State.powerups[i];
    const d = Math.hypot(u.x - p.x, u.y - p.y);
    if (d <= p.r + u.r + FORGIVE) {
      if (u.type === 'magnet') {
        State.flags.magnet = true;
        State.magnetTimer = SPEC.powerups.magnet.duration_s;
      } else if (u.type === 'shield') {
        State.flags.shield = true;
        State.shieldTimer = SPEC.powerups.shield.duration_s;
      } else if (u.type === 'dash_refill') {
        State.timers.dashCD = 0;
      } else if (u.type === 'speed') {
        State.flags.speed = true;
        State.speedTimer = SPEC.powerups.speed.duration_s;
      }
      State.powerups.splice(i, 1);
      // BIG visual effect when picking up powerup
      spawnCircleBurst(p.x, p.y, currentTheme.accent, 24, 220, .7, 3);
      spawnCircleBurst(p.x, p.y, '#ffffff', 16, 180, .6, 2);
      popText('POWER UP!', p.x, p.y - 30, '#ffffff');
      State.powerupFlash = 0.5; // Flash effect on player
      Audio.play('bleep_up');
    }
  }

  if (State.flags.magnet) {
    State.magnetTimer -= dt;
    if (State.magnetTimer <= 0) State.flags.magnet = false;
  }
  if (State.flags.shield) {
    State.shieldTimer -= dt;
    if (State.shieldTimer <= 0) State.flags.shield = false;
  }
  if (State.flags.speed) {
    State.speedTimer -= dt;
    if (State.speedTimer <= 0) {
      State.speedTimer = 0;
      State.flags.speed = false;
    }
  }

  const b = baseRect();
  if (circleRectOverlap(p.x, p.y, p.r, b.x, b.y, b.w, b.h) && State.carried > 0) {
    State.timers.bankProgress += dt;
    if (State.timers.bankProgress >= 0.120) {
      doBank();
      State.timers.bankProgress = 0;
    }
  } else {
    State.timers.bankProgress = 0;
  }

  const active = (performance.now() >= State.timers.enemyEnableAt);
  for (const e of State.enemies) {
    e.active = active || State.level > 1;
    if (!e.active) continue;

    if (e.type === 'patroller') {
      const dx = State.player.x - e.x, dy = State.player.y - e.y;
      const d = Math.hypot(dx, dy);
      let dirX, dirY;
      if (d < SPEC.enemies[0].chase_range_px) {
        dirX = dx / d;
        dirY = dy / d;
      } else {
        dirX = Math.cos(e.dir);
        dirY = Math.sin(e.dir);
        if (rand() < 0.02) e.dir += rrange(-.6, .6);
      }
      const sp = e.speed * dt;
      e.x += dirX * sp;
      e.y += dirY * sp;
    } else if (e.type === 'orbiter') {
      const dx = e.target.x - e.x, dy = e.target.y - e.y;
      const d = Math.hypot(dx, dy) || 1;
      const sp = e.speed * dt;
      e.angle += 1.6 * dt;
      e.x += (dx / d) * sp + Math.cos(e.angle) * 0.9;
      e.y += (dy / d) * sp + Math.sin(e.angle) * 0.9;
      if (d < 10 || rand() < 0.004) {
        const ab = arenaBounds();
        e.target = { x: rrange(ab.x + 40, ab.x + ab.w - 40), y: rrange(ab.y + 40, ab.y + ab.h - 40) };
      }
    }

    // keep enemies out of SAFE ZONE
    if (circleRectOverlap(e.x, e.y, e.r, b.x, b.y, b.w, b.h)) {
      if (e.y < b.y + b.h / 2) e.y = b.y - e.r - 2;
      else e.y = b.y + b.h + e.r + 2;
      e.dir += Math.PI * 0.75;
    }

    const ab = arenaBounds();
    if (e.x < ab.x + e.r) {
      e.x = ab.x + e.r;
      if (e.type === 'patroller') e.dir = Math.PI - e.dir;
    }
    if (e.x > ab.x + ab.w - e.r) {
      e.x = ab.x + ab.w - e.r;
      if (e.type === 'patroller') e.dir = Math.PI - e.dir;
    }
    if (e.y < ab.y + e.r) {
      e.y = ab.y + e.r;
      if (e.type === 'patroller') e.dir = -e.dir;
    }
    if (e.y > ab.y + ab.h - e.r) {
      e.y = ab.y + ab.h - e.r;
      if (e.type === 'patroller') e.dir = -e.dir;
    }

    if (State.timers.invuln <= 0 && !playerInBase()) {
      const d2 = Math.hypot(e.x - p.x, e.y - p.y);
      if (d2 <= e.r + p.r - FORGIVE) {
        const ang = Math.atan2(p.y - e.y, p.x - e.x);
        p.x += Math.cos(ang) * SPEC.collision.hit_knockback_px;
        p.y += Math.sin(ang) * SPEC.collision.hit_knockback_px;
        handleHit(false);
      }
    }
  }

  if (rand() < 0.006) maybeSpawnPowerup(false);

  p.trail.push({ x: p.x, y: p.y });
  const trailLen = 8 + (State.level - 1) * 3;
  if (p.trail.length > trailLen) p.trail.shift();

  for (let i = particles.length - 1; i >= 0; i--) {
    const q = particles[i];
    q.age += dt;
    if (q.age > q.life) {
      particles.splice(i, 1);
      continue;
    }
    q.x += q.vx * dt;
    q.y += q.vy * dt;
    q.vx *= 0.98;
    q.vy *= 0.98;
  }

  for (let i = pops.length - 1; i >= 0; i--) {
    const p2 = pops[i];
    p2.age += dt;
    if (p2.age > p2.dur) pops.splice(i, 1);
  }

  hudLevel.textContent = State.level;
  hudBanked.textContent = State.banked;
  hudCarried.textContent = State.carried;
  hudLives.textContent = State.lives;
  
  // Show combo multiplier when active
  if (State.comboMul > 1.0 && State.comboTimer > 0) {
    comboPill.style.display = 'flex';
    hudCombo.textContent = 'x' + State.comboMul.toFixed(1);
    comboPill.style.background = `linear-gradient(180deg, rgba(255,215,0,0.8), rgba(255,165,0,0.8))`;
  } else {
    comboPill.style.display = 'none';
  }
  
  // Show CURRENT LEVEL TIME (for best time tracking)
  const levelElapsed = State.currentLevelStartTime 
    ? ((performance.now() - State.currentLevelStartTime - (UI.pausedAccum - State.levelPausedAccum)) | 0) / 1000
    : ((performance.now() - startTime - UI.pausedAccum) | 0) / 1000;
  hudTime.textContent = fmtTime(levelElapsed);

  if (State.level > MAX_LEVELS) {
    Music.stop();
    UI.show('gameover', { reason: 'YOU WIN! You cleared all 10 levels!' });
  }
}

/*** HUD: Cooldown Bars (Top-Left) & Hearts (Top-Right) - Retro Style ***/
function drawCooldownBars() {
  ctx.save();
  ctx.font = 'bold 13px Arial, sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  
  const pad = 20, w = 200, h = 16, gap = 8;
  const x0 = pad, y0 = pad + 20; // More space from top
  const bars = [];
  
  // BOOST (always visible): recharge fills, active strip drains
  const cdMax = SPEC.player.dash.cooldown_ms / 1000 * getUpgradedValue('dash_cooldown');
  const dur = SPEC.player.dash.duration_ms / 1000;
  const cd = State.timers.dashCD || 0;
  const active = State.timers.dashTimer || 0;
  const fRecharge = Math.max(0, Math.min(1, 1 - cd / Math.max(0.0001, cdMax)));
  const fActive = Math.max(0, Math.min(1, active / Math.max(0.0001, dur)));
  bars.push({ name: 'BOOST', icon: '>', col: '#333333', f: fRecharge, fActive: fActive, kind: 'boost' });

  // SPEED â€” only visible while active
  if (State.flags.speed && State.speedTimer > 0) {
    const f = Math.max(0, Math.min(1, State.speedTimer / Math.max(0.0001, SPEC.powerups.speed.duration_s)));
    bars.push({ name: 'SPEED', icon: 'S', col: '#1a1a1a', f, kind: 'fx' });
  }

  // SHIELD â€” only visible while active
  if (State.flags.shield && State.shieldTimer > 0) {
    const f = Math.max(0, Math.min(1, State.shieldTimer / Math.max(0.0001, SPEC.powerups.shield.duration_s)));
    bars.push({ name: 'SHIELD', icon: 'O', col: '#404040', f, kind: 'fx' });
  }

  // MAGNET â€” only visible while active
  if (State.flags.magnet && State.magnetTimer > 0) {
    const f = Math.max(0, Math.min(1, State.magnetTimer / Math.max(0.0001, SPEC.powerups.magnet.duration_s)));
    bars.push({ name: 'MAGNET', icon: 'M', col: '#2a2a2a', f, kind: 'fx' });
  }

  bars.forEach((b, i) => {
    const x = x0, y = y0 + i * (h + gap + 18); // More space between bars
    
    // Label ABOVE the bar (white with black outline for visibility)
    ctx.font = 'bold 13px Arial, sans-serif';
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#000000';
    ctx.strokeText(b.icon + ' ' + b.name, x, y - 16);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(b.icon + ' ' + b.name, x, y - 16);
    
    // Retro embossed panel
    ctx.fillStyle = '#e0e0e0';
    ctx.fillRect(x - 4, y - 4, w + 8, h + 8);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.strokeRect(x - 4, y - 4, w + 8, h + 8);
    ctx.strokeStyle = '#333333';
    ctx.strokeRect(x - 3, y - 3, w + 6, h + 6);
    
    // Inner well
    ctx.fillStyle = '#cccccc';
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, w, h);
    
    // Fill bar
    ctx.fillStyle = b.col;
    ctx.fillRect(x + 2, y + 2, (w - 4) * (b.f || 0), h - 4);
    
    // Active strip for BOOST (top of bar)
    if (b.kind === 'boost' && (b.fActive || 0) > 0) {
      ctx.fillStyle = '#666666';
      ctx.fillRect(x + 2, y, (w - 4) * b.fActive, 3);
    }
  });
  ctx.restore();
}

function drawHeartsHUD() {
  const pad = 20, size = 14, gap = 8;
  const n = Math.max(0, State.lives | 0);
  const xRight = W - pad;
  const y = 26;
  // Calculate panel width with proper padding
  const panelW = n * (size + gap) + 16;
  const panelH = size + 16;
  
  ctx.save();
  // Retro embossed backing
  ctx.fillStyle = '#e0e0e0';
  ctx.fillRect(xRight - panelW, y - 8, panelW, panelH);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2;
  ctx.strokeRect(xRight - panelW, y - 8, panelW, panelH);
  ctx.strokeStyle = '#333333';
  ctx.strokeRect(xRight - panelW + 1, y - 7, panelW - 2, panelH - 2);
  
  // Draw hearts (simple retro style) - properly centered in panel
  for (let i = 0; i < n; i++) {
    const x = xRight - 12 - i * (size + gap);
    drawHeart(x, y, size, '#1a1a1a');
  }
  ctx.restore();
}

function drawHeart(x, y, size, col) {
  ctx.save();
  ctx.fillStyle = col;
  ctx.beginPath();
  ctx.moveTo(x, y + size * .8);
  ctx.bezierCurveTo(x - size * .9, y + size * .3, x - size * .75, y - size * .6, x, y - size * .2);
  ctx.bezierCurveTo(x + size * .75, y - size * .6, x + size * .9, y + size * .3, x, y + size * .8);
  ctx.fill();
  // Retro border
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();
}

/*** Level-specific background patterns ***/
function drawLevelPattern() {
  const t = performance.now() / 1000;
  ctx.save();
  ctx.globalAlpha = 0.08;
  ctx.strokeStyle = currentTheme.accent;
  ctx.fillStyle = currentTheme.accent;
  ctx.lineWidth = 1;
  
  const pattern = currentTheme.pattern;
  
  if (pattern === 'grid') {
    // Simple grid
    for (let x = 0; x < W; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (let y = 0; y < H; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }
  } else if (pattern === 'waves') {
    // Flowing waves
    for (let y = 0; y < H; y += 50) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      for (let x = 0; x < W; x += 10) {
        ctx.lineTo(x, y + Math.sin((x + t * 50) * 0.02) * 10);
      }
      ctx.stroke();
    }
  } else if (pattern === 'dots') {
    // Dot grid
    for (let x = 20; x < W; x += 50) {
      for (let y = 20; y < H; y += 50) {
        ctx.beginPath();
        ctx.arc(x, y, 2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  } else if (pattern === 'diagonal') {
    // Diagonal lines
    for (let i = -H; i < W + H; i += 40) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + H, H);
      ctx.stroke();
    }
  } else if (pattern === 'rings') {
    // Concentric rings
    for (let r = 50; r < Math.max(W, H); r += 80) {
      ctx.beginPath();
      ctx.arc(W / 2, H / 2, r + Math.sin(t + r * 0.01) * 10, 0, Math.PI * 2);
      ctx.stroke();
    }
  } else if (pattern === 'flames') {
    // Flame-like vertical lines
    for (let x = 0; x < W; x += 30) {
      ctx.beginPath();
      ctx.moveTo(x, H);
      for (let y = H; y > 0; y -= 10) {
        ctx.lineTo(x + Math.sin((y + t * 100) * 0.03) * 15, y);
      }
      ctx.stroke();
    }
  } else if (pattern === 'circuit') {
    // Circuit board style
    for (let x = 0; x < W; x += 100) {
      for (let y = 0; y < H; y += 100) {
        ctx.beginPath();
        ctx.rect(x, y, 80, 5);
        ctx.rect(x, y, 5, 80);
        ctx.stroke();
      }
    }
  } else if (pattern === 'pulse') {
    // Pulsing circles
    const pulse = Math.sin(t * 2) * 20;
    for (let x = 100; x < W; x += 200) {
      for (let y = 100; y < H; y += 200) {
        ctx.beginPath();
        ctx.arc(x, y, 40 + pulse, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
  } else if (pattern === 'hex') {
    // Hexagon grid
    const hexSize = 30;
    for (let x = 0; x < W; x += hexSize * 1.7) {
      for (let y = 0; y < H; y += hexSize * 1.5) {
        const offsetX = (y / (hexSize * 1.5)) % 2 ? hexSize * 0.85 : 0;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
          const angle = (Math.PI / 3) * i;
          const hx = x + offsetX + Math.cos(angle) * hexSize;
          const hy = y + Math.sin(angle) * hexSize;
          if (i === 0) ctx.moveTo(hx, hy);
          else ctx.lineTo(hx, hy);
        }
        ctx.closePath();
        ctx.stroke();
      }
    }
  } else if (pattern === 'chaos') {
    // Chaotic overlay
    for (let i = 0; i < 50; i++) {
      const x = (Math.sin(t * 0.5 + i) * 0.5 + 0.5) * W;
      const y = (Math.cos(t * 0.7 + i * 0.3) * 0.5 + 0.5) * H;
      ctx.beginPath();
      ctx.arc(x, y, 3, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  
  ctx.restore();
}

/*** Render ***/
function render() {
  let sx = 0, sy = 0;
  if (State.ghostShake > 0 && !Settings.reduceMotion) {
    sx = (rand() * 2 - 1) * SPEC.world.camera_shake_px;
    sy = (rand() * 2 - 1) * SPEC.world.camera_shake_px;
    State.ghostShake *= .9;
    if (State.ghostShake < 0.5) State.ghostShake = 0;
  }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, W, H);
  ctx.translate(sx, sy);

  // BACKGROUND - Theme gradient
  const g = ctx.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, currentTheme.bg1);
  g.addColorStop(1, currentTheme.bg2);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  
  // Draw unique background pattern for each level
  drawLevelPattern();

  const ab = arenaBounds();
  // Arena border
  ctx.strokeStyle = '#000000';
  ctx.lineWidth = 3;
  ctx.strokeRect(ab.x, ab.y, ab.w, ab.h);

  // SAFE ZONE (top middle)
  const b = baseRect();
  ctx.fillStyle = currentTheme.base;
  ctx.fillRect(b.x, b.y, b.w, b.h);

  // Safe zone border
  ctx.strokeStyle = '#000000';
  ctx.lineWidth = 2;
  ctx.strokeRect(b.x, b.y, b.w, b.h);

  // Text with outline for visibility on all backgrounds
  ctx.font = '700 12px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#000000';
  ctx.strokeText('SAFE ZONE â€¢ BANK', b.x + b.w / 2, b.y - 6);
  ctx.fillStyle = '#ffffff';
  ctx.fillText('SAFE ZONE â€¢ BANK', b.x + b.w / 2, b.y - 6);

   // Coins - with glow effect and streak helper
   let nearestCoin = null;
   let nearestDist = Infinity;
   
   for (const c of State.coins) {
     if (c.collected) continue;
     
     // Find nearest coin for streak helper
     if (State.player) {
       const dist = Math.hypot(c.x - State.player.x, c.y - State.player.y);
       if (dist < nearestDist) {
         nearestDist = dist;
         nearestCoin = c;
       }
     }
     
     // Subtle pulsing glow
     const t = performance.now() / 1000;
     const glowPulse = Math.sin(t * 2 + c.x * 0.1) * 0.3 + 0.7;
     ctx.save();
     ctx.globalAlpha = glowPulse * 0.4;
     ctx.fillStyle = '#ffff00';
     ctx.beginPath();
     ctx.arc(c.x, c.y, c.r + 4, 0, Math.PI * 2);
     ctx.fill();
     ctx.restore();
     
     // Coin body
     ctx.fillStyle = currentTheme.coin;
     ctx.beginPath();
     ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
     ctx.fill();
     
     // Inner highlight
     ctx.fillStyle = '#ffffff';
     ctx.beginPath();
     ctx.arc(c.x - 1, c.y - 1, c.r / 2, 0, Math.PI * 2);
     ctx.fill();
     
     // Border
     ctx.strokeStyle = '#000000';
     ctx.lineWidth = 1;
     ctx.beginPath();
     ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
     ctx.stroke();
   }
   
   // STREAK HELPER - show subtle line to nearest coin if you have an active streak
   if (State.coinStreak > 0 && nearestCoin && State.player && nearestDist < 200) {
     ctx.save();
     ctx.strokeStyle = `rgba(255, 255, 0, ${0.2 + State.coinStreak * 0.05})`;
     ctx.lineWidth = 2;
     ctx.setLineDash([5, 5]);
     ctx.beginPath();
     ctx.moveTo(State.player.x, State.player.y);
     ctx.lineTo(nearestCoin.x, nearestCoin.y);
     ctx.stroke();
     ctx.setLineDash([]);
     ctx.restore();
   }

  // Powerups
  for (const pwr of State.powerups) {
    drawPowerup(pwr);
  }

   // Enemies
   for (const e of State.enemies) {
     // Inactive enemies are semi-transparent
     const alpha = e.active ? 1.0 : 0.4;
     ctx.save();
     ctx.globalAlpha = alpha;
     
     // DANGER WARNING - show range indicator when enemy is chasing
     if (e.active && State.player) {
       const dist = Math.hypot(e.x - State.player.x, e.y - State.player.y);
       if (e.type === 'patroller' && dist < SPEC.enemies[0].chase_range_px) {
         const dangerLevel = 1 - (dist / SPEC.enemies[0].chase_range_px);
         ctx.strokeStyle = `rgba(255, 0, 0, ${dangerLevel * 0.3})`;
         ctx.lineWidth = 2;
         ctx.beginPath();
         ctx.arc(e.x, e.y, e.r + 8, 0, Math.PI * 2);
         ctx.stroke();
         
         // Extra urgent warning when very close
         if (dist < 60) {
           const flash = Math.sin(performance.now() / 80);
           if (flash > 0) {
             ctx.strokeStyle = '#ff0000';
             ctx.lineWidth = 3;
             ctx.beginPath();
             ctx.arc(e.x, e.y, e.r + 12, 0, Math.PI * 2);
             ctx.stroke();
           }
         }
       }
     }
     
     ctx.fillStyle = e.color;
     if (e.type === 'patroller') {
       ctx.save();
       ctx.translate(e.x, e.y);
       ctx.rotate((performance.now() / 1200) % (Math.PI * 2) * 0.15);
       ctx.fillRect(-e.r, -e.r, e.r * 2, e.r * 2);
       // Border
       ctx.strokeStyle = '#000000';
       ctx.lineWidth = 2;
       ctx.strokeRect(-e.r, -e.r, e.r * 2, e.r * 2);
       ctx.restore();
     } else {
       ctx.beginPath();
       ctx.moveTo(e.x, e.y - e.r);
       ctx.lineTo(e.x - e.r * 0.866, e.y + e.r / 2);
       ctx.lineTo(e.x + e.r * 0.866, e.y + e.r / 2);
       ctx.closePath();
       ctx.fill();
       // Border
       ctx.strokeStyle = '#000000';
       ctx.lineWidth = 2;
       ctx.stroke();
     }
     
     // Warning indicator for inactive enemies about to activate
     if (!e.active && State.timers.enemyEnableAt > 0) {
       const timeLeft = (State.timers.enemyEnableAt - performance.now()) / 1000;
       if (timeLeft < 1.0 && timeLeft > 0) {
         const flash = Math.sin(performance.now() / 100);
         if (flash > 0) {
           ctx.strokeStyle = '#ff0000';
           ctx.lineWidth = 3;
           ctx.beginPath();
           ctx.arc(e.x, e.y, e.r + 6, 0, Math.PI * 2);
           ctx.stroke();
         }
       }
     }
     ctx.restore();
   }

  // Player + trail
  const p = State.player;
  if (p) {
    const inv = State.timers.invuln > 0 && (Math.floor(performance.now() / 80) % 2 === 0);

    // Trail
    for (let i = 0; i < p.trail.length; i++) {
      const tr = p.trail[i];
      const a = i / p.trail.length;
      ctx.globalAlpha = 0.15 + a * 0.35;
      ctx.fillStyle = currentTheme.accent;
      ctx.beginPath();
      ctx.arc(tr.x, tr.y, 3 + a * 4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Powerup flash ring
    if (State.powerupFlash > 0) {
      const flashAlpha = State.powerupFlash / 0.5;
      ctx.save();
      ctx.globalAlpha = flashAlpha * 0.7;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r + 8 + (1 - flashAlpha) * 12, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Player body - use selected skin with complex patterns
    const currentSkin = SKINS[Settings.currentSkin] || SKINS.default;
    const t = performance.now() / 1000;
    
    if (State.powerupFlash > 0) {
      const flashAlpha = State.powerupFlash / 0.5;
      ctx.save();
      ctx.globalAlpha = 0.3 + flashAlpha * 0.7;
    }
    
    // Draw based on skin type
    if (inv) {
      // Invulnerability override
      ctx.fillStyle = 'rgba(0,0,0,.35)';
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.save();
      // Create circular clipping path
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.clip();
      
      if (currentSkin.type === 'rainbow') {
        const hue = (t * 60) % 360;
        ctx.fillStyle = `hsl(${hue}, 100%, 50%)`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      } else if (currentSkin.type === 'gradient') {
        const grd = ctx.createLinearGradient(p.x - p.r, p.y - p.r, p.x + p.r, p.y + p.r);
        grd.addColorStop(0, currentSkin.color);
        grd.addColorStop(1, currentSkin.color2);
        ctx.fillStyle = grd;
        ctx.fillRect(p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);
      } else if (currentSkin.type === 'checker') {
        const size = 4;
        for (let dx = -p.r; dx < p.r; dx += size) {
          for (let dy = -p.r; dy < p.r; dy += size) {
            const evenX = Math.floor(dx / size) % 2;
            const evenY = Math.floor(dy / size) % 2;
            ctx.fillStyle = (evenX === evenY) ? currentSkin.color : currentSkin.color2;
            ctx.fillRect(p.x + dx, p.y + dy, size, size);
          }
        }
      } else if (currentSkin.type === 'dots') {
        ctx.fillStyle = currentSkin.color;
        ctx.fillRect(p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);
        ctx.fillStyle = '#ffffff';
        for (let i = 0; i < 8; i++) {
          const angle = (i / 8) * Math.PI * 2 + t;
          const dx = Math.cos(angle) * p.r * 0.5;
          const dy = Math.sin(angle) * p.r * 0.5;
          ctx.beginPath();
          ctx.arc(p.x + dx, p.y + dy, 2, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (currentSkin.type === 'pulse') {
        const pulse = Math.sin(t * 4) * 0.3 + 0.7;
        ctx.fillStyle = currentSkin.color;
        ctx.globalAlpha = pulse;
        ctx.fillRect(p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);
        ctx.globalAlpha = 1;
      } else if (currentSkin.type === 'circuit') {
        ctx.fillStyle = currentSkin.color;
        ctx.fillRect(p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 1;
        for (let i = 0; i < 3; i++) {
          ctx.strokeRect(p.x - p.r + i * 4, p.y - p.r + i * 4, 6, 6);
        }
      } else if (currentSkin.type === 'shield') {
        ctx.fillStyle = currentSkin.color;
        ctx.fillRect(p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 0.6, 0, Math.PI * 2);
        ctx.stroke();
      } else if (currentSkin.type === 'sparkle') {
        ctx.fillStyle = currentSkin.color;
        ctx.fillRect(p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);
        ctx.fillStyle = '#ffffff';
        for (let i = 0; i < 4; i++) {
          const angle = (i / 4) * Math.PI * 2 + t * 3;
          const dist = p.r * 0.5 + Math.sin(t * 4 + i) * 2;
          const dx = Math.cos(angle) * dist;
          const dy = Math.sin(angle) * dist;
          ctx.fillRect(p.x + dx - 1, p.y + dy - 1, 2, 2);
        }
      } else if (currentSkin.type === 'fade') {
        const alpha = Math.sin(t * 2) * 0.3 + 0.7;
        ctx.fillStyle = currentSkin.color;
        ctx.globalAlpha = alpha;
        ctx.fillRect(p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);
        ctx.globalAlpha = 1;
      } else if (currentSkin.type === 'lightning') {
        ctx.fillStyle = currentSkin.color;
        ctx.fillRect(p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);
        if (Math.random() > 0.7) {
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(p.x - p.r, p.y);
          ctx.lineTo(p.x + p.r, p.y);
          ctx.stroke();
        }
      } else if (currentSkin.type === 'metallic') {
        const grd = ctx.createRadialGradient(p.x - p.r * 0.3, p.y - p.r * 0.3, 0, p.x, p.y, p.r);
        grd.addColorStop(0, '#ffffff');
        grd.addColorStop(0.5, currentSkin.color);
        grd.addColorStop(1, '#666666');
        ctx.fillStyle = grd;
        ctx.fillRect(p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);
      } else if (currentSkin.type === 'fire') {
        const grd = ctx.createLinearGradient(p.x, p.y + p.r, p.x, p.y - p.r);
        grd.addColorStop(0, currentSkin.color);
        grd.addColorStop(1, currentSkin.color2);
        ctx.fillStyle = grd;
        ctx.fillRect(p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);
        // Flickering effect
        for (let i = 0; i < 5; i++) {
          if (Math.random() > 0.5) {
            const y = p.y - p.r + Math.random() * p.r;
            ctx.fillStyle = currentSkin.color2;
            ctx.fillRect(p.x - p.r, y, p.r * 2, 2);
          }
        }
      } else if (currentSkin.type === 'ice') {
        const grd = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
        grd.addColorStop(0, currentSkin.color2);
        grd.addColorStop(1, currentSkin.color);
        ctx.fillStyle = grd;
        ctx.fillRect(p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);
        // Ice crystals
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1;
        for (let i = 0; i < 6; i++) {
          const angle = (i / 6) * Math.PI * 2;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + Math.cos(angle) * p.r * 0.7, p.y + Math.sin(angle) * p.r * 0.7);
          ctx.stroke();
        }
      } else if (currentSkin.type === 'void') {
        const grd = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
        grd.addColorStop(0, currentSkin.color2);
        grd.addColorStop(1, currentSkin.color);
        ctx.fillStyle = grd;
        ctx.fillRect(p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);
        // Void particles
        for (let i = 0; i < 8; i++) {
          const angle = (t + i * 0.5) * 2;
          const dist = (Math.sin(t * 2 + i) * 0.5 + 0.5) * p.r;
          const px = p.x + Math.cos(angle) * dist;
          const py = p.y + Math.sin(angle) * dist;
          ctx.fillStyle = currentSkin.color2;
          ctx.fillRect(px - 1, py - 1, 2, 2);
        }
      } else if (currentSkin.type === 'galaxy') {
        const grd = ctx.createRadialGradient(p.x - p.r * 0.3, p.y - p.r * 0.3, 0, p.x, p.y, p.r);
        grd.addColorStop(0, '#ff00ff');
        grd.addColorStop(0.3, '#4400ff');
        grd.addColorStop(0.6, '#220088');
        grd.addColorStop(1, currentSkin.color);
        ctx.fillStyle = grd;
        ctx.fillRect(p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);
        // Stars
        ctx.fillStyle = '#ffffff';
        for (let i = 0; i < 12; i++) {
          const angle = (i / 12) * Math.PI * 2 + t * 0.1;
          const dist = p.r * 0.7;
          const px = p.x + Math.cos(angle) * dist;
          const py = p.y + Math.sin(angle) * dist;
          const size = Math.random() > 0.7 ? 2 : 1;
          ctx.fillRect(px, py, size, size);
        }
      } else {
        // Solid color default
        ctx.fillStyle = currentSkin.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      
      ctx.restore();
    }

    // Player border (outside clip)
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.stroke();
    
    if (State.powerupFlash > 0) {
      ctx.restore();
    }

     // RISK INDICATOR - carrying coins makes you glow (more coins = more danger!)
     if (State.carried > 0) {
       const riskLevel = Math.min(1, State.carried / 15); // 0 to 1
       const t = performance.now() / 1000;
       
       // Color shifts from gold to red as you carry more
       const glowHue = 45 - (riskLevel * 45); // 45 (gold) to 0 (red)
       ctx.strokeStyle = `hsl(${glowHue}, 100%, 50%)`;
       ctx.lineWidth = 3 + riskLevel * 2;
       
       // Pulsing ring - faster pulse = more danger
       const pulseSpeed = 2 + riskLevel * 4;
       const pulseSize = 4 + Math.sin(t * pulseSpeed) * (2 + riskLevel * 3);
       
       ctx.beginPath();
       ctx.arc(p.x, p.y, p.r + pulseSize, 0, Math.PI * 2);
       ctx.stroke();
       
       // Second outer ring for high risk
       if (riskLevel > 0.6) {
         ctx.globalAlpha = 0.4;
         ctx.lineWidth = 2;
         ctx.beginPath();
         ctx.arc(p.x, p.y, p.r + pulseSize + 6, 0, Math.PI * 2);
         ctx.stroke();
         ctx.globalAlpha = 1;
       }
       
       // Coin count on player - larger and more visible when carrying many
       if (State.carried > 2) {
         const fontSize = 9 + Math.min(State.carried / 2, 4);
         ctx.font = `bold ${fontSize}px Arial`;
         ctx.textAlign = 'center';
         ctx.textBaseline = 'middle';
         ctx.lineWidth = 3;
         ctx.strokeStyle = '#000000';
         ctx.strokeText(State.carried, p.x, p.y);
         ctx.fillStyle = '#ffffff';
         ctx.fillText(State.carried, p.x, p.y);
       }
     }

    // Shield visual
    if (State.flags.shield) {
      const t = performance.now() / 1000;
      ctx.strokeStyle = currentTheme.accent;
      ctx.lineWidth = 3;
      ctx.globalAlpha = 0.6 + 0.4 * Math.sin(t * 4);
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r + 8, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    // Banking progress
    if (State.timers.bankProgress > 0) {
      const frac = clamp(State.timers.bankProgress / 0.120, 0, 1);
      ctx.strokeStyle = currentTheme.accent;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r + 10, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * frac);
      ctx.stroke();
    }
  }

  // Particles
  for (const q of particles) {
    ctx.globalAlpha = clamp(1 - q.age / q.life, 0, 1);
    ctx.fillStyle = q.color;
    ctx.beginPath();
    ctx.arc(q.x, q.y, q.size, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // HUD overlays (drawn on top)
  drawCooldownBars();
  drawHeartsHUD();

  // Pops with outline for visibility
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (const pop of pops) {
    const tt = clamp(pop.age / pop.dur, 0, 1);
    const s = pop.scale0 + (pop.scale1 - pop.scale0) * tt;
    ctx.save();
    ctx.translate(pop.x, pop.y - tt * 22);
    ctx.scale(s, s);
    ctx.font = 'bold 16px Arial, sans-serif';
    // Black outline
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#000000';
    ctx.strokeText(pop.txt, 0, 0);
    // Colored fill
    ctx.fillStyle = pop.color;
    ctx.fillText(pop.txt, 0, 0);
    ctx.restore();
  }

  // Tutorial
  if (State.tutorial && State.tutorialTimer > 0) {
    const secs = 20 - State.tutorialTimer;
    const idx = Math.min(SPEC.ui.tutorial_prompts.length - 1, (secs / 4) | 0);
    ctx.save();
    ctx.globalAlpha = .95;
    ctx.fillStyle = 'rgba(240,240,240,.95)';
    ctx.fillRect(ab.x + 10, ab.y + 10, 320, 76);
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 3;
    ctx.strokeRect(ab.x + 10, ab.y + 10, 320, 76);
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#000000';
    ctx.font = 'bold 14px Arial, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(SPEC.ui.tutorial_prompts[idx], ab.x + 20, ab.y + 32);
    if (idx + 1 < SPEC.ui.tutorial_prompts.length) {
      ctx.fillStyle = '#333333';
      ctx.font = '600 12px Arial, sans-serif';
      ctx.fillText(SPEC.ui.tutorial_prompts[idx + 1], ab.x + 20, ab.y + 54);
    }
    ctx.restore();
  }

  requestAnimationFrame(render);
}
requestAnimationFrame(render);

 /*** Powerup drawing ***/
 function drawPowerup(p) {
   ctx.save();
   ctx.translate(p.x, p.y);

   // PREVIEW RING - show effect area before pickup
   const t = performance.now() / 1000;
   const pulse = Math.sin(t * 3) * 0.2 + 0.8;
   ctx.strokeStyle = `rgba(255, 255, 255, ${pulse * 0.4})`;
   ctx.lineWidth = 2;
   ctx.beginPath();
   
   if (p.type === 'magnet') {
     // Show magnet range
     const range = SPEC.powerups.magnet.radius_px;
     ctx.arc(0, 0, range * 0.3, 0, Math.PI * 2);
     ctx.stroke();
   } else if (p.type === 'shield') {
     // Show protection ring
     ctx.arc(0, 0, 24, 0, Math.PI * 2);
     ctx.stroke();
   }

   // Body - glowing effect
   ctx.fillStyle = '#ffffff';
   ctx.beginPath();
   ctx.arc(0, 0, p.r + pulse * 2, 0, Math.PI * 2);
   ctx.fill();

   // Border
   ctx.strokeStyle = '#000000';
   ctx.lineWidth = 2;
   ctx.beginPath();
   ctx.arc(0, 0, p.r, 0, Math.PI * 2);
   ctx.stroke();

   // Icon
   ctx.strokeStyle = '#000000';
   ctx.lineWidth = 2.2;
   ctx.fillStyle = '#000000';
   if (p.type === 'magnet') {
     ctx.beginPath();
     ctx.arc(-5, 2, 6, Math.PI * -.2, Math.PI * .9);
     ctx.stroke();
     ctx.beginPath();
     ctx.arc(7, 2, 6, Math.PI * -.9, Math.PI * .2);
     ctx.stroke();
   } else if (p.type === 'shield') {
     ctx.beginPath();
     ctx.arc(0, 0, 6, 0, Math.PI * 2);
     ctx.stroke();
   } else if ((p.type === 'dash_refill' || p.type === 'speed')) {
     ctx.beginPath();
     ctx.moveTo(-5, -6);
     ctx.lineTo(2, 0);
     ctx.lineTo(-1, 0);
     ctx.lineTo(4, 7);
     ctx.stroke();
   }
   ctx.restore();
 }

/*** Misc ***/
addEventListener('visibilitychange', () => {
  if (document.hidden && UI.state === 'playing') {
    UI.show('paused');
  }
});

// Initialize upgrade shop display
renderUpgradeShop();

    console.log('✅ Coin Runner game loaded successfully!');
  } // End initGame
})(); // End IIFE
