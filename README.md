<!DOCTYPE html>
<html lang="tg">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>Spaykshoptj — Free Fire Top-Up (v2026-ff)</title>
  <script src="https://telegram.org/js/telegram-web-app.js"></script>
  <style>
    :root {
      --bg-dark: #090c14;
      --bg-card: #121829;
      --bg-card-hover: #19223a;
      --accent: #ff5500;
      --accent-2: #ff9900;
      --cyan: #22e5ff;
      --success: #16c784;
      --danger: #ff4d6d;
      --text: #f4f7ff;
      --muted: #93a1be;
      --border: rgba(255, 255, 255, 0.08);
    }

    * {
      box-sizing: border-box;
      -webkit-tap-highlight-color: transparent;
    }

    body {
      margin: 0;
      padding: 14px 14px 36px;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background:
        radial-gradient(circle at top right, rgba(255, 85, 0, 0.2), transparent 45%),
        radial-gradient(circle at top left, rgba(34, 229, 255, 0.13), transparent 40%),
        var(--bg-dark);
      color: var(--text);
      min-height: 100vh;
    }

    .header {
      background: linear-gradient(135deg, rgba(255, 85, 0, 0.22), rgba(18, 24, 41, 0.96));
      border: 1px solid rgba(255, 140, 0, 0.35);
      border-radius: 18px;
      padding: 15px 16px;
      margin-bottom: 12px;
      box-shadow: 0 10px 28px rgba(0, 0, 0, 0.45);
    }

    .badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 11px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.6px;
      color: var(--accent-2);
      background: rgba(255, 153, 0, 0.15);
      padding: 4px 10px;
      border-radius: 999px;
      margin-bottom: 8px;
    }

    .title {
      margin: 0 0 5px;
      font-size: 20px;
      font-weight: 800;
    }

    .subtitle {
      margin: 0;
      font-size: 12.5px;
      color: var(--muted);
      line-height: 1.4;
    }

    .promo-card {
      background: linear-gradient(145deg, #161d33, #0e1322);
      border: 1px solid rgba(34, 229, 255, 0.28);
      border-radius: 18px;
      padding: 12px;
      margin-bottom: 14px;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
    }

    .promo-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      margin-bottom: 8px;
    }

    .promo-tag {
      font-size: 12px;
      font-weight: 800;
      color: var(--cyan);
    }

    .promo-sub {
      font-size: 11.5px;
      color: var(--accent-2);
      font-weight: 700;
    }

    .video-box {
      position: relative;
      width: 100%;
      border-radius: 13px;
      overflow: hidden;
      background: #070a12;
      border: 1px solid rgba(255, 255, 255, 0.08);
    }

    .video-box video {
      width: 100%;
      max-height: 190px;
      display: block;
      object-fit: cover;
    }

    .video-caption {
      padding: 8px 10px;
      font-size: 12px;
      color: var(--muted);
      background: rgba(9, 12, 20, 0.85);
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
    }

    .tabs {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 8px;
      margin-bottom: 14px;
    }

    .tab-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      background: var(--bg-card);
      border: 1px solid var(--border);
      color: var(--muted);
      padding: 11px 8px;
      border-radius: 13px;
      font-size: 12.5px;
      font-weight: 700;
      cursor: pointer;
      transition: 0.18s ease;
    }

    .tab-btn.active {
      background: linear-gradient(135deg, var(--accent), var(--accent-2));
      color: #fff;
      border-color: transparent;
      box-shadow: 0 6px 18px rgba(255, 85, 0, 0.35);
    }

    .grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 10px;
      margin-bottom: 15px;
    }

    .item-card {
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: 15px;
      padding: 12px;
      cursor: pointer;
      transition: 0.16s ease;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      min-height: 92px;
    }

    .item-card:hover {
      background: var(--bg-card-hover);
    }

    .item-card.selected {
      border-color: var(--accent-2);
      background: linear-gradient(160deg, rgba(255, 85, 0, 0.2), rgba(18, 24, 41, 0.96));
      box-shadow: 0 0 0 1px rgba(255, 153, 0, 0.55), 0 8px 20px rgba(255, 85, 0, 0.2);
    }

    .item-top {
      display: flex;
      align-items: flex-start;
      gap: 8px;
      margin-bottom: 8px;
    }

    .item-name {
      font-size: 13.5px;
      font-weight: 700;
      line-height: 1.25;
      color: var(--text);
    }

    .item-price {
      font-size: 15px;
      font-weight: 800;
      color: var(--cyan);
    }

    .panel {
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: 18px;
      padding: 15px;
    }

    .field-label {
      display: block;
      font-size: 12px;
      font-weight: 700;
      color: var(--muted);
      margin-bottom: 6px;
    }

    .id-row {
      display: flex;
      gap: 8px;
      margin-bottom: 8px;
    }

    .input {
      width: 100%;
      background: #0b0f1b;
      border: 1px solid rgba(255, 255, 255, 0.12);
      border-radius: 12px;
      padding: 12px 13px;
      font-size: 14px;
      color: var(--text);
      outline: none;
    }

    .input:focus {
      border-color: var(--cyan);
    }

    .check-btn {
      flex-shrink: 0;
      border: 1px solid rgba(34, 229, 255, 0.45);
      border-radius: 12px;
      padding: 0 13px;
      background: rgba(34, 229, 255, 0.12);
      color: var(--cyan);
      font-size: 12.5px;
      font-weight: 800;
      cursor: pointer;
    }

    .nick-box {
      background: #0b0f1b;
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 12px;
      padding: 10px 12px;
      font-size: 12.5px;
      color: var(--muted);
      margin-bottom: 13px;
    }

    .nick-box strong {
      color: var(--success);
    }

    .pay-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 8px;
      margin-bottom: 12px;
    }

    .pay-card {
      display: flex;
      align-items: center;
      gap: 9px;
      background: #0b0f1b;
      border: 1px solid rgba(255, 255, 255, 0.11);
      border-radius: 13px;
      padding: 10px 11px;
      cursor: pointer;
      transition: 0.16s ease;
    }

    .pay-card.selected {
      border-color: var(--cyan);
      background: rgba(34, 229, 255, 0.1);
      box-shadow: 0 0 0 1px rgba(34, 229, 255, 0.35);
    }

    .pay-name {
      font-size: 12.5px;
      font-weight: 700;
      line-height: 1.2;
      color: var(--text);
    }

    .pay-box {
      background: rgba(34, 229, 255, 0.07);
      border: 1px dashed rgba(34, 229, 255, 0.35);
      border-radius: 12px;
      padding: 10px 12px;
      font-size: 12px;
      color: #d8f8ff;
      line-height: 1.45;
      margin-bottom: 14px;
    }

    .receipt-box {
      background: #0b0f1b;
      border: 1px dashed rgba(255, 153, 0, 0.45);
      border-radius: 14px;
      padding: 12px;
      margin-bottom: 14px;
    }

    .receipt-upload-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      width: 100%;
      padding: 11px 12px;
      border-radius: 11px;
      background: rgba(255, 153, 0, 0.14);
      border: 1px solid rgba(255, 153, 0, 0.4);
      color: var(--accent-2);
      font-size: 13px;
      font-weight: 800;
      cursor: pointer;
    }

    .receipt-preview {
      margin-top: 10px;
      display: none;
      align-items: center;
      gap: 10px;
    }

    .receipt-preview.visible {
      display: flex;
    }

    .receipt-preview img {
      width: 58px;
      height: 58px;
      object-fit: cover;
      border-radius: 10px;
      border: 1px solid rgba(255, 255, 255, 0.15);
      flex-shrink: 0;
    }

    .receipt-meta {
      font-size: 12px;
      color: var(--success);
      font-weight: 700;
      line-height: 1.35;
      word-break: break-word;
    }

    .summary {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 10px 2px 14px;
      border-top: 1px solid var(--border);
    }

    .summary-label {
      font-size: 13px;
      color: var(--muted);
    }

    .summary-total {
      font-size: 19px;
      font-weight: 800;
      color: var(--accent-2);
    }

    .submit-btn {
      width: 100%;
      border: none;
      border-radius: 14px;
      padding: 15px;
      font-size: 15px;
      font-weight: 800;
      color: #fff;
      background: linear-gradient(135deg, #16c784, #0ea56e);
      box-shadow: 0 8px 24px rgba(22, 199, 132, 0.3);
      cursor: pointer;
    }

    .submit-btn:active {
      transform: scale(0.99);
    }

    .status-msg {
      margin-top: 10px;
      font-size: 12.5px;
      text-align: center;
      color: var(--danger);
      font-weight: 700;
      min-height: 18px;
    }

    .status-msg.ok {
      color: var(--success);
    }
  </style>
</head>
<body>
  <svg width="0" height="0" style="position:absolute;visibility:hidden">
    <defs>
      <g id="icon-diamond">
        <polygon points="12,2 22,9 12,22 2,9" fill="#22e5ff" />
        <polygon points="12,2 17,9 12,22 7,9" fill="#8cf4ff" opacity="0.7" />
        <polygon points="2,9 12,9 12,22" fill="#0ea5e9" opacity="0.55" />
        <line x1="2" y1="9" x2="22" y2="9" stroke="#ffffff" stroke-width="1.2" opacity="0.75" />
      </g>

      <g id="icon-voucher">
        <rect x="2" y="5" width="20" height="14" rx="3" fill="#ff9900" />
        <rect x="5" y="8" width="14" height="8" rx="1.5" fill="none" stroke="#fff3d6" stroke-width="1.4" stroke-dasharray="2 1.5" />
        <circle cx="12" cy="12" r="2.2" fill="#fff3d6" />
      </g>

      <g id="icon-levelup">
        <rect x="3" y="4" width="18" height="16" rx="3" fill="#a855f7" />
        <path d="M12 7.5L16.5 12H13.8V16.5H10.2V12H7.5L12 7.5Z" fill="#ffffff" />
      </g>

      <g id="icon-dc">
        <rect x="1" y="1" width="26" height="26" rx="7" fill="#1d4ed8" />
        <text x="14" y="18" text-anchor="middle" fill="#ffffff" font-size="11.5" font-weight="900" font-family="Arial, sans-serif">DC</text>
      </g>

      <g id="icon-alif">
        <rect x="1" y="1" width="26" height="26" rx="7" fill="#10b981" />
        <path d="M14 6.5L20 20.5H16.8L15.6 17.5H12.4L11.2 20.5H8L14 6.5ZM14 11.4L13.1 14.8H14.9L14 11.4Z" fill="#ffffff" />
      </g>

      <g id="icon-kortimilli">
        <rect x="1" y="1" width="26" height="26" rx="7" fill="#2563eb" />
        <rect x="5" y="8" width="18" height="12" rx="2.5" fill="none" stroke="#ffffff" stroke-width="1.8" />
        <line x1="5" y1="12" x2="23" y2="12" stroke="#ffffff" stroke-width="1.8" />
      </g>

      <g id="icon-mobile">
        <rect x="1" y="1" width="26" height="26" rx="7" fill="#7c3aed" />
        <path d="M14 6C10.5 10.5 8.5 13 8.5 15.5C8.5 18.5 11 21 14 21C17 21 19.5 18.5 19.5 15.5C19.5 13 17.5 10.5 14 6Z" fill="#ffffff" />
      </g>
    </defs>
  </svg>

  <div class="header">
    <div class="badge">
      <svg width="14" height="14"><use href="#icon-diamond" /></svg>
      Spaykshoptj • Free Fire
    </div>
    <h1 class="title">Беҳтарин нархҳо танҳо дар мо!</h1>
    <p class="subtitle">Лучшие цены только у нас • Танҳо Player ID лозим аст • Пардохт ва чек ҳатмист</p>
  </div>

  <div class="promo-card">
    <div class="promo-top">
      <span class="promo-tag">🎬 Реклама / Видео-обзор</span>
      <span class="promo-sub">Лучшие цены только у нас</span>
    </div>
    <div class="video-box">
      <video src="promo.mp4" controls autoplay muted loop playsinline></video>
      <div class="video-caption">
        <span>Беҳтарин нархҳо танҳо дар мо — 64 с. ваучери моҳона</span>
        <span>Free Fire</span>
      </div>
    </div>
  </div>

  <div class="tabs">
    <button class="tab-btn active" data-tab="diamonds" onclick="switchTab('diamonds')">
      <svg width="16" height="16"><use href="#icon-diamond" /></svg>
      Алмосҳо
    </button>
    <button class="tab-btn" data-tab="vouchers" onclick="switchTab('vouchers')">
      <svg width="16" height="16"><use href="#icon-voucher" /></svg>
      Ваучерҳо
    </button>
    <button class="tab-btn" data-tab="levelup" onclick="switchTab('levelup')">
      <svg width="16" height="16"><use href="#icon-levelup" /></svg>
      Прокачка
    </button>
  </div>

  <div id="itemsGrid" class="grid"></div>

  <div class="panel">
    <label class="field-label" for="playerId">Player ID дар Free Fire</label>
    <div class="id-row">
      <input id="playerId" class="input" type="text" inputmode="numeric" placeholder="Масалан: 6938044300" />
      <button type="button" class="check-btn" onclick="checkNickname()">Ник</button>
    </div>
    <div id="nickBox" class="nick-box">
      Ник дар бозӣ: <span id="nickValue">API пайваст нашудааст (фармоиш бо ID меравад)</span>
    </div>

    <label class="field-label">Усули пардохт</label>
    <div id="payGrid" class="pay-grid"></div>

    <div id="paymentHint" class="pay-box"></div>

    <div class="receipt-box">
      <label class="field-label" style="color: var(--accent-2);">
        Чек пас аз пардохт (Ҳатмист / Обязательно)
      </label>
      <label class="receipt-upload-btn" for="receiptFile">
        📎 Бор кардани чек (Скриншот / Фото)
      </label>
      <input
        id="receiptFile"
        type="file"
        accept="image/*"
        style="display: none;"
        onchange="handleReceiptChange(event)"
      />
      <div id="receiptPreview" class="receipt-preview">
        <img id="receiptThumb" alt="Чек" />
        <div id="receiptMeta" class="receipt-meta"></div>
      </div>
    </div>

    <div class="summary">
      <span class="summary-label" id="selectedLabel">Интихобшуда: 110 алмос</span>
      <span class="summary-total" id="totalPrice">7,95 с.</span>
    </div>

    <button class="submit-btn" onclick="submitOrderToBot()">Фиристодани фармоиш ва чек ба бот</button>
    <div id="statusMsg" class="status-msg"></div>
  </div>

  <script>
    const tg = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;
    if (tg) {
      tg.ready();
      tg.expand();
    }

    // Сюда подставляется URL вашего сервера/API проверки ника по ID, например:
    // const NICK_API_URL = "https://ваш-сервер/api/ff-nick?id=";
    const NICK_API_URL = "";

    let resolvedNickname = "";
    let receiptData = null;

    const CATALOG = {
      diamonds: [
        { id: "d110", name: "110 алмос", price: 7.95, icon: "icon-diamond" },
        { id: "d341", name: "341 алмос", price: 24.50, icon: "icon-diamond" },
        { id: "d572", name: "572 алмос", price: 39.90, icon: "icon-diamond" },
        { id: "d1166", name: "1166 алмос", price: 79.00, icon: "icon-diamond" },
        { id: "d2398", name: "2398 алмос", price: 157.50, icon: "icon-diamond" },
        { id: "d6160", name: "6160 алмос", price: 395.00, icon: "icon-diamond" }
      ],
      vouchers: [
        { id: "v_lite", name: "Weekly Lite", price: 3.90, icon: "icon-voucher" },
        { id: "v_week", name: "Ваучери ҳафтаина", price: 14.90, icon: "icon-voucher" },
        { id: "v_month", name: "Ваучери моҳона (Месячный)", price: 64.00, icon: "icon-voucher" }
      ],
      levelup: [
        { id: "l6", name: "Level Up 6", price: 5.00, icon: "icon-levelup" },
        { id: "l10", name: "Level Up 10", price: 6.00, icon: "icon-levelup" },
        { id: "l15", name: "Level Up 15", price: 6.00, icon: "icon-levelup" },
        { id: "l20", name: "Level Up 20", price: 6.00, icon: "icon-levelup" },
        { id: "l25", name: "Level Up 25", price: 6.00, icon: "icon-levelup" },
        { id: "l30", name: "Level Up 30", price: 9.00, icon: "icon-levelup" }
      ]
    };

    const PAYMENT_METHODS = [
      {
        id: "Dushanbe City",
        label: "Dushanbe City",
        icon: "icon-dc",
        hint: "Пардохтро тавассути Dushanbe City анҷом диҳед ва ҳатман скриншоти чекро бор кунед."
      },
      {
        id: "Alif Mobi",
        label: "Alif Mobi",
        icon: "icon-alif",
        hint: "Пардохтро тавассути Alif Mobi анҷом диҳед ва ҳатман скриншоти чекро бор кунед."
      },
      {
        id: "Корти Миллӣ",
        label: "Корти Миллӣ",
        icon: "icon-kortimilli",
        hint: "Пардохтро бо Корти Миллӣ анҷом диҳед ва ҳатман скриншоти чекро бор кунед."
      },
      {
        id: "МегаФон / Tcell",
        label: "МегаФон / Tcell",
        icon: "icon-mobile",
        hint: "Пардохтро тавассути ҳисоби мобилӣ анҷом диҳед ва ҳатман скриншоти чекро бор кунед."
      }
    ];

    let currentTab = "diamonds";
    let selectedItem = CATALOG.diamonds[0];
    let selectedPay = PAYMENT_METHODS[0];

    function formatSomoni(val) {
      return val.toFixed(2).replace(".", ",") + " с.";
    }

    function setStatus(text, isOk) {
      const el = document.getElementById("statusMsg");
      el.textContent = text;
      el.className = "status-msg" + (isOk ? " ok" : "");
    }

    async function checkNickname() {
      const playerId = document.getElementById("playerId").value.trim();
      const nickValue = document.getElementById("nickValue");
      resolvedNickname = "";

      if (!playerId || playerId.length < 5) {
        nickValue.textContent = "Аввал Player ID-и дурустро ворид кунед";
        return;
      }

      if (!NICK_API_URL) {
        nickValue.textContent = "API барои нишон додани ник ҳоло пайваст нест (бо ID фиристода мешавад)";
        return;
      }

      nickValue.textContent = "Санҷида истодааст...";
      try {
        const res = await fetch(NICK_API_URL + encodeURIComponent(playerId));
        const data = await res.json();
        if (data && data.nickname) {
          resolvedNickname = String(data.nickname);
          nickValue.innerHTML = `<strong>${resolvedNickname}</strong>`;
        } else {
          nickValue.textContent = "Ник ёфт нашуд";
        }
      } catch (e) {
        nickValue.textContent = "Хатои санҷиш (фармоиш бо ID меравад)";
      }
    }

    function compressReceiptFile(file) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (ev) => {
          const img = new Image();
          img.onload = () => {
            const maxSide = 640;
            let width = img.width;
            let height = img.height;

            if (width > height && width > maxSide) {
              height = Math.round((height * maxSide) / width);
              width = maxSide;
            } else if (height >= width && height > maxSide) {
              width = Math.round((width * maxSide) / height);
              height = maxSide;
            }

            const canvas = document.createElement("canvas");
            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext("2d");
            ctx.drawImage(img, 0, 0, width, height);

            const dataUrl = canvas.toDataURL("image/jpeg", 0.55);
            resolve({
              name: file.name || "receipt.jpg",
              size_kb: Math.round(file.size / 1024),
              preview_url: URL.createObjectURL(file),
              base64_jpeg: dataUrl.split(",")[1] || ""
            });
          };
          img.onerror = reject;
          img.src = ev.target.result;
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
    }

    async function handleReceiptChange(event) {
      const file = event.target.files && event.target.files[0];
      if (!file) {
        receiptData = null;
        document.getElementById("receiptPreview").classList.remove("visible");
        return;
      }

      if (!file.type || !file.type.st
