/**
 * ============================================================================
 * TreeDrop — Editable Site & Donation Configuration
 * ============================================================================
 * Edit the values in CONFIG below to personalize your deployment.
 * All donation modal details, WhatsApp links, and unlock timing read from here.
 */
export const CONFIG = {
  // Brand name shown in the header, page titles, and share messages
  appName: "TreeDrop",

  // Account holder name displayed in the Support / Donation modal
  accountHolderName: "Kasumba Elijah",

  // Sendwave link for diaspora / international Mobile Money transfers
  sendwaveUrl: "https://try.sendwave.com/kjap/e7fd8vd4",
  sendwaveEmail: "kasumbaelijah8402@gmail.com",

  // Uganda Mobile Money accounts (shown in the interactive MTN / Airtel switcher)
  mobileMoney: {
    mtn: {
      label: "MTN MoMo",
      number: "+256 772 284 796",
      ussd: "*165#",
    },
    airtel: {
      label: "Airtel Money",
      number: "+256 703 745 894",
      ussd: "*185#",
    },
  },

  // Christmas unlock date & time (local time for the countdown timer)
  // Note: Firestore Security Rules also enforce UTC midnight on 2026-12-25.
  unlockDate: "2026-12-25T00:00:00",

  // Validation limits (kept in sync with firestore.rules)
  maxDisplayNameLength: 40,
  maxSenderNameLength: 40,
  maxMessageLength: 280,
};

import { firebaseConfig, isFirebaseConfigured } from "./firebase-config.js";

/* ============================================================================
 * Constants & Palettes
 * ========================================================================== */

const BOX_COLORS = [
  { hex: "#a83232", name: "Sealing Red" },
  { hex: "#f1ede4", name: "Warm Cream" },
  { hex: "#b7c4b5", name: "Soft Sage" },
  { hex: "#b88f3b", name: "Mustard Gold" },
  { hex: "#283a5c", name: "Ink Navy" },
  { hex: "#682c42", name: "Burgundy" },
  { hex: "#3d6b6d", name: "Studio Teal" },
  { hex: "#c9969b", name: "Dusty Rose" },
];

const RIBBON_COLORS = [
  { hex: "#d6ab4c", name: "Warm Gold" },
  { hex: "#f7f5f0", name: "Ivory White" },
  { hex: "#a83232", name: "Crimson" },
  { hex: "#c9969b", name: "Blush Rose" },
  { hex: "#1f3a2e", name: "Deep Pine" },
  { hex: "#cbd2d6", name: "Frost Silver" },
];

const VALID_TREE_STYLES = ["classic-pine", "frosted-white", "emerald", "dark-spruce"];
const VALID_LIGHT_SCHEMES = ["warm-gold", "multicolor", "icy-blue", "crimson"];
const VALID_ORNAMENT_STYLES = ["baubles", "stars", "candy", "minimal"];
const VALID_TOPPERS = ["gold-star", "silver-star", "red-bow", "glowing-angel"];
const VALID_PATTERNS = ["solid", "stripes", "polka", "plaid"];

const TREE_GLAZES = {
  "classic-pine": { color: 0x224235, roughness: 0.19, clearcoat: 1.0, clearcoatRoughness: 0.09 },
  "frosted-white": { color: 0xe6e9e6, roughness: 0.24, clearcoat: 0.9, clearcoatRoughness: 0.14 },
  emerald: { color: 0x1e6047, roughness: 0.17, clearcoat: 1.0, clearcoatRoughness: 0.08 },
  "dark-spruce": { color: 0x24344d, roughness: 0.18, clearcoat: 1.0, clearcoatRoughness: 0.09 },
};

const LIGHT_PALETTES_HEX = {
  "warm-gold": [0xfff0b3, 0xfde27b, 0xf7c948],
  multicolor: [0xef4444, 0xf5c542, 0x38bdf8, 0x34d399, 0xf472b6],
  "icy-blue": [0xe0f2fe, 0x7dd3fc, 0x38bdf8, 0x93c5fd],
  crimson: [0xffd6dd, 0xfb7185, 0xe11d48, 0xfde047],
};

// Curated Abeto-style gifts shown on the Landing showcase plinth
const LANDING_SAMPLE_GIFTS = [
  { id: "sample-1", senderName: "Maya", pattern: "solid", boxColor: "#f1ede4", ribbonColor: "#a83232", shape: "tall" },
  { id: "sample-2", senderName: "Leo", pattern: "solid", boxColor: "#b88f3b", ribbonColor: "#c9969b", shape: "flat" },
  { id: "sample-3", senderName: "Clara", pattern: "solid", boxColor: "#b7c4b5", ribbonColor: "#f7f5f0", shape: "tall" },
  { id: "sample-4", senderName: "Sam", pattern: "plaid", boxColor: "#a83232", ribbonColor: "#d6ab4c", shape: "square" },
  { id: "sample-5", senderName: "Nora", pattern: "solid", boxColor: "#283a5c", ribbonColor: "#d6ab4c", shape: "round" },
  { id: "sample-6", senderName: "Alex", pattern: "stripes", boxColor: "#682c42", ribbonColor: "#f7f5f0", shape: "square" },
  { id: "sample-7", senderName: "Grace", pattern: "polka", boxColor: "#3d6b6d", ribbonColor: "#f7f5f0", shape: "flat" },
];

/* ============================================================================
 * UI Copy Dictionary (English)
 * ========================================================================== */

const I18N = {
  en: {
    "demo.chip": "Sample tree",
    "common.copy": "Copy",
    "common.cancel": "Cancel",
    "common.anonymous": "Anonymous",
    "landing.title": "Let your friends fill your tree.",
    "landing.subtitle": "They leave you gifts with a message inside. You open them on December 25.",
    "landing.createBtn": "Create my tree",
    "landing.codeBtnLead": "Already have a tree?",
    "landing.codeBtnBold": "Sign in or enter code",
    "landing.donateLead": "Like TreeDrop?",
    "landing.donateBold": "Support me with a donation",
    "footer.support": "Support TreeDrop",
    "builder.title": "Make your tree",
    "builder.subtitle": "Choose how it looks. Spin the tree to preview.",
    "builder.nameLabel": "Your name",
    "builder.namePlaceholder": "Elijah",
    "builder.nameRequired": "Please enter your name or handle.",
    "builder.treeStyleLabel": "Glaze",
    "builder.style.classic-pine": "Classic Pine",
    "builder.style.frosted-white": "Frosted White",
    "builder.style.emerald": "Emerald",
    "builder.style.dark-spruce": "Dark Spruce",
    "builder.topperLabel": "Topper",
    "builder.topper.goldStar": "Gold Star",
    "builder.topper.silverStar": "Silver Star",
    "builder.topper.redBow": "Red Bow",
    "builder.topper.glowingAngel": "Angel",
    "builder.lightSchemeLabel": "Lights",
    "builder.lights.warmGold": "Warm Gold",
    "builder.lights.multicolor": "Multicolor",
    "builder.lights.icyBlue": "Icy Blue",
    "builder.lights.crimson": "Crimson",
    "builder.ornamentStyleLabel": "Ornaments",
    "builder.ornaments.baubles": "Glass",
    "builder.ornaments.stars": "Stars",
    "builder.ornaments.candy": "Candy",
    "builder.ornaments.minimal": "Ceramic",
    "builder.ornamentCountLabel": "Count",
    "builder.submitBtn": "Create my tree",
    "builder.creating": "Creating your tree...",
    "builder.freeNote": "Free · Reset your password anytime by email.",
    "builder.treeOf": "{name}'s Tree",
    "tree.loading": "Loading Christmas tree...",
    "tree.notFoundTitle": "Tree not found",
    "tree.notFoundDesc": "We couldn't find a tree with that code. Check the link or make a new one.",
    "tree.tryAnother": "Try another code",
    "tree.imOwner": "I'm the owner",
    "tree.ownerActiveBtn": "Owner",
    "tree.emptyGifts": "No gifts under this tree yet. Be the first to leave a secret note!",
    "tree.leaveGiftBtn": "Leave a gift",
    "tree.createYourOwn": "Create your own tree",
    "tree.giftCountSingle": "1 gift",
    "tree.giftCountPlural": "{count} gifts",
    "giftsDrawer.title": "Gifts under the tree",
    "giftsDrawer.lockedStatus": "Opens Dec 25",
    "giftsDrawer.unlockedStatus": "Ready to open",
    "owner.activeBadge": "Owner Mode",
    "owner.lockMode": "Exit",
    "owner.moderateTitle": "Manage / remove gifts",
    "owner.moderateDesc": "Show delete buttons to remove inappropriate notes.",
    "owner.previewUnlockTitle": "Owner early unlock / preview",
    "owner.previewUnlockDesc": "Read messages before Dec 25 (visible to link holders while on; turn off to re-lock).",
    "countdown.inline": "Opens Dec 25 · {d}d {h}h {m}m {s}s",
    "countdown.unlockedChip": "Merry Christmas! Tap any gift to open",
    "countdown.previewChip": "Preview unlock · Tap any gift to open",
    "share.btn": "Share",
    "share.heading": "Share this tree",
    "share.subtitle": "Invite friends and family to leave wrapped messages under your tree.",
    "share.copyLink": "Copy Link",
    "share.whatsapp": "WhatsApp",
    "share.twitter": "Share on X",
    "share.igStory": "Copy for IG Story",
    "share.waTreeMsg": "I made my 3D Christmas tree on {app}! Leave me a secret wrapped gift — it stays locked until December 25 🎄🎁 {url}",
    "share.xTreeMsg": "Leave a secret wrapped gift under {name}'s 3D Christmas tree on {app}! Opens Dec 25 🎄🎁",
    "share.igCaption": "🎄 Leave me a secret gift under my {app} tree!\n🎁 Code: {code}\n🔒 Opens December 25\n👇 Tap the link:\n{url}",
    "share.waGiftDroppedMsg": "I just placed a secret wrapped gift under your {app} tree! You can open it on December 25 🎄🎁 {url}",
    "codeModal.title": "Open your tree",
    "codeModal.desc": "Visit any tree with its share code, or sign in with your email and password to open your own.",
    "codeModal.treeCodeLabel": "Tree code or link",
    "codeModal.ownerHint": "Enter a tree's public share code (or a legacy 8-character owner code).",
    "codeModal.placeholder": "ELI-2026",
    "codeModal.submit": "See the tree",
    "codeModal.notFound": "No tree matched that code. Double-check and try again.",
    "codeModal.checking": "Opening...",
    "createdModal.title": "Your tree is ready",
    "createdModal.subtitle": "Share your link with friends so they can drop secret gifts under your tree.",
    "createdModal.publicLabel": "Public Share Code",
    "createdModal.shareWhatsapp": "WhatsApp",
    "createdModal.goToTree": "Go to my tree",
    "ownerModal.title": "Owner access",
    "ownerModal.desc": "Enter the private Owner Code you received when creating this tree.",
    "ownerModal.placeholder": "ABCD1234",
    "ownerModal.submit": "Unlock Owner Mode",
    "ownerModal.invalid": "That Owner Code does not match this tree.",
    "ownerModal.verifying": "Verifying...",
    "giftModal.title": "Leave a gift",
    "giftModal.forTree": "For {name}'s tree · Sealed until Dec 25",
    "giftModal.patternLabel": "Wrapping style",
    "giftModal.pattern.solid": "Solid",
    "giftModal.pattern.stripes": "Stripes",
    "giftModal.pattern.polka": "Polka",
    "giftModal.pattern.plaid": "Plaid",
    "giftModal.boxColorLabel": "Box color",
    "giftModal.ribbonColorLabel": "Ribbon color",
    "giftModal.senderLabel": "Your name",
    "giftModal.anonymousToggle": "Send anonymously",
    "giftModal.senderPlaceholder": "Your name (or Anonymous)",
    "giftModal.messageLabel": "Message inside",
    "giftModal.messagePlaceholder": "Write something kind, funny, or unforgettable for December 25...",
    "giftModal.messageRequired": "Please write a message inside your gift.",
    "giftModal.dropBtn": "Drop it on the tree",
    "giftModal.dropAndWhatsapp": "Drop & also send a WhatsApp note",
    "sentModal.title": "Gift placed under the tree",
    "sentModal.desc": "Your message for {name} is wrapped and locked until December 25.",
    "sentModal.shareTree": "Share this tree",
    "unwrap.lockedPill": "Opens on December 25",
    "unwrap.fromPrefix": "From {sender}",
    "unwrap.fromLabel": "From",
    "unwrap.lockedPlayful": "No peeking yet. This gift stays sealed until Christmas morning.",
    "unwrap.countdownInline": "{d}d {h}h {m}m {s}s left",
    "unwrap.droppedOn": "Left on {date}",
    "unwrap.serverLockedPreview": "Preview animation verified! Your live Firestore Security Rules are protecting this secret message until December 25 UTC. Turn on 'Owner early unlock' in Owner Mode to preview live Firestore messages early.",
    "unwrap.utcWaitNotice": "Firestore's server lock opens at 00:00 UTC on December 25. Check back shortly.",
    "deleteModal.title": "Remove this gift?",
    "deleteModal.desc": "This permanently removes {sender}'s gift and its message from your tree.",
    "deleteModal.confirm": "Delete gift",
    "help.title": "How it works",
    "help.subtitle": "Everything you need to know about TreeDrop.",
    "help.q1": "What is TreeDrop?",
    "help.a1": "A 3D virtual Christmas tree where friends and family leave you wrapped gifts with secret messages inside. Everything unlocks on December 25.",
    "help.q2": "How do friends leave me gifts?",
    "help.a2": "Share your tree link on WhatsApp, X, or Instagram Stories. Anyone with your link can pick a wrapping style and place a gift under your tree — no sign-up required.",
    "help.q3": "When can I open my gifts?",
    "help.a3": "All messages stay sealed until December 25. Before Christmas Day, you can spin your 3D tree, inspect each wrapped box, and see who sent it.",
    "help.q4": "How do I sign in or reset my password?",
    "help.a4": "Sign in anytime with the email and password you chose when making your tree. If you forget your password, tap 'Forgot password?' to get a reset link by email.",
    "toast.copiedLink": "Tree link copied!",
    "toast.copiedCode": "Code copied!",
    "toast.copiedOwnerCode": "Owner Code copied — keep it safe!",
    "toast.copiedIg": "IG Story caption & link copied!",
    "toast.copiedNumber": "{network} number copied!",
    "toast.ownerUnlocked": "Owner Mode unlocked!",
    "toast.ownerExited": "Exited Owner Mode",
    "toast.earlyUnlockOn": "Early unlock enabled — tap any gift to open",
    "toast.earlyUnlockOff": "Gifts re-locked until December 25",
    "toast.giftDeleted": "Gift removed from your tree.",
    "toast.errorGeneric": "Something went wrong. Please try again.",
  },
};

/* ============================================================================
 * Application State
 * ========================================================================== */

const state = {
  lang: "en",
  store: null,
  stage3d: null,
  isDemoMode: false,
  activeDonateNetwork: "mtn",
  authUser: null, // Firebase Auth user { uid, email } when signed in

  // Active mode: 'landing' | 'tree'
  activeView: "landing",
  openDrawer: null, // null | 'drawer-builder' | 'drawer-leave-gift' | 'drawer-gifts-list'

  // Active tree view data
  currentTree: null,
  currentGifts: [],
  unsubscribeTree: null,
  unsubscribeGifts: null,
  countdownTimer: null,

  // Owner session
  ownerSessions: loadOwnerSessions(),
  moderationMode: false,
  localPreviewUnlock: false,
  urlPreviewUnlock: false,

  // Tree Builder state
  builder: {
    displayName: "",
    treeStyle: "classic-pine",
    lightScheme: "warm-gold",
    ornamentStyle: "baubles",
    ornamentCount: 14,
    topper: "gold-star",
  },

  // Gift composer draft
  giftDraft: {
    pattern: "solid",
    boxColor: BOX_COLORS[0].hex,
    ribbonColor: RIBBON_COLORS[0].hex,
  },

  createdResult: null,
  pendingDeleteGift: null,
};

/* ============================================================================
 * Security, Hashing & Sanitization Utilities
 * ========================================================================== */

function sanitizeHexColor(val, fallback) {
  return typeof val === "string" && /^#[0-9A-Fa-f]{6}$/.test(val) ? val : fallback;
}

function sanitizeEnum(val, allowed, fallback) {
  return allowed.includes(val) ? val : fallback;
}

function clampInt(val, min, max, fallback) {
  const n = Number.parseInt(val, 10);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, n));
}

function normalizeCode(raw) {
  return String(raw || "")
    .trim()
    .toUpperCase()
    .replace(/\s+/g, "");
}

function isValidTreeCode(code) {
  return /^[A-Z0-9-]{3,24}$/.test(code);
}

function hashStringInt(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function randomFromAlphabet(length, alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789") {
  const bytes = new Uint8Array(length);
  if (globalThis.crypto && globalThis.crypto.getRandomValues) {
    globalThis.crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < length; i++) bytes[i] = Math.floor(Math.random() * 256);
  }
  let out = "";
  for (let i = 0; i < length; i++) out += alphabet[bytes[i] % alphabet.length];
  return out;
}

function generateOwnerCode() {
  return randomFromAlphabet(8);
}

function buildCandidatePublicCode(displayName, attempt = 0) {
  const year = String(new Date(CONFIG.unlockDate).getFullYear() || 2026);
  const cleaned = String(displayName || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^A-Za-z0-9]/g, "")
    .toUpperCase();

  let prefix = cleaned.slice(0, 6);
  if (prefix.length < 3) prefix = (prefix + "TREE").slice(0, 4);

  if (attempt === 0) return `${prefix}-${year}`.slice(0, 24);
  const suffix = randomFromAlphabet(attempt === 1 ? 2 : 4);
  return `${prefix}-${year}-${suffix}`.slice(0, 24);
}

function sha256Fallback(ascii) {
  function rightRotate(value, amount) {
    return (value >>> amount) | (value << (32 - amount));
  }
  const maxWord = Math.pow(2, 32);
  const words = [];
  const utf8 = unescape(encodeURIComponent(ascii));
  const bitLength = utf8.length * 8;
  const hash = [];
  const k = [];
  let primeCounter = 0;
  const isComposite = {};
  for (let candidate = 2; primeCounter < 64; candidate++) {
    if (!isComposite[candidate]) {
      for (let i = 0; i < 313; i += candidate) isComposite[i] = candidate;
      hash[primeCounter] = (Math.pow(candidate, 0.5) * maxWord) | 0;
      k[primeCounter++] = (Math.pow(candidate, 1 / 3) * maxWord) | 0;
    }
  }
  let paddedStr = utf8 + "\x80";
  while ((paddedStr.length % 64) - 56) paddedStr += "\x00";
  for (let i = 0; i < paddedStr.length; i++) {
    words[i >> 2] |= paddedStr.charCodeAt(i) << (((3 - i) % 4) * 8);
  }
  words[words.length] = (bitLength / maxWord) | 0;
  words[words.length] = bitLength;

  for (let j = 0; j < words.length;) {
    const w = words.slice(j, (j += 16));
    const oldHash = hash.slice(0);
    for (let i = 0; i < 64; i++) {
      const w15 = w[i - 15];
      const w2 = w[i - 2];
      const a = hash[0];
      const e = hash[4];
      const temp1 =
        hash[7] +
        (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) +
        ((e & hash[5]) ^ (~e & hash[6])) +
        k[i] +
        (w[i] =
          i < 16
            ? w[i]
            : (w[i - 16] +
                (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) +
                w[i - 7] +
                (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) |
              0);
      const temp2 =
        (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) +
        ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
      hash.unshift((temp1 + temp2) | 0);
      hash[4] = (hash[4] + temp1) | 0;
      hash.pop();
    }
    for (let i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
  }
  let result = "";
  for (let i = 0; i < 8; i++) {
    for (let j = 3; j + 1; j--) {
      result += ((hash[i] >> (j * 8)) & 255).toString(16).padStart(2, "0");
    }
  }
  return result;
}

async function sha256Hex(input) {
  if (globalThis.crypto && globalThis.crypto.subtle) {
    const data = new TextEncoder().encode(input);
    const digest = await globalThis.crypto.subtle.digest("SHA-256", data);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  }
  return sha256Fallback(input);
}

/* ============================================================================
 * Copy & Session Helpers
 * ========================================================================== */

function loadOwnerSessions() {
  try {
    const raw = sessionStorage.getItem("treedrop_owner_sessions");
    if (raw) return JSON.parse(raw) || {};
  } catch (_) {}
  return {};
}

function saveOwnerSession(treeCode, tokenHash) {
  state.ownerSessions[treeCode] = tokenHash;
  try {
    sessionStorage.setItem("treedrop_owner_sessions", JSON.stringify(state.ownerSessions));
  } catch (_) {}
}

function clearOwnerSession(treeCode) {
  delete state.ownerSessions[treeCode];
  try {
    sessionStorage.setItem("treedrop_owner_sessions", JSON.stringify(state.ownerSessions));
  } catch (_) {}
}

function getOwnerTokenHash(treeCode) {
  return state.ownerSessions[treeCode] || null;
}

function t(key, vars = {}) {
  const dict = I18N[state.lang] || I18N.en;
  let str = dict[key] ?? I18N.en[key] ?? key;
  for (const [k, v] of Object.entries(vars)) {
    str = str.replaceAll(`{${k}}`, String(v));
  }
  return str;
}

function applyTranslations() {
  document.documentElement.lang = "en";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key) el.textContent = t(key);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (key) el.setAttribute("placeholder", t(key));
  });

  updateBuilderLabels();
  if (state.currentTree) {
    renderTreeHud();
    renderGiftsListDrawer();
    updateCountdownUI();
  }
  populateDonateModal();
}

/* ============================================================================
 * Three.js Interactive 3D Glazed-Ceramic Christmas Tree & Gifts Engine
 * ========================================================================== */

class TreeStage3D {
  constructor(THREE, canvas, { onGiftClick, onGiftHover }) {
    this.THREE = THREE;
    this.canvas = canvas;
    this.onGiftClick = onGiftClick;
    this.onGiftHover = onGiftHover;

    this.disposed = false;
    this.clock = new THREE.Clock();
    this.bulbMeshes = [];
    this.giftNodes = []; // { group, gift, baseY, hoverLift, rattleTime }
    this.hoveredNode = null;
    this.interactiveGifts = false;

    // Camera orbital state (smoothly damped)
    this.azimuth = 0.25;
    this.targetAzimuth = 0.25;
    this.polar = 1.24;
    this.targetPolar = 1.24;
    this.distance = 10.6;
    this.targetDistance = 10.6;

    // View-space screen offset in pixels (shifts 3D tree reliably left/up regardless of rotation!)
    this.viewOffsetX = 0;
    this.targetViewOffsetX = 0;
    this.viewOffsetY = 0;
    this.targetViewOffsetY = 0;
    this.focusY = 1.54;

    this.isDragging = false;
    this.hasInteracted = false;
    this.dragMoved = 0;
    this.lastPointer = { x: 0, y: 0 };
    this.pointerNdc = new THREE.Vector2(-9, -9);
    this.raycaster = new THREE.Raycaster();

    this._initRendererAndScene();
    this._buildPlinth();
    this._bindInteractions();
    this.handleResize();
    this._animate();
  }

  _initRendererAndScene() {
    const THREE = this.THREE;
    this.scene = new THREE.Scene();

    this.camera = new THREE.PerspectiveCamera(34, window.innerWidth / window.innerHeight, 0.1, 60);

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.06;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;

    // Procedural Studio Softbox Environment Map (gives Abeto's crisp ceramic glaze reflections)
    this.scene.environment = this._createStudioEnvMap();

    // Soft Three-Point Studio Lighting
    const hemi = new THREE.HemisphereLight(0xfdfcf8, 0xc8c5bc, 0.92);
    this.scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfffaf0, 1.55);
    keyLight.position.set(4.8, 8.2, 5.4);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 2;
    keyLight.shadow.camera.far = 20;
    keyLight.shadow.camera.left = -3.4;
    keyLight.shadow.camera.right = 3.4;
    keyLight.shadow.camera.top = 4.2;
    keyLight.shadow.camera.bottom = -2.2;
    keyLight.shadow.bias = -0.0004;
    keyLight.shadow.radius = 4;
    this.scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xeef4ff, 0.62);
    rimLight.position.set(-5.2, 4.6, -4.4);
    this.scene.add(rimLight);

    this.rootGroup = new THREE.Group();
    this.scene.add(this.rootGroup);

    this.treeGroup = new THREE.Group();
    this.giftsGroup = new THREE.Group();
    this.rootGroup.add(this.treeGroup);
    this.rootGroup.add(this.giftsGroup);
  }

  _createStudioEnvMap() {
    const THREE = this.THREE;
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0xdad9d3);

    const addPanel = (w, h, color, pos, rot) => {
      const mat = new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide });
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
      mesh.position.set(...pos);
      mesh.rotation.set(...rot);
      envScene.add(mesh);
    };

    // Overhead studio softbox
    addPanel(10, 10, 0xffffff, [0, 8, 0], [Math.PI / 2, 0, 0]);
    // Key bright vertical strip (creates crisp vertical highlight on glazed ceramic tiers)
    addPanel(3.5, 9, 0xfffef8, [5.5, 3, 5.5], [0, -Math.PI * 0.75, 0]);
    // Secondary cool vertical strip
    addPanel(2.8, 8, 0xf2f6ff, [-6, 2.5, 4.5], [0, Math.PI * 0.65, 0]);
    // Back rim strip
    addPanel(5, 6, 0xfff8eb, [0, 4, -7], [0, 0, 0]);
    // Soft stone bounce floor
    addPanel(14, 14, 0xd8d6ce, [0, -4, 0], [-Math.PI / 2, 0, 0]);

    const target = pmrem.fromScene(envScene, 0.045);
    pmrem.dispose();
    return target.texture;
  }

  _createSpeckledStoneTexture() {
    const THREE = this.THREE;
    const size = 512;
    const c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    const ctx = c.getContext("2d");

    ctx.fillStyle = "#efeee9";
    ctx.fillRect(0, 0, size, size);

    // Subtle ceramic stoneware mineral speckles
    let seed = 4219;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let i = 0; i < 1600; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const r = 0.5 + rand() * 1.6;
      const shade = rand() > 0.35 ? "rgba(128,125,116," : "rgba(176,169,154,";
      ctx.fillStyle = `${shade}${(0.05 + rand() * 0.14).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    return tex;
  }

  _createFloorShadowTexture() {
    const THREE = this.THREE;
    const size = 256;
    const c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    const ctx = c.getContext("2d");

    const grad = ctx.createRadialGradient(size / 2, size / 2, size * 0.18, size / 2, size / 2, size * 0.5);
    grad.addColorStop(0, "rgba(25, 27, 24, 0.24)");
    grad.addColorStop(0.55, "rgba(25, 27, 24, 0.13)");
    grad.addColorStop(1, "rgba(25, 27, 24, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    return new THREE.CanvasTexture(c);
  }

  _buildPlinth() {
    const THREE = this.THREE;
    // Beveled circular stoneware disc via LatheGeometry (BOTTOM-TO-TOP for outward normals!)
    const profile = [
      new THREE.Vector2(0.0, -0.19),
      new THREE.Vector2(1.94, -0.19),
      new THREE.Vector2(2.04, -0.13),
      new THREE.Vector2(2.04, -0.045),
      new THREE.Vector2(1.97, 0.0),
      new THREE.Vector2(0.0, 0.0),
    ];
    const plinthGeo = new THREE.LatheGeometry(profile, 72);
    plinthGeo.computeVertexNormals();
    const plinthMat = new THREE.MeshStandardMaterial({
      map: this._createSpeckledStoneTexture(),
      roughness: 0.72,
      metalness: 0.02,
    });
    const plinth = new THREE.Mesh(plinthGeo, plinthMat);
    plinth.receiveShadow = true;
    plinth.castShadow = true;
    this.rootGroup.add(plinth);

    // Soft ambient studio shadow underneath the circular plinth
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(5.3, 5.3),
      new THREE.MeshBasicMaterial({
        map: this._createFloorShadowTexture(),
        transparent: true,
        depthWrite: false,
      })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -0.196;
    this.rootGroup.add(shadowPlane);
  }

  _disposeGroup(group) {
    group.traverse((obj) => {
      if (obj.geometry) obj.geometry.dispose();
      if (obj.material) {
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        mats.forEach((m) => {
          if (m.map) m.map.dispose();
          m.dispose();
        });
      }
    });
    while (group.children.length) group.remove(group.children[0]);
  }

  _buildCeramicTierGeo(topR, botR, height) {
    const THREE = this.THREE;
    // IMPORTANT: LatheGeometry points MUST wind BOTTOM -> OUTER -> TOP for outward-facing normals!
    const pts = [
      new THREE.Vector2(0.0, 0.02),
      new THREE.Vector2(botR * 0.86, 0.0),
      new THREE.Vector2(botR * 0.96, 0.008),
      new THREE.Vector2(botR, 0.048),
      new THREE.Vector2(botR * 0.98, 0.095),
      new THREE.Vector2(topR + (botR - topR) * 0.72, height * 0.34),
      new THREE.Vector2(topR + (botR - topR) * 0.35, height * 0.68),
      new THREE.Vector2(topR, height - 0.045),
      new THREE.Vector2(topR * 0.92, height - 0.008),
      new THREE.Vector2(topR * 0.76, height),
      new THREE.Vector2(0.0, height),
    ];
    const geo = new THREE.LatheGeometry(pts, 64);
    geo.computeVertexNormals();
    return geo;
  }

  _createCandyTexture() {
    const THREE = this.THREE;
    const c = document.createElement("canvas");
    c.width = 128;
    c.height = 128;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#faf8f4";
    ctx.fillRect(0, 0, 128, 128);
    ctx.fillStyle = "#b9252d";
    ctx.rotate(-Math.PI / 5);
    for (let x = -128; x < 256; x += 26) {
      ctx.fillRect(x, -128, 11, 384);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    return tex;
  }

  _createStarShape(outerR, innerR, points = 5) {
    const THREE = this.THREE;
    const shape = new THREE.Shape();
    for (let i = 0; i < points * 2; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const angle = (i * Math.PI) / points + Math.PI / 2;
      const x = Math.cos(angle) * r;
      const y = Math.sin(angle) * r;
      if (i === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    }
    shape.closePath();
    return shape;
  }

  _buildTopper3D(topper, topY) {
    const THREE = this.THREE;
    const group = new THREE.Group();
    group.position.set(0, topY, 0);

    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xcfa043,
      metalness: 0.72,
      roughness: 0.28,
    });

    // Small brass mounting stem
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.042, 0.14, 16), goldMat);
    stem.position.y = 0.05;
    group.add(stem);

    if (topper === "silver-star") {
      // Faceted diamond-starburst in brushed silver/platinum
      const silverMat = new THREE.MeshStandardMaterial({
        color: 0xd9dfe4,
        metalness: 0.82,
        roughness: 0.18,
      });
      const diamond = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), silverMat);
      diamond.scale.set(0.68, 1.38, 0.68);
      diamond.position.y = 0.34;
      diamond.castShadow = true;
      group.add(diamond);
    } else if (topper === "red-bow") {
      const bowMat = new THREE.MeshPhysicalMaterial({
        color: 0xa2262a,
        roughness: 0.34,
        clearcoat: 0.45,
      });
      const loopGeo = new THREE.TorusGeometry(0.14, 0.048, 14, 28);
      const leftLoop = new THREE.Mesh(loopGeo, bowMat);
      leftLoop.position.set(-0.14, 0.25, 0);
      leftLoop.rotation.set(0, 0.2, 0.35);
      leftLoop.scale.set(1.15, 0.82, 0.7);
      leftLoop.castShadow = true;
      group.add(leftLoop);

      const rightLoop = leftLoop.clone();
      rightLoop.position.x = 0.14;
      rightLoop.rotation.set(0, -0.2, -0.35);
      group.add(rightLoop);

      const knot = new THREE.Mesh(new THREE.SphereGeometry(0.075, 16, 16), bowMat);
      knot.position.set(0, 0.24, 0.02);
      group.add(knot);

      const tailGeo = new THREE.BoxGeometry(0.075, 0.28, 0.024);
      const t1 = new THREE.Mesh(tailGeo, bowMat);
      t1.position.set(-0.08, 0.1, 0.03);
      t1.rotation.z = -0.32;
      group.add(t1);
      const t2 = t1.clone();
      t2.position.x = 0.08;
      t2.rotation.z = 0.32;
      group.add(t2);
    } else if (topper === "glowing-angel") {
      const porcelainMat = new THREE.MeshPhysicalMaterial({
        color: 0xf6efe0,
        roughness: 0.25,
        clearcoat: 0.75,
        emissive: 0xffe4a0,
        emissiveIntensity: 0.15,
      });
      const dress = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.36, 24), porcelainMat);
      dress.position.y = 0.24;
      dress.castShadow = true;
      group.add(dress);

      const head = new THREE.Mesh(new THREE.SphereGeometry(0.082, 20, 20), porcelainMat);
      head.position.y = 0.46;
      group.add(head);

      const halo = new THREE.Mesh(new THREE.TorusGeometry(0.095, 0.014, 12, 28), goldMat);
      halo.rotation.x = Math.PI / 2 - 0.18;
      halo.position.y = 0.57;
      group.add(halo);

      const wingGeo = new THREE.SphereGeometry(0.11, 14, 14);
      const wL = new THREE.Mesh(wingGeo, porcelainMat);
      wL.scale.set(1.25, 0.72, 0.25);
      wL.position.set(-0.15, 0.34, -0.05);
      wL.rotation.z = 0.45;
      group.add(wL);
      const wR = wL.clone();
      wR.position.x = 0.15;
      wR.rotation.z = -0.45;
      group.add(wR);
    } else {
      // Gold Star (extruded beveled 5-point brushed gold star)
      const starShape = this._createStarShape(0.29, 0.125, 5);
      const starGeo = new THREE.ExtrudeGeometry(starShape, {
        depth: 0.06,
        bevelEnabled: true,
        bevelThickness: 0.025,
        bevelSize: 0.02,
        bevelSegments: 2,
      });
      starGeo.center();
      const star = new THREE.Mesh(starGeo, goldMat);
      star.position.y = 0.34;
      star.castShadow = true;
      group.add(star);
    }

    return group;
  }

  updateTree(config) {
    const THREE = this.THREE;
    this._disposeGroup(this.treeGroup);
    this.bulbMeshes = [];

    const treeStyle = sanitizeEnum(config.treeStyle, VALID_TREE_STYLES, "classic-pine");
    const lightScheme = sanitizeEnum(config.lightScheme, VALID_LIGHT_SCHEMES, "warm-gold");
    const ornamentStyle = sanitizeEnum(config.ornamentStyle, VALID_ORNAMENT_STYLES, "baubles");
    const ornamentCount = clampInt(config.ornamentCount, 4, 24, 14);
    const topper = sanitizeEnum(config.topper, VALID_TOPPERS, "gold-star");

    // 1. Matte dark walnut trunk
    const trunkMat = new THREE.MeshStandardMaterial({
      color: 0x3e2d22,
      roughness: 0.88,
      metalness: 0.02,
    });
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.2, 0.42, 24), trunkMat);
    trunk.position.y = 0.21;
    trunk.castShadow = true;
    trunk.receiveShadow = true;
    this.treeGroup.add(trunk);

    // 2. 7 Stacked Glazed Ceramic Tiers
    const glaze = TREE_GLAZES[treeStyle] || TREE_GLAZES["classic-pine"];
    const treeMat = new THREE.MeshPhysicalMaterial({
      color: glaze.color,
      roughness: glaze.roughness,
      metalness: 0.03,
      clearcoat: glaze.clearcoat,
      clearcoatRoughness: glaze.clearcoatRoughness,
      envMapIntensity: 1.2,
    });

    const tiers = [
      { y: 0.36, h: 0.44, topR: 0.94, botR: 1.24 },
      { y: 0.72, h: 0.43, topR: 0.81, botR: 1.1 },
      { y: 1.08, h: 0.42, topR: 0.68, botR: 0.96 },
      { y: 1.44, h: 0.41, topR: 0.56, botR: 0.82 },
      { y: 1.79, h: 0.4, topR: 0.44, botR: 0.68 },
      { y: 2.13, h: 0.38, topR: 0.31, botR: 0.53 },
      { y: 2.46, h: 0.36, topR: 0.18, botR: 0.37 },
    ];

    tiers.forEach((tier) => {
      const geo = this._buildCeramicTierGeo(tier.topR, tier.botR, tier.h);
      const mesh = new THREE.Mesh(geo, treeMat);
      mesh.position.y = tier.y;
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      this.treeGroup.add(mesh);
    });

    // Helper: outer tree surface radius at any height y
    const treeRadiusAtY = (y) => {
      const tNorm = Math.max(0, Math.min(1, (y - 0.38) / 2.42));
      return 1.26 * (1 - tNorm) + 0.2 * tNorm;
    };

    // 3. Continuous Spiral Wire & Glowing Fairy-Light Bulbs
    const turns = 4.5;
    const wirePoints = [];
    const wireSteps = 140;
    for (let i = 0; i <= wireSteps; i++) {
      const u = i / wireSteps;
      const y = 2.68 - u * 2.24;
      const angle = u * Math.PI * 2 * turns;
      const r = treeRadiusAtY(y) + 0.042;
      wirePoints.push(new THREE.Vector3(Math.cos(angle) * r, y, Math.sin(angle) * r));
    }
    const wireCurve = new THREE.CatmullRomCurve3(wirePoints);
    const wireMesh = new THREE.Mesh(
      new THREE.TubeGeometry(wireCurve, 180, 0.011, 6, false),
      new THREE.MeshStandardMaterial({ color: 0x252825, roughness: 0.7 })
    );
    this.treeGroup.add(wireMesh);

    const bulbPalette = LIGHT_PALETTES_HEX[lightScheme] || LIGHT_PALETTES_HEX["warm-gold"];
    const bulbGeo = new THREE.SphereGeometry(0.036, 12, 12);
    const bulbCount = 72;
    for (let i = 0; i < bulbCount; i++) {
      const u = (i + 0.5) / bulbCount;
      const pt = wireCurve.getPointAt(u);
      const colHex = bulbPalette[i % bulbPalette.length];
      const mat = new THREE.MeshStandardMaterial({
        color: colHex,
        emissive: colHex,
        emissiveIntensity: 1.35,
        roughness: 0.2,
      });
      const bulb = new THREE.Mesh(bulbGeo, mat);
      bulb.position.copy(pt);
      // Push bulb slightly outward from the wire
      const outDir = new THREE.Vector3(pt.x, 0, pt.z).normalize();
      bulb.position.addScaledVector(outDir, 0.018);
      bulb.userData.phase = i * 0.65;
      this.treeGroup.add(bulb);
      this.bulbMeshes.push(bulb);
    }

    // 4. Hanging 3D Ornaments (4..24)
    const capMat = new THREE.MeshStandardMaterial({ color: 0xc99a3b, metalness: 0.78, roughness: 0.25 });
    const capGeo = new THREE.CylinderGeometry(0.024, 0.028, 0.036, 12);
    const sphereGeo = new THREE.SphereGeometry(0.105, 22, 22);
    const starGeo = new THREE.ExtrudeGeometry(this._createStarShape(0.11, 0.048, 5), {
      depth: 0.03,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.01,
      bevelSegments: 2,
    });
    starGeo.center();

    const glassColors = [0xa82a24, 0xd8a340, 0x2a4673, 0xf2ede2, 0x4f755d];
    const ceramicColors = [0xf2ede2, 0xd9a84e, 0xd49a9f, 0xbf513d, 0xa8bcc4];
    const candyTex = ornamentStyle === "candy" ? this._createCandyTexture() : null;

    for (let i = 0; i < ornamentCount; i++) {
      const frac = (i + 0.5) / ornamentCount;
      // Distribute across tiers 0..5 (never hanging awkwardly below the base or crowding the tiny tip)
      const tierIdx = Math.min(tiers.length - 2, Math.max(0, Math.floor((1 - frac) * (tiers.length - 1))));
      const tier = tiers[tierIdx];
      const angle = i * 2.39996 + 0.45;
      const r = tier.botR + 0.012;
      const y = tier.y + 0.12;

      const ornGroup = new THREE.Group();
      ornGroup.position.set(Math.cos(angle) * r, y, Math.sin(angle) * r);
      ornGroup.rotation.y = -angle + Math.PI / 2;

      let mesh;
      if (ornamentStyle === "stars") {
        const mat = new THREE.MeshStandardMaterial({
          color: i % 2 === 0 ? 0xd8aa48 : 0xf4eee0,
          metalness: 0.65,
          roughness: 0.26,
        });
        mesh = new THREE.Mesh(starGeo, mat);
        mesh.position.y = -0.05;
      } else if (ornamentStyle === "candy") {
        const mat = new THREE.MeshPhysicalMaterial({
          map: candyTex,
          roughness: 0.16,
          clearcoat: 1.0,
        });
        mesh = new THREE.Mesh(sphereGeo, mat);
        mesh.position.y = -0.05;
      } else if (ornamentStyle === "minimal") {
        const mat = new THREE.MeshPhysicalMaterial({
          color: ceramicColors[i % ceramicColors.length],
          roughness: 0.36,
          clearcoat: 0.45,
          clearcoatRoughness: 0.28,
        });
        mesh = new THREE.Mesh(sphereGeo, mat);
        mesh.scale.setScalar(0.95);
        mesh.position.y = -0.05;
      } else {
        // Glossy glass baubles
        const mat = new THREE.MeshPhysicalMaterial({
          color: glassColors[i % glassColors.length],
          roughness: 0.12,
          metalness: 0.08,
          clearcoat: 1.0,
          clearcoatRoughness: 0.06,
        });
        mesh = new THREE.Mesh(sphereGeo, mat);
        mesh.position.y = -0.05;
      }

      mesh.castShadow = true;
      ornGroup.add(mesh);

      const cap = new THREE.Mesh(capGeo, capMat);
      cap.position.y = 0.058;
      ornGroup.add(cap);

      this.treeGroup.add(ornGroup);
    }

    // 5. Sculpted 3D Topper
    this.treeGroup.add(this._buildTopper3D(topper, 2.8));
  }

  _createGiftWrapTexture(boxColor, pattern) {
    const THREE = this.THREE;
    const size = 256;
    const c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    const ctx = c.getContext("2d");

    ctx.fillStyle = boxColor;
    ctx.fillRect(0, 0, size, size);

    if (pattern === "stripes") {
      ctx.save();
      ctx.fillStyle = "rgba(255,255,255,0.22)";
      ctx.translate(size / 2, size / 2);
      ctx.rotate(Math.PI / 5);
      for (let x = -size; x < size; x += 28) {
        ctx.fillRect(x, -size, 11, size * 2);
      }
      ctx.restore();
    } else if (pattern === "polka") {
      ctx.fillStyle = "rgba(255,255,255,0.34)";
      for (let y = 16; y < size; y += 36) {
        for (let x = 16; x < size; x += 36) {
          const offsetX = (Math.floor(y / 36) % 2) * 18;
          ctx.beginPath();
          ctx.arc((x + offsetX) % size, y, 5.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else if (pattern === "plaid") {
      ctx.fillStyle = "rgba(255,255,255,0.2)";
      for (let i = 0; i < size; i += 48) {
        ctx.fillRect(i, 0, 12, size);
        ctx.fillRect(0, i, size, 12);
      }
      ctx.fillStyle = "rgba(0,0,0,0.14)";
      for (let i = 24; i < size; i += 48) {
        ctx.fillRect(i, 0, 5, size);
        ctx.fillRect(0, i, size, 5);
      }
    }

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    return tex;
  }

  _buildSingleGift3D(gift, idx) {
    const THREE = this.THREE;
    const group = new THREE.Group();

    const boxColor = sanitizeHexColor(gift.boxColor, "#a83232");
    const ribbonColor = sanitizeHexColor(gift.ribbonColor, "#d6ab4c");
    const pattern = sanitizeEnum(gift.pattern, VALID_PATTERNS, "solid");

    const shapes = ["tall", "flat", "square", "round"];
    const shapeType = gift.shape || shapes[hashStringInt(gift.id || String(idx)) % shapes.length];

    const wrapMat = new THREE.MeshStandardMaterial({
      map: this._createGiftWrapTexture(boxColor, pattern),
      roughness: 0.62,
      metalness: 0.04,
    });
    const ribbonMat = new THREE.MeshPhysicalMaterial({
      color: ribbonColor,
      roughness: 0.34,
      clearcoat: 0.35,
    });

    let topY = 0.4;
    if (shapeType === "round") {
      const r = 0.24;
      const h = 0.3;
      const base = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 28), wrapMat);
      base.position.y = h / 2;
      base.castShadow = true;
      base.receiveShadow = true;
      group.add(base);

      const lid = new THREE.Mesh(new THREE.CylinderGeometry(r + 0.016, r + 0.016, 0.075, 28), wrapMat);
      lid.position.y = h - 0.015;
      lid.castShadow = true;
      group.add(lid);

      const band = new THREE.Mesh(new THREE.CylinderGeometry(r + 0.019, r + 0.019, 0.035, 28), ribbonMat);
      band.position.y = h - 0.015;
      group.add(band);

      const cross1 = new THREE.Mesh(new THREE.BoxGeometry(r * 2.12, h + 0.04, 0.055), ribbonMat);
      cross1.position.y = h / 2 + 0.012;
      group.add(cross1);

      topY = h + 0.025;
    } else {
      let w = 0.42;
      let h = 0.42;
      let d = 0.42;
      if (shapeType === "tall") {
        w = 0.32;
        h = 0.54;
        d = 0.32;
      } else if (shapeType === "flat") {
        w = 0.54;
        h = 0.24;
        d = 0.38;
      }

      const base = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), wrapMat);
      base.position.y = h / 2;
      base.castShadow = true;
      base.receiveShadow = true;
      group.add(base);

      const lidH = Math.min(0.09, h * 0.3);
      const lid = new THREE.Mesh(new THREE.BoxGeometry(w + 0.024, lidH, d + 0.024), wrapMat);
      lid.position.y = h - lidH * 0.42;
      lid.castShadow = true;
      group.add(lid);

      const rw = 0.068;
      const band1 = new THREE.Mesh(new THREE.BoxGeometry(w + 0.032, h + 0.018, rw), ribbonMat);
      band1.position.y = h / 2 + 0.006;
      group.add(band1);

      const band2 = new THREE.Mesh(new THREE.BoxGeometry(rw, h + 0.018, d + 0.032), ribbonMat);
      band2.position.y = h / 2 + 0.006;
      group.add(band2);

      topY = h + lidH * 0.1;
    }

    // Sculpted 3D double-loop bow on top
    const bowLoopGeo = new THREE.TorusGeometry(0.065, 0.02, 10, 20);
    const l1 = new THREE.Mesh(bowLoopGeo, ribbonMat);
    l1.position.set(-0.058, topY + 0.045, 0);
    l1.rotation.set(0.25, 0, 0.48);
    group.add(l1);

    const l2 = l1.clone();
    l2.position.x = 0.058;
    l2.rotation.set(0.25, 0, -0.48);
    group.add(l2);

    const knot = new THREE.Mesh(new THREE.SphereGeometry(0.034, 12, 12), ribbonMat);
    knot.position.set(0, topY + 0.032, 0);
    group.add(knot);

    return group;
  }

  updateGifts(gifts, { interactive = false } = {}) {
    this._disposeGroup(this.giftsGroup);
    this.giftNodes = [];
    this.hoveredNode = null;
    this.interactiveGifts = interactive;

    const list = gifts || [];
    const total = list.length;
    if (!total) return;

    const innerCap = Math.min(total, 10);
    list.forEach((gift, idx) => {
      const group = this._buildSingleGift3D(gift, idx);

      let radius;
      let angle;
      if (idx < innerCap) {
        // Place gifts in an inviting arc around the circular stone plinth
        const step = (Math.PI * 2) / Math.max(innerCap, 6);
        angle = Math.PI * 0.5 + (idx - (innerCap - 1) / 2) * step;
        radius = 1.38 + (idx % 2) * 0.11;
      } else {
        const outerIdx = idx - innerCap;
        const outerTotal = Math.max(1, total - innerCap);
        angle = (outerIdx / outerTotal) * Math.PI * 2 + 0.35;
        radius = 1.64 + (outerIdx % 2) * 0.09;
      }

      group.position.set(Math.cos(angle) * radius, 0, Math.sin(angle) * radius);
      group.rotation.y = -angle + Math.PI * 0.5 + ((idx % 3) - 1) * 0.22;

      const node = {
        group,
        gift,
        baseY: 0,
        hoverLift: 0,
        rattleTime: 0,
      };
      group.traverse((child) => {
        if (child.isMesh) child.userData.giftNode = node;
      });

      this.giftsGroup.add(group);
      this.giftNodes.push(node);
    });
  }

  rattleGiftById(giftId) {
    const node = this.giftNodes.find((n) => n.gift.id === giftId);
    if (node) node.rattleTime = 0.55;
  }

  setDrawerOffset(drawerOpen) {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const aspect = w / Math.max(1, h);
    const isDesktop = w >= 820;

    // Exact projection distance so the 2.04-radius plinth + gifts fit horizontally on narrow screens
    // AND the full 3.7-unit tall tree + topper + plinth sit cleanly between top text and bottom dock
    const tanHalfFov = Math.tan((Math.PI / 180) * (this.camera.fov * 0.5));
    const minDistForWidth = 2.24 / (tanHalfFov * Math.max(0.38, aspect));
    const baseDist = isDesktop ? Math.max(10.6, minDistForWidth) : Math.max(11.4, minDistForWidth);

    if (drawerOpen) {
      if (isDesktop) {
        // Shift viewport center right by ~half the 396px drawer so the 3D tree sits squarely on the left half
        this.targetViewOffsetX = 205;
        this.targetViewOffsetY = 0;
        this.targetDistance = Math.max(9.2, minDistForWidth * 1.15);
      } else {
        // Mobile bottom sheet (~62vh): shift 3D tree cleanly up into the upper open viewport
        this.targetViewOffsetX = 0;
        this.targetViewOffsetY = h * 0.29;
        this.targetDistance = baseDist * 1.12;
      }
    } else {
      this.targetViewOffsetX = 0;
      this.targetViewOffsetY = isDesktop ? 8 : 6;
      this.targetDistance = baseDist;
    }
  }

  handleResize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
    this.setDrawerOffset(Boolean(state.openDrawer));
  }

  _updatePointer(clientX, clientY) {
    const rect = this.canvas.getBoundingClientRect();
    this.pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
  }

  _pickGift() {
    if (!this.interactiveGifts || !this.giftNodes.length) return null;
    this.raycaster.setFromCamera(this.pointerNdc, this.camera);
    const hits = this.raycaster.intersectObjects(this.giftsGroup.children, true);
    for (const hit of hits) {
      if (hit.object?.userData?.giftNode) {
        return hit.object.userData.giftNode;
      }
    }
    return null;
  }

  _bindInteractions() {
    const el = this.canvas;

    el.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      this.isDragging = true;
      this.dragMoved = 0;
      this.lastPointer = { x: e.clientX, y: e.clientY };
      this._updatePointer(e.clientX, e.clientY);
      el.setPointerCapture?.(e.pointerId);
    });

    el.addEventListener("pointermove", (e) => {
      this._updatePointer(e.clientX, e.clientY);

      if (this.isDragging) {
        const dx = e.clientX - this.lastPointer.x;
        const dy = e.clientY - this.lastPointer.y;
        this.dragMoved += Math.hypot(dx, dy);
        this.lastPointer = { x: e.clientX, y: e.clientY };

        this.targetAzimuth -= dx * 0.0085;
        this.targetPolar = Math.max(0.75, Math.min(1.48, this.targetPolar - dy * 0.0055));

        if (!this.hasInteracted && this.dragMoved > 10) {
          this.hasInteracted = true;
          document.getElementById("drag-hint")?.classList.add("faded");
        }
        if (this.hoveredNode) {
          this.hoveredNode = null;
          this.onGiftHover?.(null, 0, 0);
        }
        return;
      }

      const picked = this._pickGift();
      if (picked !== this.hoveredNode) {
        this.hoveredNode = picked;
        el.classList.toggle("hovering-gift", Boolean(picked));
      }
      if (picked) {
        this.onGiftHover?.(picked.gift, e.clientX, e.clientY);
      } else {
        this.onGiftHover?.(null, 0, 0);
      }
    });

    const endDrag = (e) => {
      if (!this.isDragging) return;
      this.isDragging = false;
      el.releasePointerCapture?.(e.pointerId);

      if (this.dragMoved < 7 && this.interactiveGifts) {
        this._updatePointer(e.clientX, e.clientY);
        const picked = this._pickGift();
        if (picked) {
          this.onGiftClick?.(picked.gift);
        }
      }
    };

    el.addEventListener("pointerup", endDrag);
    el.addEventListener("pointercancel", endDrag);
    el.addEventListener("pointerleave", () => {
      this.hoveredNode = null;
      el.classList.remove("hovering-gift");
      this.onGiftHover?.(null, 0, 0);
    });

    window.addEventListener("resize", () => this.handleResize());
  }

  _animate() {
    if (this.disposed) return;
    requestAnimationFrame(() => this._animate());

    const dt = Math.min(0.05, this.clock.getDelta());
    const elapsed = this.clock.elapsedTime;

    // Gentle idle turntable motion when not dragging
    if (!this.isDragging) {
      this.targetAzimuth += dt * 0.14;
    }

    // Smooth camera spring damping
    const damp = 1 - Math.exp(-7.5 * dt);
    this.azimuth += (this.targetAzimuth - this.azimuth) * damp;
    this.polar += (this.targetPolar - this.polar) * damp;
    this.distance += (this.targetDistance - this.distance) * damp;
    this.viewOffsetX += (this.targetViewOffsetX - this.viewOffsetX) * damp;
    this.viewOffsetY += (this.targetViewOffsetY - this.viewOffsetY) * damp;

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    if (Math.abs(this.viewOffsetX) > 0.25 || Math.abs(this.viewOffsetY) > 0.25) {
      this.camera.setViewOffset(vw, vh, this.viewOffsetX, this.viewOffsetY, vw, vh);
    } else {
      this.camera.clearViewOffset();
    }

    const sinP = Math.sin(this.polar);
    this.camera.position.set(
      this.distance * sinP * Math.sin(this.azimuth),
      this.focusY + this.distance * Math.cos(this.polar),
      this.distance * sinP * Math.cos(this.azimuth)
    );
    this.camera.lookAt(0, this.focusY, 0);

    // Subtle living shimmer on tree bulbs
    for (let i = 0; i < this.bulbMeshes.length; i++) {
      const b = this.bulbMeshes[i];
      b.material.emissiveIntensity = 1.15 + 0.42 * Math.sin(elapsed * 2.1 + b.userData.phase);
    }

    // Hover lift & locked rattle animation on 3D gifts
    for (let i = 0; i < this.giftNodes.length; i++) {
      const node = this.giftNodes[i];
      const targetLift = node === this.hoveredNode ? 0.1 : 0;
      node.hoverLift += (targetLift - node.hoverLift) * damp;
      node.group.position.y = node.baseY + node.hoverLift;

      if (node.rattleTime > 0) {
        node.rattleTime = Math.max(0, node.rattleTime - dt);
        const w = Math.sin(node.rattleTime * 42) * 0.14 * (node.rattleTime / 0.55);
        node.group.rotation.z = w;
      } else if (node.group.rotation.z !== 0) {
        node.group.rotation.z = 0;
      }
    }

    this.renderer.render(this.scene, this.camera);
  }
}

async function init3DStage() {
  const canvas = document.getElementById("scene-canvas");
  if (!canvas) return null;

  const cdnUrls = [
    "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js",
    "https://unpkg.com/three@0.170.0/build/three.module.js",
  ];

  let THREE = null;
  for (const url of cdnUrls) {
    try {
      THREE = await import(url);
      if (THREE && THREE.WebGLRenderer) break;
    } catch (_) {}
  }

  if (!THREE) {
    console.warn("Three.js CDN unavailable; showing static fallback.");
    document.getElementById("stage-fallback")?.classList.remove("hidden");
    return null;
  }

  try {
    const tooltip = document.getElementById("gift-hover-tooltip");
    return new TreeStage3D(THREE, canvas, {
      onGiftHover: (gift, x, y) => {
        if (!tooltip) return;
        if (!gift || state.activeView !== "tree") {
          tooltip.classList.add("hidden");
          return;
        }
        const unlocked = isTreeCurrentlyUnlocked();
        tooltip.textContent = `${gift.senderName || t("common.anonymous")} · ${
          unlocked ? t("giftsDrawer.unlockedStatus") : t("giftsDrawer.lockedStatus")
        }`;
        tooltip.style.left = `${x}px`;
        tooltip.style.top = `${y}px`;
        tooltip.classList.remove("hidden");
      },
      onGiftClick: (gift) => {
        if (state.activeView !== "tree") return;
        handleGiftClick(gift);
      },
    });
  } catch (err) {
    console.error("WebGL init error:", err);
    return null;
  }
}

/* ============================================================================
 * 2D Gift SVG Renderer (for Gift Composer Preview, List Drawer & Unwrap Modal)
 * ========================================================================== */

let svgUidCounter = 0;

function buildGiftSVG(options) {
  const pattern = sanitizeEnum(options.pattern, VALID_PATTERNS, "solid");
  const boxColor = sanitizeHexColor(options.boxColor, "#a83232");
  const ribbonColor = sanitizeHexColor(options.ribbonColor, "#d6ab4c");
  svgUidCounter += 1;
  const uid = `gift_${svgUidCounter}`;

  let patternDefs = "";
  let patternOverlay = "";

  if (pattern === "stripes") {
    patternDefs = `
      <pattern id="${uid}_pat" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
        <rect width="5" height="12" fill="rgba(255,255,255,0.24)" />
      </pattern>`;
    patternOverlay = `<rect x="16" y="42" width="68" height="48" rx="6" fill="url(#${uid}_pat)" />`;
  } else if (pattern === "polka") {
    patternDefs = `
      <pattern id="${uid}_pat" width="14" height="14" patternUnits="userSpaceOnUse">
        <circle cx="4" cy="4" r="2.2" fill="rgba(255,255,255,0.36)" />
        <circle cx="11" cy="11" r="2.2" fill="rgba(255,255,255,0.36)" />
      </pattern>`;
    patternOverlay = `<rect x="16" y="42" width="68" height="48" rx="6" fill="url(#${uid}_pat)" />`;
  } else if (pattern === "plaid") {
    patternDefs = `
      <pattern id="${uid}_pat" width="16" height="16" patternUnits="userSpaceOnUse">
        <rect x="0" y="0" width="16" height="4" fill="rgba(255,255,255,0.24)" />
        <rect x="0" y="0" width="4" height="16" fill="rgba(255,255,255,0.24)" />
        <rect x="8" y="0" width="2" height="16" fill="rgba(0,0,0,0.14)" />
        <rect x="0" y="8" width="16" height="2" fill="rgba(0,0,0,0.14)" />
      </pattern>`;
    patternOverlay = `<rect x="16" y="42" width="68" height="48" rx="6" fill="url(#${uid}_pat)" />`;
  }

  return `
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        ${patternDefs}
        <linearGradient id="${uid}_shade" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="0.18" />
          <stop offset="65%" stop-color="#000000" stop-opacity="0" />
          <stop offset="100%" stop-color="#000000" stop-opacity="0.18" />
        </linearGradient>
      </defs>
      <ellipse cx="50" cy="92" rx="32" ry="4.5" fill="rgba(26,29,26,0.16)" />
      <g class="gift-svg-base">
        <rect x="16" y="42" width="68" height="48" rx="6" fill="${boxColor}" />
        ${patternOverlay}
        <rect x="16" y="42" width="68" height="48" rx="6" fill="url(#${uid}_shade)" />
        <rect x="44" y="42" width="12" height="48" fill="${ribbonColor}" />
        <rect x="16" y="42" width="68" height="4" fill="rgba(0,0,0,0.14)" />
      </g>
      <g class="gift-svg-lid">
        <rect x="12" y="29" width="76" height="16" rx="4.5" fill="${boxColor}" />
        <rect x="12" y="29" width="76" height="16" rx="4.5" fill="url(#${uid}_shade)" />
        <rect x="44" y="29" width="12" height="16" fill="${ribbonColor}" />
        <path d="M49,30 C35,11 21,17 28,28 C33,32 42,31 49,30 Z"
          fill="${ribbonColor}" stroke="rgba(0,0,0,0.14)" stroke-width="1" />
        <path d="M51,30 C65,11 79,17 72,28 C67,32 58,31 51,30 Z"
          fill="${ribbonColor}" stroke="rgba(0,0,0,0.14)" stroke-width="1" />
        <rect x="44.5" y="24" width="11" height="8" rx="3.5" fill="${ribbonColor}" stroke="rgba(0,0,0,0.16)" stroke-width="1" />
      </g>
    </svg>`;
}

/* ============================================================================
 * Data Stores: Firebase Firestore (v10+ Modular CDN) & Local Demo Mode
 * ========================================================================== */

function createDemoSeedData() {
  const now = Date.now();
  return {
    trees: {
      "DEMO-2026": {
        publicCode: "DEMO-2026",
        displayName: "Elijah",
        treeStyle: "classic-pine",
        lightScheme: "warm-gold",
        ornamentStyle: "baubles",
        ornamentCount: 16,
        topper: "gold-star",
        ownerUnlocked: false,
        createdAtMs: now - 86400000 * 2,
      },
    },
    ownerTokens: {},
    ownerLookup: {},
    gifts: {
      "DEMO-2026": [
        {
          id: "demo-g1",
          senderName: "Sarah",
          pattern: "plaid",
          boxColor: "#a83232",
          ribbonColor: "#d6ab4c",
          createdAtMs: now - 72000000,
        },
        {
          id: "demo-g2",
          senderName: "David",
          pattern: "stripes",
          boxColor: "#b7c4b5",
          ribbonColor: "#f7f5f0",
          createdAtMs: now - 54000000,
        },
        {
          id: "demo-g3",
          senderName: "Grace",
          pattern: "polka",
          boxColor: "#283a5c",
          ribbonColor: "#d6ab4c",
          createdAtMs: now - 36000000,
        },
        {
          id: "demo-g4",
          senderName: "Anonymous",
          pattern: "solid",
          boxColor: "#f1ede4",
          ribbonColor: "#a83232",
          createdAtMs: now - 14000000,
        },
      ],
    },
    giftMessages: {
      "DEMO-2026": {
        "demo-g1": {
          message: "Wishing you a joyful Christmas filled with laughter, warm tea, and big wins in the new year! So grateful for our friendship.",
          createdAtMs: now - 72000000,
        },
        "demo-g2": {
          message: "Merry Christmas bro! Thanks for always showing up and pushing everyone around you to build cool things. 2027 is going to be huge!",
          createdAtMs: now - 54000000,
        },
        "demo-g3": {
          message: "May your holiday sparkle just like this tree! Remember to take a real break and enjoy the celebrations.",
          createdAtMs: now - 36000000,
        },
        "demo-g4": {
          message: "Secret admirer note: your energy made this year so much brighter. Merry Christmas!",
          createdAtMs: now - 14000000,
        },
      },
    },
  };
}

class LocalDemoStore {
  constructor() {
    this.storageKey = "treedrop_demo_db_v1";
    this.listeners = { tree: new Map(), gifts: new Map() };
    this.readyPromise = this._ensureSeeded();
  }

  async _ensureSeeded() {
    let db = this._read();
    if (!db || !db.trees) {
      db = createDemoSeedData();
      const demoOwnerCode = "DEMO2026";
      const tokenHash = await sha256Hex(`DEMO-2026:${demoOwnerCode}`);
      const globalHash = await sha256Hex(`treedrop:${demoOwnerCode}`);
      db.ownerTokens["DEMO-2026"] = tokenHash;
      db.ownerLookup[globalHash] = "DEMO-2026";
      this._write(db);
    }
  }

  _read() {
    try {
      const raw = localStorage.getItem(this.storageKey);
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      return null;
    }
  }

  _write(db) {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(db));
    } catch (_) {}
  }

  _emitTree(treeCode) {
    const db = this._read();
    const tree = db?.trees?.[treeCode] || null;
    this.listeners.tree.get(treeCode)?.forEach((cb) => cb(tree));
  }

  _emitGifts(treeCode) {
    const db = this._read();
    const list = (db?.gifts?.[treeCode] || []).slice().sort((a, b) => a.createdAtMs - b.createdAtMs);
    this.listeners.gifts.get(treeCode)?.forEach((cb) => cb(list));
  }

  async getTree(treeCode) {
    await this.readyPromise;
    return this._read()?.trees?.[treeCode] || null;
  }

  async createAuthTree(treeData, uid) {
    await this.readyPromise;
    const db = this._read();
    const code = treeData.publicCode;
    if (db.trees[code]) throw new Error("TREE_EXISTS");
    const now = Date.now();
    db.trees[code] = { ...treeData, ownerUid: uid, ownerUnlocked: false, createdAtMs: now };
    db.userTrees = db.userTrees || {};
    db.userTrees[uid] = db.userTrees[uid] || [];
    db.userTrees[uid].unshift({ publicCode: code, displayName: treeData.displayName, createdAtMs: now });
    db.gifts[code] = [];
    db.giftMessages[code] = {};
    this._write(db);
    return { publicCode: code };
  }

  async getUserTrees(uid) {
    await this.readyPromise;
    return (this._read()?.userTrees?.[uid] || []).slice();
  }

  async signUpOrSignIn(email, password) {
    await this.readyPromise;
    const db = this._read();
    db.demoUsers = db.demoUsers || {};
    const normEmail = email.trim().toLowerCase();
    const pwHash = await sha256Hex(`demo-pw:${normEmail}:${password}`);
    const existing = db.demoUsers[normEmail];
    if (existing) {
      if (existing.pwHash !== pwHash) {
        const err = new Error("Wrong password");
        err.code = "auth/wrong-password";
        throw err;
      }
      return { uid: existing.uid, email: normEmail };
    }
    const uid = `demo_uid_${await sha256Hex(normEmail)}`.slice(0, 28);
    db.demoUsers[normEmail] = { uid, email: normEmail, pwHash };
    this._write(db);
    return { uid, email: normEmail };
  }

  async signInEmail(email, password) {
    await this.readyPromise;
    const db = this._read();
    const normEmail = email.trim().toLowerCase();
    const existing = db?.demoUsers?.[normEmail];
    const pwHash = await sha256Hex(`demo-pw:${normEmail}:${password}`);
    if (!existing || existing.pwHash !== pwHash) {
      const err = new Error("Invalid credentials");
      err.code = "auth/invalid-credential";
      throw err;
    }
    return { uid: existing.uid, email: normEmail };
  }

  async sendPasswordReset(_email) {
    return true;
  }

  async signOutUser() {
    return true;
  }

  async createTree(treeData, ownerCode) {
    await this.readyPromise;
    const db = this._read();
    const code = treeData.publicCode;
    if (db.trees[code]) throw new Error("TREE_EXISTS");
    const tokenHash = await sha256Hex(`${code}:${ownerCode}`);
    const globalHash = await sha256Hex(`treedrop:${ownerCode}`);
    db.trees[code] = { ...treeData, ownerUnlocked: false, createdAtMs: Date.now() };
    db.ownerTokens[code] = tokenHash;
    db.ownerLookup[globalHash] = code;
    db.gifts[code] = [];
    db.giftMessages[code] = {};
    this._write(db);
    return { tokenHash };
  }

  async verifyOwnerCode(treeCode, ownerCode) {
    await this.readyPromise;
    const db = this._read();
    const tokenHash = await sha256Hex(`${treeCode}:${ownerCode}`);
    return db?.ownerTokens?.[treeCode] === tokenHash ? tokenHash : null;
  }

  async lookupByOwnerCode(ownerCode) {
    await this.readyPromise;
    const db = this._read();
    const globalHash = await sha256Hex(`treedrop:${ownerCode}`);
    const publicCode = db?.ownerLookup?.[globalHash];
    if (!publicCode) return null;
    const tokenHash = await sha256Hex(`${publicCode}:${ownerCode}`);
    return { publicCode, tokenHash };
  }

  async toggleOwnerUnlock(tree, unlocked, tokenHash) {
    await this.readyPromise;
    const db = this._read();
    const treeCode = tree.publicCode;
    if (!db?.trees?.[treeCode]) throw new Error("TREE_NOT_FOUND");
    if (!tree.ownerUid && db?.ownerTokens?.[treeCode] !== tokenHash) throw new Error("UNAUTHORIZED");
    db.trees[treeCode].ownerUnlocked = Boolean(unlocked);
    this._write(db);
    this._emitTree(treeCode);
  }

  async addGift(treeCode, giftMeta, messageText) {
    await this.readyPromise;
    const db = this._read();
    if (!db?.trees?.[treeCode]) throw new Error("TREE_NOT_FOUND");
    const giftId = `g_${Date.now()}_${randomFromAlphabet(6)}`;
    const now = Date.now();
    db.gifts[treeCode] = db.gifts[treeCode] || [];
    db.giftMessages[treeCode] = db.giftMessages[treeCode] || {};
    db.gifts[treeCode].push({ id: giftId, ...giftMeta, createdAtMs: now });
    db.giftMessages[treeCode][giftId] = { message: messageText, createdAtMs: now };
    this._write(db);
    this._emitGifts(treeCode);
    return giftId;
  }

  async deleteGift(tree, giftId, tokenHash) {
    await this.readyPromise;
    const db = this._read();
    const treeCode = tree.publicCode;
    if (!tree.ownerUid && db?.ownerTokens?.[treeCode] !== tokenHash) throw new Error("UNAUTHORIZED");
    db.gifts[treeCode] = (db.gifts[treeCode] || []).filter((g) => g.id !== giftId);
    if (db.giftMessages?.[treeCode]) delete db.giftMessages[treeCode][giftId];
    this._write(db);
    this._emitGifts(treeCode);
  }

  async getGiftMessage(treeCode, giftId) {
    await this.readyPromise;
    return this._read()?.giftMessages?.[treeCode]?.[giftId] || null;
  }

  subscribeTree(treeCode, callback) {
    if (!this.listeners.tree.has(treeCode)) this.listeners.tree.set(treeCode, new Set());
    this.listeners.tree.get(treeCode).add(callback);
    this.readyPromise.then(() => this._emitTree(treeCode));
    return () => this.listeners.tree.get(treeCode)?.delete(callback);
  }

  subscribeGifts(treeCode, callback) {
    if (!this.listeners.gifts.has(treeCode)) this.listeners.gifts.set(treeCode, new Set());
    this.listeners.gifts.get(treeCode).add(callback);
    this.readyPromise.then(() => this._emitGifts(treeCode));
    return () => this.listeners.gifts.get(treeCode)?.delete(callback);
  }
}

class FirestoreStore {
  constructor(db, fs, auth, authMod) {
    this.db = db;
    this.fs = fs;
    this.auth = auth;
    this.authMod = authMod;
  }

  _tsToMs(ts) {
    if (!ts) return Date.now();
    if (typeof ts.toMillis === "function") return ts.toMillis();
    if (typeof ts.seconds === "number") return ts.seconds * 1000;
    return Date.now();
  }

  async signUpOrSignIn(email, password) {
    const cleanEmail = email.trim();
    try {
      const cred = await this.authMod.createUserWithEmailAndPassword(this.auth, cleanEmail, password);
      return cred.user;
    } catch (err) {
      if (err?.code === "auth/email-already-in-use") {
        // Existing account — try signing in with the entered password automatically
        const cred = await this.authMod.signInWithEmailAndPassword(this.auth, cleanEmail, password);
        return cred.user;
      }
      throw err;
    }
  }

  async signInEmail(email, password) {
    const cred = await this.authMod.signInWithEmailAndPassword(this.auth, email.trim(), password);
    return cred.user;
  }

  async sendPasswordReset(email) {
    await this.authMod.sendPasswordResetEmail(this.auth, email.trim());
  }

  async signOutUser() {
    await this.authMod.signOut(this.auth);
  }

  async getTree(treeCode) {
    if (!isValidTreeCode(treeCode)) return null;
    try {
      const snap = await this.fs.getDoc(this.fs.doc(this.db, "trees", treeCode));
      if (!snap.exists()) return null;
      const d = snap.data();
      return { ...d, createdAtMs: this._tsToMs(d.createdAt) };
    } catch (err) {
      if (err?.code === "permission-denied") return null;
      throw err;
    }
  }

  // New Auth Tree Create: exact 2-op batch matching updated firestore.rules
  async createAuthTree(treeData, uid) {
    const { doc, writeBatch, serverTimestamp } = this.fs;
    const code = treeData.publicCode;
    const batch = writeBatch(this.db);

    batch.set(doc(this.db, "trees", code), {
      publicCode: code,
      displayName: treeData.displayName,
      treeStyle: treeData.treeStyle,
      lightScheme: treeData.lightScheme,
      ornamentStyle: treeData.ornamentStyle,
      ornamentCount: treeData.ornamentCount,
      topper: treeData.topper,
      ownerUnlocked: false,
      createdAt: serverTimestamp(),
      ownerUid: uid,
    });

    batch.set(doc(this.db, "users", uid, "trees", code), {
      publicCode: code,
      displayName: treeData.displayName,
      createdAt: serverTimestamp(),
    });

    await batch.commit();
    return { publicCode: code };
  }

  async getUserTrees(uid) {
    const { query, collection, orderBy, getDocs } = this.fs;
    const q = query(collection(this.db, "users", uid, "trees"), orderBy("createdAt", "desc"));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        publicCode: data.publicCode,
        displayName: data.displayName,
        createdAtMs: this._tsToMs(data.createdAt),
      };
    });
  }

  // Legacy Owner Code verification (preserves existing live trees!)
  async verifyOwnerCode(treeCode, ownerCode) {
    if (!isValidTreeCode(treeCode)) return null;
    const tokenHash = await sha256Hex(`${treeCode}:${ownerCode}`);
    try {
      const snap = await this.fs.getDoc(this.fs.doc(this.db, "trees", treeCode, "ownerTokens", tokenHash));
      return snap.exists() ? tokenHash : null;
    } catch (_) {
      return null;
    }
  }

  async lookupByOwnerCode(ownerCode) {
    const globalHash = await sha256Hex(`treedrop:${ownerCode}`);
    try {
      const snap = await this.fs.getDoc(this.fs.doc(this.db, "ownerLookup", globalHash));
      if (!snap.exists()) return null;
      const publicCode = snap.data()?.publicCode;
      if (!isValidTreeCode(publicCode)) return null;
      const tokenHash = await this.verifyOwnerCode(publicCode, ownerCode);
      return tokenHash ? { publicCode, tokenHash } : null;
    } catch (_) {
      return null;
    }
  }

  async toggleOwnerUnlock(tree, unlocked, tokenHash) {
    const { doc, updateDoc, writeBatch, serverTimestamp } = this.fs;
    const treeCode = tree.publicCode;

    if (tree.ownerUid) {
      await updateDoc(doc(this.db, "trees", treeCode), { ownerUnlocked: Boolean(unlocked) });
      return;
    }

    // Legacy 2-op batch proof
    const batch = writeBatch(this.db);
    batch.set(doc(this.db, "trees", treeCode, "private", "lastAuth"), {
      tokenHash,
      action: "toggle_unlock",
      target: treeCode,
      actionAt: serverTimestamp(),
    });
    batch.update(doc(this.db, "trees", treeCode), { ownerUnlocked: Boolean(unlocked) });
    await batch.commit();
  }

  async addGift(treeCode, giftMeta, messageText) {
    const { doc, collection, writeBatch, serverTimestamp } = this.fs;
    const giftRef = doc(collection(this.db, "trees", treeCode, "gifts"));
    const msgRef = doc(this.db, "trees", treeCode, "giftMessages", giftRef.id);
    const batch = writeBatch(this.db);

    batch.set(giftRef, {
      senderName: giftMeta.senderName,
      pattern: giftMeta.pattern,
      boxColor: giftMeta.boxColor,
      ribbonColor: giftMeta.ribbonColor,
      createdAt: serverTimestamp(),
    });
    batch.set(msgRef, { message: messageText, createdAt: serverTimestamp() });

    await batch.commit();
    return giftRef.id;
  }

  async deleteGift(tree, giftId, tokenHash) {
    const { doc, writeBatch, serverTimestamp } = this.fs;
    const treeCode = tree.publicCode;
    const batch = writeBatch(this.db);

    if (!tree.ownerUid) {
      // Legacy 3-op batch proof
      batch.set(doc(this.db, "trees", treeCode, "private", "lastAuth"), {
        tokenHash,
        action: "delete_gift",
        target: giftId,
        actionAt: serverTimestamp(),
      });
    }

    batch.delete(doc(this.db, "trees", treeCode, "gifts", giftId));
    batch.delete(doc(this.db, "trees", treeCode, "giftMessages", giftId));
    await batch.commit();
  }

  async getGiftMessage(treeCode, giftId) {
    const snap = await this.fs.getDoc(this.fs.doc(this.db, "trees", treeCode, "giftMessages", giftId));
    if (!snap.exists()) return null;
    const d = snap.data();
    return { message: d.message, createdAtMs: this._tsToMs(d.createdAt) };
  }

  subscribeTree(treeCode, callback) {
    return this.fs.onSnapshot(
      this.fs.doc(this.db, "trees", treeCode),
      (snap) => {
        if (!snap.exists()) {
          callback(null);
          return;
        }
        const d = snap.data();
        callback({ ...d, createdAtMs: this._tsToMs(d.createdAt) });
      },
      () => callback(null)
    );
  }

  subscribeGifts(treeCode, callback) {
    const q = this.fs.query(
      this.fs.collection(this.db, "trees", treeCode, "gifts"),
      this.fs.orderBy("createdAt", "asc")
    );
    return this.fs.onSnapshot(
      q,
      (snap) => {
        callback(
          snap.docs.map((d) => {
            const data = d.data();
            return {
              id: d.id,
              senderName: data.senderName,
              pattern: data.pattern,
              boxColor: data.boxColor,
              ribbonColor: data.ribbonColor,
              createdAtMs: this._tsToMs(data.createdAt),
            };
          })
        );
      },
      () => callback([])
    );
  }
}

async function initDataStore() {
  if (isFirebaseConfigured()) {
    try {
      const [appMod, fsMod, authMod] = await Promise.all([
        import("https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js"),
        import("https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js"),
        import("https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js"),
      ]);
      const app = appMod.initializeApp(firebaseConfig);
      const db = fsMod.getFirestore(app);
      const auth = authMod.getAuth(app);
      state.store = new FirestoreStore(db, fsMod, auth, authMod);
      state.isDemoMode = false;

      // Observe Firebase Auth state & wait briefly for initial persisted session
      await new Promise((resolve) => {
        let settled = false;
        const done = () => {
          if (!settled) {
            settled = true;
            resolve();
          }
        };
        setTimeout(done, 1500);
        authMod.onAuthStateChanged(auth, (user) => {
          state.authUser = user ? { uid: user.uid, email: user.email || "" } : null;
          syncAuthUi();
          done();
        });
      });
      return;
    } catch (err) {
      console.error("Firebase init failed, using Local Demo Mode:", err);
    }
  }

  state.store = new LocalDemoStore();
  state.isDemoMode = true;
  document.getElementById("btn-demo-chip")?.classList.remove("hidden");
}

function isCurrentUserTreeOwner(tree = state.currentTree) {
  if (!tree) return false;
  if (tree.ownerUid) {
    return Boolean(state.authUser && state.authUser.uid === tree.ownerUid);
  }
  return Boolean(getOwnerTokenHash(tree.publicCode));
}

function formatAuthError(err) {
  const code = err?.code || "";
  if (code === "auth/invalid-email") return "Please enter a valid email address.";
  if (code === "auth/weak-password") return "Password must be at least 6 characters.";
  if (code === "auth/wrong-password" || code === "auth/invalid-credential") {
    return "Incorrect email or password.";
  }
  if (code === "auth/user-not-found") return "No account found with that email.";
  if (code === "auth/too-many-requests") return "Too many attempts. Please wait a minute and try again.";
  if (code === "auth/operation-not-allowed") {
    return "Email/Password sign-in is not enabled yet in Firebase Authentication.";
  }
  return err?.message || t("toast.errorGeneric");
}

function syncAuthUi() {
  const signedInBar = document.getElementById("builder-signed-in-bar");
  const signedInEmail = document.getElementById("builder-signed-in-email");
  const credsGroup = document.getElementById("builder-credentials-group");

  if (state.authUser) {
    signedInBar?.classList.remove("hidden");
    credsGroup?.classList.add("hidden");
    if (signedInEmail) signedInEmail.textContent = state.authUser.email || "Signed in";
  } else {
    signedInBar?.classList.add("hidden");
    credsGroup?.classList.remove("hidden");
  }

  if (state.currentTree) {
    renderTreeHud();
    renderGiftsListDrawer();
    updateCountdownUI();
  }
}

function resetPasswordVisibility(container) {
  const root = container || document;
  root.querySelectorAll(".pw-eye-btn[data-toggle-pw]").forEach((btn) => {
    const input = document.getElementById(btn.dataset.togglePw);
    if (input) input.type = "password";
    btn.setAttribute("aria-pressed", "false");
    btn.setAttribute("aria-label", "Show password");
    btn.querySelector(".icon-eye-open")?.classList.remove("hidden");
    btn.querySelector(".icon-eye-closed")?.classList.add("hidden");
  });
}

/* ============================================================================
 * Toast, Clipboard, Drawer & Modal Helpers
 * ========================================================================== */

function showToast(message, type = "info") {
  const container = document.getElementById("toast-container");
  if (!container) return;
  const el = document.createElement("div");
  el.className = `toast ${type}`;
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => {
    el.style.opacity = "0";
    el.style.transform = "translateY(8px)";
    el.style.transition = "opacity 0.22s ease, transform 0.22s ease";
    setTimeout(() => el.remove(), 240);
  }, 2600);
}

async function copyText(text, successMsg) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    if (successMsg) showToast(successMsg, "success");
    return true;
  } catch (_) {
    showToast(t("toast.errorGeneric"), "error");
    return false;
  }
}

function openDrawer(drawerId) {
  closeAllDrawers(false);
  const el = document.getElementById(drawerId);
  if (!el) return;
  el.classList.remove("hidden");
  state.openDrawer = drawerId;

  // Hide floating stage overlays while a side/bottom drawer is open so the 3D tree breathes
  document.getElementById("overlay-landing")?.classList.add("dimmed");
  document.getElementById("overlay-tree")?.classList.add("dimmed");
  document.getElementById("drag-hint")?.classList.add("faded");

  state.stage3d?.setDrawerOffset(true);
}

function closeAllDrawers(restoreCamera = true) {
  ["drawer-builder", "drawer-leave-gift", "drawer-gifts-list"].forEach((id) => {
    document.getElementById(id)?.classList.add("hidden");
  });
  state.openDrawer = null;

  document.getElementById("overlay-landing")?.classList.remove("dimmed");
  document.getElementById("overlay-tree")?.classList.remove("dimmed");

  if (restoreCamera) {
    state.stage3d?.setDrawerOffset(false);
  }
}

function openModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.remove("hidden");
  const focusTarget = el.querySelector("input:not([disabled]), textarea, button.btn-pine");
  if (focusTarget) setTimeout(() => focusTarget.focus(), 40);
}

function closeModal(id) {
  document.getElementById(id)?.classList.add("hidden");
}

function closeAllModals() {
  document.querySelectorAll(".modal-backdrop").forEach((m) => m.classList.add("hidden"));
}

/* ============================================================================
 * Routing & View Switching
 * ========================================================================== */

function getTreeUrl(publicCode) {
  const url = new URL(window.location.href);
  url.search = "";
  url.hash = "";
  url.searchParams.set("tree", publicCode);
  return url.toString();
}

function navigateToLanding(pushHistory = true) {
  cleanupTreeSubscriptions();
  closeAllDrawers(false);
  state.activeView = "landing";
  state.currentTree = null;
  state.currentGifts = [];
  state.moderationMode = false;
  state.localPreviewUnlock = false;
  state.urlPreviewUnlock = false;

  if (pushHistory) {
    const url = new URL(window.location.href);
    url.searchParams.delete("tree");
    url.searchParams.delete("preview");
    history.pushState({}, "", url.pathname + url.search);
  }

  document.title = `${CONFIG.appName} — ${t("landing.title")}`;
  document.getElementById("overlay-landing")?.classList.remove("hidden");
  document.getElementById("overlay-tree")?.classList.add("hidden");

  // Render landing showcase 3D tree + curated sample 3D gifts
  state.stage3d?.updateTree(state.builder);
  state.stage3d?.updateGifts(LANDING_SAMPLE_GIFTS, { interactive: false });
  state.stage3d?.setDrawerOffset(false);
}

function openBuilderDrawer() {
  // Show live builder 3D tree with curated sample gifts for scale
  state.stage3d?.updateTree(state.builder);
  state.stage3d?.updateGifts(LANDING_SAMPLE_GIFTS, { interactive: false });
  updateBuilderLabels();
  syncAuthUi();
  document.getElementById("builder-auth-error-row")?.classList.add("hidden");
  document.getElementById("builder-name-error")?.classList.add("hidden");
  resetPasswordVisibility(document.getElementById("drawer-builder"));
  openDrawer("drawer-builder");
  setTimeout(() => document.getElementById("input-display-name")?.focus(), 80);
}

function navigateToTree(publicCode, pushHistory = true) {
  const code = normalizeCode(publicCode);
  closeAllDrawers(false);
  if (pushHistory) {
    const url = new URL(window.location.href);
    url.searchParams.set("tree", code);
    if (state.urlPreviewUnlock) {
      url.searchParams.set("preview", "unlock");
    } else {
      url.searchParams.delete("preview");
    }
    history.pushState({ tree: code }, "", url.pathname + url.search);
  }
  loadTreeView(code);
}

function routeFromCurrentUrl() {
  const params = new URLSearchParams(window.location.search);
  state.urlPreviewUnlock = params.get("preview") === "unlock";
  const treeCode = params.get("tree");
  if (treeCode && treeCode.trim()) {
    loadTreeView(normalizeCode(treeCode));
  } else {
    navigateToLanding(false);
  }
}

/* ============================================================================
 * December 25 Unlock Logic & Live Countdown
 * ========================================================================== */

function getUnlockTimestampMs() {
  const ms = new Date(CONFIG.unlockDate).getTime();
  return Number.isFinite(ms) ? ms : new Date("2026-12-25T00:00:00").getTime();
}

function isChristmasArrivedLocal() {
  return Date.now() >= getUnlockTimestampMs();
}

function isTreeCurrentlyUnlocked() {
  if (isChristmasArrivedLocal()) return true;
  if (state.urlPreviewUnlock) return true;
  if (state.localPreviewUnlock) return true;
  if (state.currentTree && state.currentTree.ownerUnlocked === true) return true;
  return false;
}

function getCountdownParts() {
  const diff = Math.max(0, getUnlockTimestampMs() - Date.now());
  const totalSecs = Math.floor(diff / 1000);
  return {
    days: Math.floor(totalSecs / 86400),
    hours: Math.floor((totalSecs % 86400) / 3600),
    mins: Math.floor((totalSecs % 3600) / 60),
    secs: totalSecs % 60,
  };
}

function updateCountdownUI() {
  const cdChip = document.getElementById("countdown-chip");
  const unChip = document.getElementById("unlocked-chip");
  const cdText = document.getElementById("countdown-inline-text");
  const unText = document.getElementById("unlocked-chip-text");

  const christmasReached = isChristmasArrivedLocal();
  const unlocked = isTreeCurrentlyUnlocked();

  if (unlocked) {
    cdChip?.classList.add("hidden");
    unChip?.classList.remove("hidden");
    if (unText) {
      unText.textContent = christmasReached ? t("countdown.unlockedChip") : t("countdown.previewChip");
    }
    return;
  }

  unChip?.classList.add("hidden");
  cdChip?.classList.remove("hidden");

  const { days, hours, mins, secs } = getCountdownParts();
  const pad = (n) => String(n).padStart(2, "0");
  if (cdText) {
    cdText.textContent = t("countdown.inline", { d: days, h: pad(hours), m: pad(mins), s: pad(secs) });
  }

  const lockedModal = document.getElementById("modal-gift-view");
  const inlineCd = document.getElementById("gift-locked-countdown");
  if (lockedModal && !lockedModal.classList.contains("hidden") && inlineCd) {
    inlineCd.textContent = t("unwrap.countdownInline", { d: days, h: pad(hours), m: pad(mins), s: pad(secs) });
  }
}

/* ============================================================================
 * Tree Builder Logic
 * ========================================================================== */

function updateBuilderLabels() {
  const styleLbl = document.getElementById("builder-style-name");
  const topperLbl = document.getElementById("builder-topper-name");
  const lightsLbl = document.getElementById("builder-lights-name");
  const ornLbl = document.getElementById("builder-ornament-name");
  const codeHint = document.getElementById("builder-code-hint");

  const topperKeys = {
    "gold-star": "builder.topper.goldStar",
    "silver-star": "builder.topper.silverStar",
    "red-bow": "builder.topper.redBow",
    "glowing-angel": "builder.topper.glowingAngel",
  };
  const lightKeys = {
    "warm-gold": "builder.lights.warmGold",
    multicolor: "builder.lights.multicolor",
    "icy-blue": "builder.lights.icyBlue",
    crimson: "builder.lights.crimson",
  };

  if (styleLbl) styleLbl.textContent = t(`builder.style.${state.builder.treeStyle}`);
  if (topperLbl) topperLbl.textContent = t(topperKeys[state.builder.topper] || "builder.topper.goldStar");
  if (lightsLbl) lightsLbl.textContent = t(lightKeys[state.builder.lightScheme] || "builder.lights.warmGold");
  if (ornLbl) ornLbl.textContent = t(`builder.ornaments.${state.builder.ornamentStyle}`);
  if (codeHint) codeHint.textContent = buildCandidatePublicCode(state.builder.displayName.trim() || "ELI", 0);
}

function bindRadioGroup(containerId, onSelect) {
  const group = document.getElementById(containerId);
  if (!group) return;
  group.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-value]");
    if (!btn) return;
    group.querySelectorAll("button[data-value]").forEach((b) => {
      const active = b === btn;
      b.classList.toggle("selected", active);
      b.setAttribute("aria-checked", String(active));
    });
    onSelect(btn.dataset.value);
  });
}

async function handleCreateTreeSubmit(e) {
  e.preventDefault();
  const nameInput = document.getElementById("input-display-name");
  const emailInput = document.getElementById("input-builder-email");
  const pwInput = document.getElementById("input-builder-password");
  const confirmInput = document.getElementById("input-builder-confirm");
  const errEl = document.getElementById("builder-name-error");
  const authErrRow = document.getElementById("builder-auth-error-row");
  const authErrEl = document.getElementById("builder-auth-error");
  const builderForgotBtn = document.getElementById("btn-builder-forgot");
  const submitBtn = document.getElementById("btn-create-submit");

  const showAuthErr = (msg, showForgot = false) => {
    if (authErrEl) authErrEl.textContent = msg;
    authErrRow?.classList.remove("hidden");
    builderForgotBtn?.classList.toggle("hidden", !showForgot);
  };

  errEl?.classList.add("hidden");
  authErrRow?.classList.add("hidden");
  builderForgotBtn?.classList.add("hidden");

  const displayName = (nameInput?.value || "").trim().slice(0, CONFIG.maxDisplayNameLength);
  if (!displayName) {
    if (errEl) {
      errEl.textContent = t("builder.nameRequired");
      errEl.classList.remove("hidden");
    }
    nameInput?.focus();
    return;
  }

  let activeUser = state.authUser;
  const emailVal = (emailInput?.value || "").trim();
  const pwVal = pwInput?.value || "";
  const confirmVal = confirmInput?.value || "";

  if (!activeUser) {
    if (!emailVal || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
      showAuthErr("Please enter a valid email address.");
      emailInput?.focus();
      return;
    }
    if (pwVal.length < 6) {
      showAuthErr("Password must be at least 6 characters.");
      pwInput?.focus();
      return;
    }
    if (pwVal !== confirmVal) {
      showAuthErr("Passwords don't match. Please double-check.");
      confirmInput?.focus();
      return;
    }
  }

  const prevLabel = submitBtn.textContent;
  submitBtn.disabled = true;
  submitBtn.textContent = t("builder.creating");

  try {
    if (!activeUser) {
      activeUser = await state.store.signUpOrSignIn(emailVal, pwVal);
      state.authUser = { uid: activeUser.uid, email: activeUser.email || emailVal };
      syncAuthUi();
    }

    let publicCode = "";
    for (let attempt = 0; attempt < 6; attempt++) {
      const candidate = buildCandidatePublicCode(displayName, attempt);
      const existing = await state.store.getTree(candidate);
      if (!existing) {
        publicCode = candidate;
        break;
      }
    }
    if (!publicCode) publicCode = `TREE-${randomFromAlphabet(6)}`;

    const treePayload = {
      publicCode,
      displayName,
      treeStyle: sanitizeEnum(state.builder.treeStyle, VALID_TREE_STYLES, "classic-pine"),
      lightScheme: sanitizeEnum(state.builder.lightScheme, VALID_LIGHT_SCHEMES, "warm-gold"),
      ornamentStyle: sanitizeEnum(state.builder.ornamentStyle, VALID_ORNAMENT_STYLES, "baubles"),
      ornamentCount: clampInt(state.builder.ornamentCount, 4, 24, 14),
      topper: sanitizeEnum(state.builder.topper, VALID_TOPPERS, "gold-star"),
    };

    await state.store.createAuthTree(treePayload, activeUser.uid);

    // Clear password fields from DOM after creation
    if (pwInput) pwInput.value = "";
    if (confirmInput) confirmInput.value = "";

    state.createdResult = {
      publicCode,
      ownerEmail: state.authUser?.email || emailVal,
      displayName,
      url: getTreeUrl(publicCode),
    };

    document.getElementById("created-public-code").textContent = publicCode;
    const ownerEmailEl = document.getElementById("created-owner-email");
    if (ownerEmailEl) ownerEmailEl.textContent = state.createdResult.ownerEmail;

    closeAllDrawers();
    openModal("modal-created");
  } catch (err) {
    console.error("Create tree error:", err);
    if (err?.code === "auth/wrong-password" || err?.code === "auth/invalid-credential") {
      showAuthErr("That email already has an account. Enter its password or reset it.", true);
    } else if (err?.code && String(err.code).startsWith("auth/")) {
      showAuthErr(formatAuthError(err), false);
    } else {
      showToast(t("toast.errorGeneric"), "error");
    }
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = prevLabel;
  }
}

/* ============================================================================
 * Tree View & Real-Time Subscriptions
 * ========================================================================== */

function cleanupTreeSubscriptions() {
  if (typeof state.unsubscribeTree === "function") {
    state.unsubscribeTree();
    state.unsubscribeTree = null;
  }
  if (typeof state.unsubscribeGifts === "function") {
    state.unsubscribeGifts();
    state.unsubscribeGifts = null;
  }
  if (state.countdownTimer) {
    clearInterval(state.countdownTimer);
    state.countdownTimer = null;
  }
}

function loadTreeView(treeCode) {
  cleanupTreeSubscriptions();
  state.activeView = "tree";
  state.currentTree = null;
  state.currentGifts = [];
  state.moderationMode = false;
  state.localPreviewUnlock = false;

  document.getElementById("overlay-landing")?.classList.add("hidden");
  document.getElementById("overlay-tree")?.classList.remove("hidden");
  document.getElementById("tree-loading")?.classList.remove("hidden");
  document.getElementById("tree-not-found")?.classList.add("hidden");
  document.getElementById("tree-hud-top")?.classList.add("hidden");
  document.getElementById("tree-hud-bottom")?.classList.add("hidden");

  if (!isValidTreeCode(treeCode)) {
    document.getElementById("tree-loading")?.classList.add("hidden");
    document.getElementById("tree-not-found")?.classList.remove("hidden");
    return;
  }

  let giftsSubscribed = false;

  state.unsubscribeTree = state.store.subscribeTree(treeCode, (tree) => {
    document.getElementById("tree-loading")?.classList.add("hidden");

    if (!tree) {
      document.getElementById("tree-hud-top")?.classList.add("hidden");
      document.getElementById("tree-hud-bottom")?.classList.add("hidden");
      document.getElementById("tree-not-found")?.classList.remove("hidden");
      return;
    }

    const styleChanged =
      !state.currentTree ||
      state.currentTree.treeStyle !== tree.treeStyle ||
      state.currentTree.lightScheme !== tree.lightScheme ||
      state.currentTree.ornamentStyle !== tree.ornamentStyle ||
      state.currentTree.ornamentCount !== tree.ornamentCount ||
      state.currentTree.topper !== tree.topper;

    state.currentTree = tree;

    document.getElementById("tree-not-found")?.classList.add("hidden");
    document.getElementById("tree-hud-top")?.classList.remove("hidden");
    document.getElementById("tree-hud-bottom")?.classList.remove("hidden");

    document.title = `${t("builder.treeOf", { name: tree.displayName })} — ${CONFIG.appName}`;
    if (styleChanged) {
      state.stage3d?.updateTree(tree);
      state.stage3d?.setDrawerOffset(Boolean(state.openDrawer));
    }

    renderTreeHud();
    renderGiftsListDrawer();
    updateCountdownUI();

    if (!giftsSubscribed) {
      giftsSubscribed = true;
      state.unsubscribeGifts = state.store.subscribeGifts(treeCode, (gifts) => {
        state.currentGifts = gifts;
        state.stage3d?.updateGifts(gifts, { interactive: true });
        renderTreeHud();
        renderGiftsListDrawer();
      });
    }
  });

  state.countdownTimer = setInterval(() => {
    const wasUnlocked = !document.getElementById("unlocked-chip")?.classList.contains("hidden");
    updateCountdownUI();
    if (!wasUnlocked && isTreeCurrentlyUnlocked()) {
      renderGiftsListDrawer();
    }
  }, 1000);
}

function renderTreeHud() {
  const tree = state.currentTree;
  if (!tree) return;

  const heading = document.getElementById("tree-owner-heading");
  const codeEl = document.getElementById("tree-public-code");
  const countEl = document.getElementById("tree-gift-count");
  const ownerBtn = document.getElementById("btn-owner-access");
  const ownerBtnLabel = document.getElementById("owner-btn-label");

  if (heading) heading.textContent = t("builder.treeOf", { name: tree.displayName });
  if (codeEl) codeEl.textContent = tree.publicCode;

  const count = state.currentGifts.length;
  if (countEl) {
    countEl.textContent = count === 1 ? t("tree.giftCountSingle") : t("tree.giftCountPlural", { count });
  }

  const isOwner = isCurrentUserTreeOwner(tree);
  ownerBtn?.classList.toggle("owner-on", isOwner);
  if (ownerBtnLabel) {
    ownerBtnLabel.textContent = isOwner ? t("tree.ownerActiveBtn") : t("tree.imOwner");
  }
}

function renderGiftsListDrawer() {
  const tree = state.currentTree;
  if (!tree) return;

  const listEl = document.getElementById("gifts-list-items");
  const emptyEl = document.getElementById("gifts-list-empty");
  const subEl = document.getElementById("gifts-list-sub");
  const toolbar = document.getElementById("owner-toolbar");
  const modToggle = document.getElementById("toggle-owner-moderate");
  const unlockToggle = document.getElementById("toggle-owner-unlock");
  const unlockDescEl = document.querySelector('[data-i18n="owner.previewUnlockDesc"]');

  const isOwner = isCurrentUserTreeOwner(tree);
  const unlocked = isTreeCurrentlyUnlocked();

  toolbar?.classList.toggle("hidden", !isOwner);
  if (modToggle) modToggle.checked = state.moderationMode;
  if (unlockToggle) {
    unlockToggle.checked = tree.ownerUid
      ? Boolean(state.localPreviewUnlock)
      : Boolean(tree.ownerUnlocked || state.localPreviewUnlock);
  }
  if (unlockDescEl) {
    unlockDescEl.textContent = tree.ownerUid
      ? "Preview and read your gifts privately before Dec 25 (visitors still see them locked)."
      : t("owner.previewUnlockDesc");
  }

  const count = state.currentGifts.length;
  if (subEl) {
    subEl.textContent = count === 1 ? t("tree.giftCountSingle") : t("tree.giftCountPlural", { count });
  }

  if (!listEl || !emptyEl) return;
  listEl.innerHTML = "";

  if (!count) {
    emptyEl.classList.remove("hidden");
    return;
  }
  emptyEl.classList.add("hidden");

  const frag = document.createDocumentFragment();
  state.currentGifts.forEach((gift) => {
    const card = document.createElement("div");
    card.className = "gift-row-card";

    const mainBtn = document.createElement("button");
    mainBtn.type = "button";
    mainBtn.className = "gift-row-main";

    const icon = document.createElement("div");
    icon.className = "gift-row-icon";
    icon.innerHTML = buildGiftSVG(gift);

    const meta = document.createElement("div");
    meta.className = "gift-row-meta";

    const sender = document.createElement("span");
    sender.className = "gift-row-sender";
    sender.textContent = gift.senderName || t("common.anonymous");

    const status = document.createElement("span");
    status.className = "gift-row-status";
    status.textContent = unlocked ? t("giftsDrawer.unlockedStatus") : t("giftsDrawer.lockedStatus");

    meta.appendChild(sender);
    meta.appendChild(status);
    mainBtn.appendChild(icon);
    mainBtn.appendChild(meta);
    mainBtn.addEventListener("click", () => handleGiftClick(gift));
    card.appendChild(mainBtn);

    if (isOwner && state.moderationMode) {
      const del = document.createElement("button");
      del.type = "button";
      del.className = "gift-row-delete";
      del.setAttribute("aria-label", `${t("deleteModal.confirm")}: ${gift.senderName}`);
      del.textContent = "×";
      del.addEventListener("click", () => promptDeleteGift(gift));
      card.appendChild(del);
    }

    frag.appendChild(card);
  });

  listEl.appendChild(frag);
}

/* ============================================================================
 * Gift Inspection & December 25 Unwrap Animation
 * ========================================================================== */

function spawnConfettiBurst() {
  const container = document.getElementById("confetti-burst");
  if (!container) return;
  container.innerHTML = "";
  const colors = ["#d6ab4c", "#a83232", "#1f3a2e", "#38bdf8", "#c9969b", "#f5c542"];
  for (let i = 0; i < 24; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    const angle = (Math.PI * 2 * i) / 24 + (Math.random() - 0.5) * 0.3;
    const dist = 52 + Math.random() * 64;
    piece.style.background = colors[i % colors.length];
    piece.style.setProperty("--tx", `${(Math.cos(angle) * dist).toFixed(1)}px`);
    piece.style.setProperty("--ty", `${(Math.sin(angle) * dist - 12).toFixed(1)}px`);
    piece.style.setProperty("--rot", `${Math.round(Math.random() * 540 - 270)}deg`);
    container.appendChild(piece);
  }
}

async function handleGiftClick(gift) {
  if (!state.currentTree) return;
  const unlocked = isTreeCurrentlyUnlocked();

  const lockedStateEl = document.getElementById("gift-locked-state");
  const unlockedStateEl = document.getElementById("gift-unlocked-state");

  if (!unlocked) {
    state.stage3d?.rattleGiftById(gift.id);
    unlockedStateEl?.classList.add("hidden");
    lockedStateEl?.classList.remove("hidden");

    const boxWrap = document.getElementById("gift-locked-svg");
    const fromHeading = document.getElementById("gift-locked-from");
    if (boxWrap) boxWrap.innerHTML = buildGiftSVG(gift);
    if (fromHeading) {
      fromHeading.textContent = t("unwrap.fromPrefix", {
        sender: gift.senderName || t("common.anonymous"),
      });
    }
    updateCountdownUI();
    openModal("modal-gift-view");
    return;
  }

  // Unlocked: 2-stage unwrap animation
  lockedStateEl?.classList.add("hidden");
  unlockedStateEl?.classList.remove("hidden");

  const boxAnim = document.getElementById("unwrap-box-anim");
  const letterCard = document.getElementById("unwrap-letter-card");
  const senderEl = document.getElementById("gift-view-sender");
  const msgEl = document.getElementById("gift-view-message");
  const noticeEl = document.getElementById("gift-view-notice");
  const dateEl = document.getElementById("gift-view-date");

  letterCard?.classList.add("hidden");
  if (noticeEl) {
    noticeEl.classList.add("hidden");
    noticeEl.textContent = "";
  }
  if (boxAnim) {
    boxAnim.className = "unwrap-box-anim";
    boxAnim.innerHTML = buildGiftSVG(gift);
  }

  openModal("modal-gift-view");
  requestAnimationFrame(() => boxAnim?.classList.add("unwrapping"));

  let messageText = "";
  let noticeText = "";
  let createdAtMs = gift.createdAtMs;

  const messagePromise = state.store
    .getGiftMessage(state.currentTree.publicCode, gift.id)
    .then((docData) => {
      if (docData && typeof docData.message === "string") {
        messageText = docData.message;
        if (docData.createdAtMs) createdAtMs = docData.createdAtMs;
      }
    })
    .catch((err) => {
      if (err?.code === "permission-denied") {
        if (!isChristmasArrivedLocal()) {
          messageText = "Happy Holidays! (Sample unwrap preview)";
          noticeText = t("unwrap.serverLockedPreview");
        } else {
          noticeText = t("unwrap.utcWaitNotice");
        }
      } else {
        noticeText = t("toast.errorGeneric");
      }
    });

  await Promise.all([messagePromise, new Promise((r) => setTimeout(r, 560))]);

  boxAnim?.classList.remove("unwrapping");
  boxAnim?.classList.add("unwrapped");
  spawnConfettiBurst();

  setTimeout(() => {
    if (senderEl) senderEl.textContent = gift.senderName || t("common.anonymous");
    if (msgEl) msgEl.textContent = messageText;
    if (noticeEl && noticeText) {
      noticeEl.textContent = noticeText;
      noticeEl.classList.remove("hidden");
    }
    if (dateEl) {
      const formatted = new Date(createdAtMs).toLocaleDateString(state.lang, {
        month: "short",
        day: "numeric",
      });
      dateEl.textContent = t("unwrap.droppedOn", { date: formatted });
    }
    letterCard?.classList.remove("hidden");
  }, 300);
}

/* ============================================================================
 * Leave a Gift Drawer Flow
 * ========================================================================== */

function initGiftColorSwatches() {
  const boxWrap = document.getElementById("opt-box-color");
  const ribWrap = document.getElementById("opt-ribbon-color");
  if (!boxWrap || !ribWrap) return;

  boxWrap.innerHTML = "";
  BOX_COLORS.forEach((c, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `glaze-dot ${idx === 0 ? "selected" : ""}`;
    btn.style.setProperty("--swatch", c.hex);
    btn.dataset.value = c.hex;
    btn.setAttribute("role", "radio");
    btn.setAttribute("aria-label", c.name);
    btn.setAttribute("aria-checked", String(idx === 0));
    boxWrap.appendChild(btn);
  });

  ribWrap.innerHTML = "";
  RIBBON_COLORS.forEach((c, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `glaze-dot ${idx === 0 ? "selected" : ""}`;
    btn.style.setProperty("--swatch", c.hex);
    btn.dataset.value = c.hex;
    btn.setAttribute("role", "radio");
    btn.setAttribute("aria-label", c.name);
    btn.setAttribute("aria-checked", String(idx === 0));
    ribWrap.appendChild(btn);
  });

  bindRadioGroup("opt-box-color", (hex) => {
    state.giftDraft.boxColor = hex;
    renderGiftComposerPreview();
  });
  bindRadioGroup("opt-ribbon-color", (hex) => {
    state.giftDraft.ribbonColor = hex;
    renderGiftComposerPreview();
  });
  bindRadioGroup("opt-gift-pattern", (pat) => {
    state.giftDraft.pattern = pat;
    renderGiftComposerPreview();
  });
}

function renderGiftComposerPreview() {
  const preview = document.getElementById("gift-builder-preview");
  if (preview) preview.innerHTML = buildGiftSVG(state.giftDraft);
}

function openLeaveGiftDrawer() {
  if (!state.currentTree) return;
  const recipientEl = document.getElementById("gift-modal-recipient");
  const senderInput = document.getElementById("input-sender-name");
  const anonCheck = document.getElementById("check-anonymous");
  const msgInput = document.getElementById("input-gift-message");
  const errEl = document.getElementById("gift-form-error");
  const countEl = document.getElementById("gift-char-count");

  if (recipientEl) recipientEl.textContent = t("giftModal.forTree", { name: state.currentTree.displayName });
  if (senderInput) {
    senderInput.value = "";
    senderInput.disabled = false;
  }
  if (anonCheck) anonCheck.checked = false;
  if (msgInput) msgInput.value = "";
  errEl?.classList.add("hidden");
  if (countEl) {
    countEl.textContent = `0 / ${CONFIG.maxMessageLength}`;
    countEl.classList.remove("near-limit");
  }

  renderGiftComposerPreview();
  openDrawer("drawer-leave-gift");
}

async function submitGift({ alsoWhatsApp = false } = {}) {
  if (!state.currentTree) return;

  const senderInput = document.getElementById("input-sender-name");
  const anonCheck = document.getElementById("check-anonymous");
  const msgInput = document.getElementById("input-gift-message");
  const errEl = document.getElementById("gift-form-error");
  const dropBtn = document.getElementById("btn-drop-gift");
  const waBtn = document.getElementById("btn-drop-and-whatsapp");

  const message = (msgInput?.value || "").trim().slice(0, CONFIG.maxMessageLength);
  if (!message) {
    if (errEl) {
      errEl.textContent = t("giftModal.messageRequired");
      errEl.classList.remove("hidden");
    }
    msgInput?.focus();
    return;
  }
  errEl?.classList.add("hidden");

  const isAnon = Boolean(anonCheck?.checked);
  const rawSender = (senderInput?.value || "").trim().slice(0, CONFIG.maxSenderNameLength);
  const senderName = isAnon || !rawSender ? t("common.anonymous") : rawSender;

  const giftMeta = {
    senderName,
    pattern: sanitizeEnum(state.giftDraft.pattern, VALID_PATTERNS, "solid"),
    boxColor: sanitizeHexColor(state.giftDraft.boxColor, BOX_COLORS[0].hex),
    ribbonColor: sanitizeHexColor(state.giftDraft.ribbonColor, RIBBON_COLORS[0].hex),
  };

  if (dropBtn) dropBtn.disabled = true;
  if (waBtn) waBtn.disabled = true;

  try {
    await state.store.addGift(state.currentTree.publicCode, giftMeta, message);
    closeAllDrawers();

    if (alsoWhatsApp) {
      const url = getTreeUrl(state.currentTree.publicCode);
      const waText = t("share.waGiftDroppedMsg", { app: CONFIG.appName, url });
      window.open(`https://wa.me/?text=${encodeURIComponent(waText)}`, "_blank", "noopener,noreferrer");
    }

    const previewEl = document.getElementById("gift-sent-preview");
    const descEl = document.getElementById("sent-modal-desc");
    if (previewEl) previewEl.innerHTML = buildGiftSVG(giftMeta);
    if (descEl) descEl.textContent = t("sentModal.desc", { name: state.currentTree.displayName });
    openModal("modal-gift-sent");
  } catch (err) {
    console.error("Failed to drop gift:", err);
    showToast(t("toast.errorGeneric"), "error");
  } finally {
    if (dropBtn) dropBtn.disabled = false;
    if (waBtn) waBtn.disabled = false;
  }
}

/* ============================================================================
 * Code Lookup, Owner Access & Delete Flows
 * ========================================================================== */

function extractTreeCodeFromInput(raw) {
  const trimmed = String(raw || "").trim();
  // Allow pasting a full URL like https://treedrop.com/?tree=ELI-2026
  try {
    if (/^https?:\/\//i.test(trimmed)) {
      const u = new URL(trimmed);
      const param = u.searchParams.get("tree");
      if (param) return normalizeCode(param);
    }
  } catch (_) {}
  return normalizeCode(trimmed);
}

function setCodeModalTab(tab) {
  const isSignIn = tab === "signin";
  document.getElementById("form-enter-code")?.classList.toggle("hidden", isSignIn);
  document.getElementById("form-owner-signin-modal")?.classList.toggle("hidden", !isSignIn);
  document.querySelectorAll(".momo-tab[data-code-tab]").forEach((btn) => {
    const active = btn.dataset.codeTab === tab;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", String(active));
  });
  document.getElementById("code-modal-error")?.classList.add("hidden");
  document.getElementById("signin-modal-error")?.classList.add("hidden");
  document.getElementById("owner-trees-picker")?.classList.add("hidden");
  const focusEl = isSignIn
    ? document.getElementById("input-signin-email")
    : document.getElementById("input-access-code");
  if (focusEl && !document.getElementById("modal-code")?.classList.contains("hidden")) {
    setTimeout(() => focusEl.focus(), 20);
  }
}

function openResetPasswordModal(prefillEmail = "") {
  closeAllModals();
  const emailInput = document.getElementById("input-reset-email");
  const errEl = document.getElementById("reset-pw-error");
  const okEl = document.getElementById("reset-pw-success");
  const btn = document.getElementById("btn-send-reset");
  if (emailInput) emailInput.value = prefillEmail.trim();
  errEl?.classList.add("hidden");
  okEl?.classList.add("hidden");
  if (btn) btn.disabled = false;
  openModal("modal-reset-pw");
}

async function handleResetPasswordSubmit(e) {
  e.preventDefault();
  const emailInput = document.getElementById("input-reset-email");
  const errEl = document.getElementById("reset-pw-error");
  const okEl = document.getElementById("reset-pw-success");
  const btn = document.getElementById("btn-send-reset");

  const email = (emailInput?.value || "").trim();
  errEl?.classList.add("hidden");
  okEl?.classList.add("hidden");

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    if (errEl) {
      errEl.textContent = "Please enter a valid email address.";
      errEl.classList.remove("hidden");
    }
    emailInput?.focus();
    return;
  }

  const prevLabel = btn.textContent;
  btn.disabled = true;
  btn.textContent = "Sending...";

  try {
    await state.store.sendPasswordReset(email);
    okEl?.classList.remove("hidden");
    showToast("Password reset link sent!", "success");
  } catch (err) {
    console.error("Reset password failed:", err);
    if (errEl) {
      errEl.textContent = formatAuthError(err);
      errEl.classList.remove("hidden");
    }
  } finally {
    btn.disabled = false;
    btn.textContent = prevLabel;
  }
}

async function handleEnterCodeSubmit(e) {
  e.preventDefault();
  const codeInput = document.getElementById("input-access-code");
  const errEl = document.getElementById("code-modal-error");
  const submitBtn = document.getElementById("btn-submit-code");

  const primaryRaw = extractTreeCodeFromInput(codeInput?.value);
  if (!primaryRaw) {
    if (errEl) {
      errEl.textContent = t("codeModal.notFound");
      errEl.classList.remove("hidden");
    }
    return;
  }

  errEl?.classList.add("hidden");
  const prevLabel = submitBtn.textContent;
  submitBtn.disabled = true;
  submitBtn.textContent = t("codeModal.checking");

  try {
    // 1. Public Share Code
    if (isValidTreeCode(primaryRaw)) {
      const tree = await state.store.getTree(primaryRaw);
      if (tree) {
        closeModal("modal-code");
        navigateToTree(tree.publicCode);
        return;
      }
    }

    // 2. Legacy 8-char Owner Code lookup (preserves existing live trees)
    const legacyCandidate = primaryRaw.replace(/-/g, "");
    if (legacyCandidate) {
      const ownerHit = await state.store.lookupByOwnerCode(legacyCandidate);
      if (ownerHit) {
        saveOwnerSession(ownerHit.publicCode, ownerHit.tokenHash);
        closeModal("modal-code");
        showToast(t("toast.ownerUnlocked"), "success");
        navigateToTree(ownerHit.publicCode);
        return;
      }
    }

    if (errEl) {
      errEl.textContent = t("codeModal.notFound");
      errEl.classList.remove("hidden");
    }
  } catch (err) {
    console.error("Code lookup failed:", err);
    showToast(t("toast.errorGeneric"), "error");
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = prevLabel;
  }
}

async function handleOwnerSigninModalSubmit(e) {
  e.preventDefault();
  const emailInput = document.getElementById("input-signin-email");
  const pwInput = document.getElementById("input-signin-password");
  const errEl = document.getElementById("signin-modal-error");
  const picker = document.getElementById("owner-trees-picker");
  const listEl = document.getElementById("owner-trees-list");
  const submitBtn = document.getElementById("btn-submit-signin");

  const email = (emailInput?.value || "").trim();
  const password = pwInput?.value || "";
  errEl?.classList.add("hidden");
  picker?.classList.add("hidden");

  if (!email || !password) {
    if (errEl) {
      errEl.textContent = "Please enter your email and password.";
      errEl.classList.remove("hidden");
    }
    return;
  }

  const prevLabel = submitBtn.textContent;
  submitBtn.disabled = true;
  submitBtn.textContent = "Signing in...";

  try {
    const user = await state.store.signInEmail(email, password);
    state.authUser = { uid: user.uid, email: user.email || email };
    syncAuthUi();

    const trees = await state.store.getUserTrees(user.uid);
    if (!trees.length) {
      if (errEl) {
        errEl.textContent = "Signed in, but no trees were found on this account yet.";
        errEl.classList.remove("hidden");
      }
      return;
    }

    if (trees.length === 1) {
      closeModal("modal-code");
      showToast(t("toast.ownerUnlocked"), "success");
      navigateToTree(trees[0].publicCode);
      return;
    }

    // Multiple trees: let owner pick which tree to open
    if (listEl && picker) {
      listEl.innerHTML = "";
      trees.forEach((tr) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "owner-tree-item";
        const nameSpan = document.createElement("span");
        nameSpan.textContent = t("builder.treeOf", { name: tr.displayName });
        const codeEl = document.createElement("code");
        codeEl.textContent = tr.publicCode;
        btn.appendChild(nameSpan);
        btn.appendChild(codeEl);
        btn.addEventListener("click", () => {
          closeModal("modal-code");
          navigateToTree(tr.publicCode);
        });
        listEl.appendChild(btn);
      });
      picker.classList.remove("hidden");
    }
  } catch (err) {
    console.error("Owner sign-in failed:", err);
    if (errEl) {
      errEl.textContent = formatAuthError(err);
      errEl.classList.remove("hidden");
    }
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = prevLabel;
  }
}

async function handleOwnerAuthEmailSubmit(e) {
  e.preventDefault();
  const tree = state.currentTree;
  if (!tree) return;

  const emailInput = document.getElementById("input-owner-email");
  const pwInput = document.getElementById("input-owner-password");
  const errEl = document.getElementById("owner-email-error");
  const submitBtn = document.getElementById("btn-verify-owner-email");

  const email = (emailInput?.value || "").trim();
  const password = pwInput?.value || "";
  errEl?.classList.add("hidden");

  if (!email || !password) {
    if (errEl) {
      errEl.textContent = "Please enter your email and password.";
      errEl.classList.remove("hidden");
    }
    return;
  }

  const prevLabel = submitBtn.textContent;
  submitBtn.disabled = true;
  submitBtn.textContent = "Signing in...";

  try {
    const user = await state.store.signInEmail(email, password);
    state.authUser = { uid: user.uid, email: user.email || email };
    syncAuthUi();

    if (tree.ownerUid && user.uid !== tree.ownerUid) {
      if (errEl) {
        errEl.textContent = "Signed in, but this account is not the owner of this tree.";
        errEl.classList.remove("hidden");
      }
      return;
    }

    closeModal("modal-owner-auth");
    renderTreeHud();
    renderGiftsListDrawer();
    openDrawer("drawer-gifts-list");
    showToast(t("toast.ownerUnlocked"), "success");
  } catch (err) {
    console.error("Owner email sign-in failed:", err);
    if (errEl) {
      errEl.textContent = formatAuthError(err);
      errEl.classList.remove("hidden");
    }
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = prevLabel;
  }
}

async function handleOwnerAuthSubmit(e) {
  e.preventDefault();
  if (!state.currentTree) return;
  const input = document.getElementById("input-owner-code");
  const errEl = document.getElementById("owner-auth-error");
  const submitBtn = document.getElementById("btn-verify-owner");

  const entered = normalizeCode(input?.value).replace(/-/g, "");
  if (!entered) {
    if (errEl) {
      errEl.textContent = t("ownerModal.invalid");
      errEl.classList.remove("hidden");
    }
    return;
  }

  errEl?.classList.add("hidden");
  const prevLabel = submitBtn.textContent;
  submitBtn.disabled = true;
  submitBtn.textContent = t("ownerModal.verifying");

  try {
    const tokenHash = await state.store.verifyOwnerCode(state.currentTree.publicCode, entered);
    if (!tokenHash) {
      if (errEl) {
        errEl.textContent = t("ownerModal.invalid");
        errEl.classList.remove("hidden");
      }
      return;
    }

    saveOwnerSession(state.currentTree.publicCode, tokenHash);
    closeModal("modal-owner-auth");
    renderTreeHud();
    renderGiftsListDrawer();
    openDrawer("drawer-gifts-list");
    showToast(t("toast.ownerUnlocked"), "success");
  } catch (err) {
    console.error("Owner auth failed:", err);
    showToast(t("toast.errorGeneric"), "error");
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = prevLabel;
  }
}

function promptDeleteGift(gift) {
  state.pendingDeleteGift = gift;
  const desc = document.getElementById("delete-modal-desc");
  if (desc) {
    desc.textContent = t("deleteModal.desc", {
      sender: gift.senderName || t("common.anonymous"),
    });
  }
  openModal("modal-delete-gift");
}

async function confirmDeleteGift() {
  const gift = state.pendingDeleteGift;
  const tree = state.currentTree;
  if (!gift || !tree || !isCurrentUserTreeOwner(tree)) return;
  const tokenHash = getOwnerTokenHash(tree.publicCode);

  const btn = document.getElementById("btn-confirm-delete");
  if (btn) btn.disabled = true;

  try {
    await state.store.deleteGift(tree, gift.id, tokenHash);
    state.pendingDeleteGift = null;
    closeModal("modal-delete-gift");
    showToast(t("toast.giftDeleted"), "success");
  } catch (err) {
    console.error("Delete gift error:", err);
    showToast(t("toast.errorGeneric"), "error");
  } finally {
    if (btn) btn.disabled = false;
  }
}

async function handleOwnerUnlockToggle(checked) {
  const tree = state.currentTree;
  if (!tree || !isCurrentUserTreeOwner(tree)) return;

  // Auth owners can privately preview messages via isTreeOwnerByAuth without exposing them to visitors!
  if (tree.ownerUid) {
    state.localPreviewUnlock = checked;
    updateCountdownUI();
    renderGiftsListDrawer();
    showToast(checked ? t("toast.earlyUnlockOn") : t("toast.earlyUnlockOff"), "success");
    return;
  }

  // Legacy tree fallback: toggle ownerUnlocked on tree doc via atomic batch proof
  const tokenHash = getOwnerTokenHash(tree.publicCode);
  if (!tokenHash) return;

  const toggleEl = document.getElementById("toggle-owner-unlock");
  if (toggleEl) toggleEl.disabled = true;

  try {
    await state.store.toggleOwnerUnlock(tree, checked, tokenHash);
    state.localPreviewUnlock = checked;
    updateCountdownUI();
    renderGiftsListDrawer();
    showToast(checked ? t("toast.earlyUnlockOn") : t("toast.earlyUnlockOff"), "success");
  } catch (err) {
    console.error("Toggle owner unlock failed:", err);
    if (toggleEl) toggleEl.checked = !checked;
    showToast(t("toast.errorGeneric"), "error");
  } finally {
    if (toggleEl) toggleEl.disabled = false;
  }
}

/* ============================================================================
 * Viral Sharing & Mobile Money Donation Modal
 * ========================================================================== */

function shareCurrentTreeWhatsApp(treeObj = state.currentTree) {
  if (!treeObj) return;
  const url = getTreeUrl(treeObj.publicCode);
  const text = t("share.waTreeMsg", { app: CONFIG.appName, url });
  window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
}

function shareCurrentTreeX(treeObj = state.currentTree) {
  if (!treeObj) return;
  const url = getTreeUrl(treeObj.publicCode);
  const text = t("share.xTreeMsg", { app: CONFIG.appName, name: treeObj.displayName });
  window.open(
    `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`,
    "_blank",
    "noopener,noreferrer"
  );
}

function copyCurrentTreeForIgStory(treeObj = state.currentTree) {
  if (!treeObj) return;
  const url = getTreeUrl(treeObj.publicCode);
  const caption = t("share.igCaption", {
    app: CONFIG.appName,
    code: treeObj.publicCode,
    url,
  });
  copyText(caption, t("toast.copiedIg"));
}

function renderDonateNetwork() {
  const key = state.activeDonateNetwork === "airtel" ? "airtel" : "mtn";
  const net = CONFIG.mobileMoney?.[key] || CONFIG.mobileMoney.mtn;

  const labelEl = document.getElementById("donate-network-label");
  const phoneEl = document.getElementById("donate-phone-display");
  const ussdLink = document.getElementById("btn-dial-ussd");
  const ussdCodeEl = document.getElementById("donate-ussd-code");

  if (labelEl) labelEl.textContent = `${net.label} Number`;
  if (phoneEl) phoneEl.textContent = net.number;
  if (ussdCodeEl) ussdCodeEl.textContent = net.ussd;
  if (ussdLink) ussdLink.href = `tel:${encodeURIComponent(net.ussd)}`;

  document.querySelectorAll(".momo-tab[data-network]").forEach((btn) => {
    const active = btn.dataset.network === key;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", String(active));
  });
}

function populateDonateModal() {
  const headerName = document.getElementById("header-app-name");
  if (headerName) headerName.textContent = CONFIG.appName;

  const holderEl = document.getElementById("donate-holder-name");
  const sendwaveBtn = document.getElementById("btn-donate-sendwave");
  const sendwaveMeta = document.getElementById("donate-sendwave-meta");

  if (holderEl) holderEl.textContent = CONFIG.accountHolderName;

  if (sendwaveBtn) {
    const swUrl = String(CONFIG.sendwaveUrl || "").trim();
    if (swUrl && /^https?:\/\//i.test(swUrl)) {
      sendwaveBtn.href = swUrl;
      sendwaveBtn.classList.remove("hidden");
    } else {
      sendwaveBtn.classList.add("hidden");
    }
  }

  if (sendwaveMeta) {
    const mtnNum = CONFIG.mobileMoney?.mtn?.number || "";
    sendwaveMeta.textContent = `To ${CONFIG.accountHolderName} · MTN ${mtnNum}`;
  }

  renderDonateNetwork();
}

/* ============================================================================
 * Event Binding & Boot
 * ========================================================================== */

function bindEvents() {
  // Brand home
  document.getElementById("brand-home")?.addEventListener("click", (e) => {
    e.preventDefault();
    navigateToLanding(true);
  });

  // Topbar Sample Tree chip (only shown in Local Demo Mode)
  document.getElementById("btn-demo-chip")?.addEventListener("click", () => {
    navigateToTree("DEMO-2026");
  });

  // Help modal
  document.getElementById("btn-open-help")?.addEventListener("click", () => openModal("modal-help"));

  // Landing actions
  document.getElementById("btn-go-create")?.addEventListener("click", openBuilderDrawer);
  document.getElementById("btn-open-code-modal")?.addEventListener("click", () => {
    const c1 = document.getElementById("input-access-code");
    const e1 = document.getElementById("input-signin-email");
    const p1 = document.getElementById("input-signin-password");
    if (c1) c1.value = "";
    if (e1) e1.value = state.authUser?.email || "";
    if (p1) p1.value = "";
    setCodeModalTab("code");
    resetPasswordVisibility(document.getElementById("modal-code"));
    openModal("modal-code");
  });

  // Open-tree modal tabs (Tree code | Owner sign in)
  document.querySelectorAll(".momo-tab[data-code-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      setCodeModalTab(btn.dataset.codeTab);
    });
  });

  // Password Show/Hide eye buttons across all forms
  document.querySelectorAll(".pw-eye-btn[data-toggle-pw]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const input = document.getElementById(btn.dataset.togglePw);
      if (!input) return;
      const showing = input.type === "text";
      input.type = showing ? "password" : "text";
      btn.setAttribute("aria-pressed", String(!showing));
      btn.setAttribute("aria-label", showing ? "Show password" : "Hide password");
      btn.querySelector(".icon-eye-open")?.classList.toggle("hidden", !showing);
      btn.querySelector(".icon-eye-closed")?.classList.toggle("hidden", showing);
      input.focus();
    });
  });

  // Builder switch-account & forgot-password triggers
  document.getElementById("btn-builder-switch-account")?.addEventListener("click", async () => {
    await state.store?.signOutUser?.();
    state.authUser = null;
    syncAuthUi();
    document.getElementById("input-builder-email")?.focus();
  });

  document.getElementById("btn-builder-forgot")?.addEventListener("click", () => {
    const email = document.getElementById("input-builder-email")?.value || "";
    openResetPasswordModal(email);
  });

  document.getElementById("btn-signin-forgot")?.addEventListener("click", () => {
    const email = document.getElementById("input-signin-email")?.value || "";
    openResetPasswordModal(email);
  });

  document.getElementById("btn-owner-forgot")?.addEventListener("click", () => {
    const email = document.getElementById("input-owner-email")?.value || "";
    openResetPasswordModal(email);
  });

  document.getElementById("form-reset-pw")?.addEventListener("submit", handleResetPasswordSubmit);

  // Donation modal triggers & MTN / Airtel network switcher
  document.getElementById("btn-open-donate-landing")?.addEventListener("click", () => openModal("modal-donate"));
  document.querySelectorAll(".js-open-donate").forEach((el) => {
    el.addEventListener("click", () => openModal("modal-donate"));
  });

  document.querySelectorAll(".momo-tab[data-network]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeDonateNetwork = btn.dataset.network === "airtel" ? "airtel" : "mtn";
      renderDonateNetwork();
    });
  });

  document.getElementById("btn-copy-momo")?.addEventListener("click", () => {
    const key = state.activeDonateNetwork === "airtel" ? "airtel" : "mtn";
    const net = CONFIG.mobileMoney?.[key] || CONFIG.mobileMoney.mtn;
    copyText(net.number, t("toast.copiedNumber", { network: net.label }));
  });

  // Drawer close buttons
  document.getElementById("btn-close-builder")?.addEventListener("click", () => {
    closeAllDrawers();
    if (state.activeView === "tree" && state.currentTree) {
      state.stage3d?.updateTree(state.currentTree);
      state.stage3d?.updateGifts(state.currentGifts, { interactive: true });
    }
  });
  document.getElementById("btn-close-gift-drawer")?.addEventListener("click", () => closeAllDrawers());
  document.getElementById("btn-close-gifts-drawer")?.addEventListener("click", () => closeAllDrawers());

  // Builder live customization -> updates 3D ceramic tree immediately!
  document.getElementById("input-display-name")?.addEventListener("input", (e) => {
    state.builder.displayName = e.target.value;
    document.getElementById("builder-name-error")?.classList.add("hidden");
    updateBuilderLabels();
  });

  bindRadioGroup("opt-tree-style", (val) => {
    state.builder.treeStyle = val;
    updateBuilderLabels();
    state.stage3d?.updateTree(state.builder);
  });
  bindRadioGroup("opt-topper", (val) => {
    state.builder.topper = val;
    updateBuilderLabels();
    state.stage3d?.updateTree(state.builder);
  });
  bindRadioGroup("opt-light-scheme", (val) => {
    state.builder.lightScheme = val;
    updateBuilderLabels();
    state.stage3d?.updateTree(state.builder);
  });
  bindRadioGroup("opt-ornament-style", (val) => {
    state.builder.ornamentStyle = val;
    updateBuilderLabels();
    state.stage3d?.updateTree(state.builder);
  });

  document.getElementById("input-ornament-count")?.addEventListener("input", (e) => {
    const val = clampInt(e.target.value, 4, 24, 14);
    state.builder.ornamentCount = val;
    const badge = document.getElementById("ornament-count-value");
    if (badge) badge.textContent = String(val);
    state.stage3d?.updateTree(state.builder);
  });

  document.getElementById("builder-form")?.addEventListener("submit", handleCreateTreeSubmit);

  // Tree Created modal buttons
  document.getElementById("btn-created-copy-public")?.addEventListener("click", () => {
    if (state.createdResult) copyText(state.createdResult.publicCode, t("toast.copiedCode"));
  });
  document.getElementById("btn-created-copy-link")?.addEventListener("click", () => {
    if (state.createdResult) copyText(state.createdResult.url, t("toast.copiedLink"));
  });
  document.getElementById("btn-created-whatsapp")?.addEventListener("click", () => {
    if (state.createdResult) shareCurrentTreeWhatsApp(state.createdResult);
  });
  document.getElementById("btn-created-go-tree")?.addEventListener("click", () => {
    if (state.createdResult) {
      const code = state.createdResult.publicCode;
      closeModal("modal-created");
      navigateToTree(code);
    }
  });

  // Code lookup & Owner auth
  document.getElementById("form-enter-code")?.addEventListener("submit", handleEnterCodeSubmit);
  document.getElementById("form-owner-signin-modal")?.addEventListener("submit", handleOwnerSigninModalSubmit);
  document.getElementById("form-owner-auth-email")?.addEventListener("submit", handleOwnerAuthEmailSubmit);
  document.getElementById("form-owner-auth")?.addEventListener("submit", handleOwnerAuthSubmit);

  // Tree view actions
  document.getElementById("btn-nf-code")?.addEventListener("click", () => {
    setCodeModalTab("code");
    openModal("modal-code");
  });
  document.getElementById("btn-nf-create")?.addEventListener("click", () => {
    navigateToLanding(true);
    openBuilderDrawer();
  });
  document.getElementById("btn-tree-create-own")?.addEventListener("click", openBuilderDrawer);
  document.getElementById("btn-copy-code-pill")?.addEventListener("click", () => {
    if (state.currentTree) copyText(state.currentTree.publicCode, t("toast.copiedCode"));
  });

  document.getElementById("btn-open-share")?.addEventListener("click", () => {
    if (!state.currentTree) return;
    const urlEl = document.getElementById("share-url-display");
    if (urlEl) urlEl.textContent = getTreeUrl(state.currentTree.publicCode);
    openModal("modal-share");
  });

  document.getElementById("btn-open-gifts-list")?.addEventListener("click", () => {
    renderGiftsListDrawer();
    openDrawer("drawer-gifts-list");
  });

  document.getElementById("btn-owner-access")?.addEventListener("click", () => {
    const tree = state.currentTree;
    if (!tree) return;
    if (isCurrentUserTreeOwner(tree)) {
      renderGiftsListDrawer();
      openDrawer("drawer-gifts-list");
      return;
    }

    const emailForm = document.getElementById("form-owner-auth-email");
    const legacyForm = document.getElementById("form-owner-auth");
    const subEl = document.getElementById("owner-auth-subtitle");

    if (tree.ownerUid) {
      // New Auth tree -> Email & Password (+ Forgot Password)
      emailForm?.classList.remove("hidden");
      legacyForm?.classList.add("hidden");
      if (subEl) subEl.textContent = "Sign in with the email and password you used to create this tree.";
      const eInp = document.getElementById("input-owner-email");
      const pInp = document.getElementById("input-owner-password");
      if (eInp) eInp.value = state.authUser?.email || "";
      if (pInp) pInp.value = "";
      document.getElementById("owner-email-error")?.classList.add("hidden");
      resetPasswordVisibility(emailForm);
    } else {
      // Existing live legacy tree -> Classic Owner Code
      emailForm?.classList.add("hidden");
      legacyForm?.classList.remove("hidden");
      if (subEl) subEl.textContent = t("ownerModal.desc");
      const inp = document.getElementById("input-owner-code");
      if (inp) inp.value = "";
      document.getElementById("owner-auth-error")?.classList.add("hidden");
    }
    openModal("modal-owner-auth");
  });

  document.getElementById("btn-owner-exit")?.addEventListener("click", async () => {
    const tree = state.currentTree;
    if (!tree) return;
    if (tree.ownerUid) {
      await state.store?.signOutUser?.();
      state.authUser = null;
    } else {
      clearOwnerSession(tree.publicCode);
    }
    state.moderationMode = false;
    state.localPreviewUnlock = false;
    renderTreeHud();
    renderGiftsListDrawer();
    updateCountdownUI();
    showToast(t("toast.ownerExited"));
  });

  document.getElementById("toggle-owner-moderate")?.addEventListener("change", (e) => {
    state.moderationMode = Boolean(e.target.checked);
    renderGiftsListDrawer();
  });

  document.getElementById("toggle-owner-unlock")?.addEventListener("change", (e) => {
    handleOwnerUnlockToggle(Boolean(e.target.checked));
  });

  // Leave a gift drawer
  document.getElementById("btn-leave-gift")?.addEventListener("click", openLeaveGiftDrawer);

  document.getElementById("check-anonymous")?.addEventListener("change", (e) => {
    const senderInput = document.getElementById("input-sender-name");
    if (senderInput) {
      senderInput.disabled = e.target.checked;
      if (e.target.checked) senderInput.value = "";
    }
  });

  document.getElementById("input-gift-message")?.addEventListener("input", (e) => {
    const len = e.target.value.length;
    const counter = document.getElementById("gift-char-count");
    if (counter) {
      counter.textContent = `${len} / ${CONFIG.maxMessageLength}`;
      counter.classList.toggle("near-limit", len >= CONFIG.maxMessageLength - 30);
    }
    document.getElementById("gift-form-error")?.classList.add("hidden");
  });

  document.getElementById("form-leave-gift")?.addEventListener("submit", (e) => {
    e.preventDefault();
    submitGift({ alsoWhatsApp: false });
  });

  document.getElementById("btn-drop-and-whatsapp")?.addEventListener("click", () => {
    submitGift({ alsoWhatsApp: true });
  });

  // Gift sent confirmation
  document.getElementById("btn-sent-share-link")?.addEventListener("click", () => {
    if (state.currentTree) copyText(getTreeUrl(state.currentTree.publicCode), t("toast.copiedLink"));
  });
  document.getElementById("btn-sent-share-wa")?.addEventListener("click", () => shareCurrentTreeWhatsApp());
  document.getElementById("btn-sent-create-own")?.addEventListener("click", () => {
    closeModal("modal-gift-sent");
    openBuilderDrawer();
  });

  // Share modal buttons
  document.getElementById("btn-share-copy")?.addEventListener("click", () => {
    if (state.currentTree) copyText(getTreeUrl(state.currentTree.publicCode), t("toast.copiedLink"));
  });
  document.getElementById("btn-share-whatsapp")?.addEventListener("click", () => shareCurrentTreeWhatsApp());
  document.getElementById("btn-share-x")?.addEventListener("click", () => shareCurrentTreeX());
  document.getElementById("btn-share-ig")?.addEventListener("click", () => copyCurrentTreeForIgStory());

  // Confirm delete gift
  document.getElementById("btn-confirm-delete")?.addEventListener("click", confirmDeleteGift);

  // Generic modal close
  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.getAttribute("data-close-modal")));
  });

  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (backdrop.id === "modal-created") return;
      if (e.target === backdrop) closeModal(backdrop.id);
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      const openCreated = !document.getElementById("modal-created")?.classList.contains("hidden");
      if (!openCreated) {
        const anyModal = document.querySelector(".modal-backdrop:not(.hidden)");
        if (anyModal) closeAllModals();
        else if (state.openDrawer) closeAllDrawers();
      }
    }
  });

  window.addEventListener("popstate", routeFromCurrentUrl);
}

async function boot() {
  initGiftColorSwatches();
  populateDonateModal();
  bindEvents();
  await initDataStore();
  state.stage3d = await init3DStage();
  applyTranslations();
  routeFromCurrentUrl();
}

boot();
