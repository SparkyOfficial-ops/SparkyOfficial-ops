/* ==========================================================================
   SPARKY-TON.SITE // COMPACT IDE & PROJECT CARD CONTROLLER
   ========================================================================== */

(function () {
  "use strict";

  const order = ["core", "spring", "kton", "highload", "tonnector"];

  const projects = {
    core: {
      repo: "ton-kmp-core",
      version: "v0.1.0",
      file: "ton-kmp-core/core.kt",
      headline: "Kotlin Multiplatform ядро для ячеек, BoC и кошельков TON",
      prose: "Четыре модуля под JVM 11+ и Android (minSdk 24): битовая сериализация Cell/BoC с CRC32C, 128-битный Coins, Ed25519 и 24-словные мнемоники, WalletV4R2 (до 4 сообщений), WalletW5 (до 255), TEP-74 Jetton и Ktor-клиент TON Center v2.",
      kv: [
        ["stack", "Kotlin Multiplatform, Ktor, Ed25519, CRC32C"],
        ["artifact", "io.github.sparkyofficial-ops:ton-core:0.1.0"],
        ["license", "MIT · 12 packages"]
      ],
      links: [
        { label: "GitHub", url: "https://github.com/SparkyOfficial-ops/ton-kmp-core", primary: true },
        { label: "Maven Central", url: "https://central.sonatype.com/artifact/io.github.sparkyofficial-ops/ton-core" }
      ],
      code: [
        'val keyPair = Mnemonic.toKeyPair(Mnemonic.generate())',
        'val wallet = WalletW5.fromPublicKey(',
        '    publicKey = keyPair.publicKey,',
        '    networkGlobalId = WalletW5.TESTNET_GLOBAL_ID',
        ')',
        '',
        'val payload = buildJettonTransferPayload(',
        '    amount = Coins.ofNano(1_000_000L),',
        '    destination = recipient,',
        '    responseDestination = wallet.address,',
        '    forwardTonAmount = Coins.ofNano(1L),',
        '    forwardPayload = buildTextCommentCell("Order #1024")',
        ')',
        '',
        'val ext = wallet.buildExternalMessage(',
        '    keyPair = keyPair, seqno = 0L, validUntil = now + 60,',
        '    actions = listOf(W5Action(recipient, Coins.ofTon("0.05"), payload))',
        ')',
        'TonClient.testnet(apiKey).use { it.sendBoc(ext.toBocBase64()) }'
      ].join("\n"),
      flow: [
        { idx: "01", title: "ton-core", desc: "Address, 128-bit Coins, BitString, Cell, CellBuilder, single-root BoC с CRC32C и snake-строки." },
        { idx: "02", title: "ton-crypto", desc: "Ed25519, HMAC-SHA512, PBKDF2-HMAC-SHA512 и 24-словные мнемоники TON." },
        { idx: "03", title: "ton-contracts", desc: "WalletV4R2 (до 4 сообщений), WalletW5 v5r1 (до 255), TEP-74 Jetton transfer и burn." },
        { idx: "04", title: "ton-client", desc: "Ktor HTTP-клиент TON Center v2 (getAddressInformation, sendBoc, runGetMethod) с Retry-After." }
      ]
    },
    spring: {
      repo: "spring-ton",
      version: "v0.1.0",
      file: "spring-ton/starter.java",
      headline: "Некастодиальный прием TON и USDT в Spring Boot 3.2+",
      prose: "Подключается одной зависимостью и тремя свойствами в application.yml. Генерирует memo, ссылки Tonkeeper и QR, слушает кошелек через TonAPI (WebSocket + fallback polling), проверяет официальный Tether master и публикует TonPaymentSuccessEvent.",
      kv: [
        ["stack", "Java 17+, Spring Boot 3.2+, TonAPI, JDBC"],
        ["artifact", "io.github.sparkyofficial-ops:ton-spring-boot-starter:0.1.0"],
        ["license", "Apache 2.0 · 2 packages"]
      ],
      links: [
        { label: "GitHub", url: "https://github.com/SparkyOfficial-ops/spring-ton", primary: true },
        { label: "Docs", url: "https://sparkyofficial-ops.github.io/spring-ton" },
        { label: "Maven Central", url: "https://central.sonatype.com/artifact/io.github.sparkyofficial-ops/ton-spring-boot-starter" }
      ],
      code: [
        '# application.yml',
        'ton:',
        '  merchant-wallet: ${TON_MERCHANT_WALLET}',
        '  api-key: ${TON_API_KEY}',
        '  accepted-assets: [ TON, USDT ]',
        '  listener: websocket',
        '',
        '// OrderPaymentListener.java',
        'Invoice inv = tonPaymentService.createInvoice(',
        '    new BigDecimal("15.00"), Currency.USDT, "order_777"',
        ');',
        '',
        '@EventListener',
        'public void onPaid(TonPaymentSuccessEvent event) {',
        '    fulfillOrder(event.getOrderId(), event.getTxHash(), event.isLate());',
        '}'
      ].join("\n"),
      flow: [
        { idx: "01", title: "Инвойсы и QR", desc: "Уникальные memo (pay-...), ton:// и Tonkeeper ссылки, raw PNG и data URI QR." },
        { idx: "02", title: "WebSocket + Poll", desc: "Мгновенный wake-up через TonAPI WebSocket плюс фоновый polling и startup-lookback 24h." },
        { idx: "03", title: "Анти-спуфинг USDT", desc: "Сверка официального Tether master, get_wallet_address мерчанта, 6 знаков, финализация и анти-скам." },
        { idx: "04", title: "Хранение и события", desc: "Автопереключение на JDBC (ton_invoice) при наличии DataSource и однократный Spring Event." }
      ]
    },
    kton: {
      repo: "kton-sdk",
      version: "v0.1.1",
      file: "kton-sdk/connect.kt",
      headline: "Нативный TonConnect 2.0 для Android и JVM без WebView",
      prose: "Прямое подключение к кошелькам через X25519, чистый Kotlin TweetNaCl crypto_box и HTTP SSE-мост. Проверяет Ed25519 ton_proof с привязкой публичного ключа к walletStateInit (v2r1..v5r1) и шифрует сессии в Keystore или AES-GCM / DPAPI.",
      kv: [
        ["stack", "Kotlin Multiplatform, OkHttp SSE, X25519, ZXing"],
        ["artifact", "io.github.sparkyofficial-ops:tonconnect:0.1.1"],
        ["license", "MIT · 3 packages"]
      ],
      links: [
        { label: "GitHub", url: "https://github.com/SparkyOfficial-ops/kton-sdk", primary: true },
        { label: "Maven Central", url: "https://central.sonatype.com/artifact/io.github.sparkyofficial-ops/tonconnect" }
      ],
      code: [
        'val tonConnect = TonConnect(',
        '    manifestUrl = "https://example.com/tonconnect-manifest.json",',
        '    storage = encryptedSessionStorage(File(home, ".kton"))',
        ')',
        '',
        'val wallets = tonConnect.wallets(platform = "android")',
        'val link = tonConnect.connect(wallets.first())',
        '// Desktop: link.qrCode().toSvg() | Android: context.openWallet(link)',
        '',
        'val boc = tonConnect.sendTransaction(',
        '    OutgoingMessage(address = recipient, amount = "100000000"),',
        '    network = TonNetwork.MAINNET',
        ')'
      ].join("\n"),
      flow: [
        { idx: "01", title: "Универсальные ссылки и QR", desc: "wallets-v2.json, universalUrl, tc://, рендер QR в SVG на Desktop и Bitmap на Android." },
        { idx: "02", title: "SSE-мост и NaCl", desc: "GET /events с last_event_id и POST /message под X25519 + crypto_box (nonce || ciphertext)." },
        { idx: "03", title: "ton_proof + StateInit", desc: "Проверка Ed25519 и привязки ключа к адресу для v2r1..v5r1 (неизвестные контракты отклоняются)." },
        { idx: "04", title: "Сессии", desc: "EncryptedSharedPreferences (Android Keystore) и AES-GCM + Windows DPAPI на десктопе." }
      ]
    },
    highload: {
      repo: "highload-v3-guard",
      version: "v0.3.0",
      file: "highload-v3-guard/engine.kt",
      headline: "Массовые выплаты Highload v3 без двойных списаний",
      prose: "JVM-библиотека (JDK 21+) и автономный CLI/демон для выплат TON и TEP-74 Jetton до 254 переводов в батче через Toncenter v2/v3. Переживает kill -9, HTTP 429 и таймауты за счет персистентного BoC, 23-битного окна query_id и ончейн-проверки processed?(query_id). Проверено в TON Testnet, покрытие тестами ~89%.",
      kv: [
        ["stack", "Kotlin, JDK 21+, SQLite WAL, Postgres, Toncenter v2/v3, Prometheus"],
        ["artifact", "io.github.sparkyofficial-ops:guard-core:0.3.0"],
        ["license", "Apache 2.0 · 5 packages + CLI"]
      ],
      links: [
        { label: "GitHub", url: "https://github.com/SparkyOfficial-ops/highload-v3-guard", primary: true },
        { label: "Maven Central", url: "https://central.sonatype.com/artifact/io.github.sparkyofficial-ops/guard-core" },
        { label: "CLI Releases", url: "https://github.com/SparkyOfficial-ops/highload-v3-guard/releases" }
      ],
      code: [
        'val engine = HighloadGuardEngine(',
        '    config = HighloadGuardConfig(walletAddress = walletAddress),',
        '    store = SqliteGuardStore(SqliteConfig(Path.of("guard.db"))),',
        '    transport = ToncenterHttpTransport(ToncenterConfig(url, apiKey, TonApiVersion.V2)),',
        '    messageBuilder = HighloadV3MessageBuilder(keyPair, HighloadV3Config(timeoutSeconds = 3_600L)),',
        '    addressValidator = TonAddress',
        ')',
        'engine.init(); engine.start(scope)',
        '',
        'engine.enqueue(PayoutRequest(',
        '    idempotencyKey = "usdt-payout-101",',
        '    destination = recipient,',
        '    amountNano = BigInteger("25000000"),',
        '    asset = Asset.Jetton(masterAddress = usdtMasterAddress)',
        '))'
      ].join("\n"),
      flow: [
        { idx: "01", title: "23-bit query_id", desc: "shift (0..8191) и bit_number (0..1022); слот ждет 2*contractTimeout + safetyMargin перед повтором." },
        { idx: "02", title: "SQLite WAL & Postgres", desc: "PRAGMA synchronous=FULL на одном узле или PostgreSQL session advisory locks в мультиреплике." },
        { idx: "03", title: "Запрет тихой переупаковки", desc: "SENT/EXPIRED батчи не переупаковываются до ончейн-ответа processed?(query_id)." },
        { idx: "04", title: "CLI и наблюдаемость", desc: "guard-cli daemon/drain/inspect-batch, Micrometer/Prometheus /metrics и FakeTonTransport для chaos-тестов." }
      ]
    },
    tonnector: {
      repo: "tonnector-rs",
      version: "v0.1.0",
      file: "tonnector-rs/main.rs",
      headline: "Локальный TonConnect 2.0 мост и mock-кошелек на Rust",
      prose: "Заменяет физический телефон с Tonkeeper и нестабильные публичные мосты при локальной разработке и в CI/CD. Один статический Rust-бинарник (без OpenSSL и C++ FFI) с Web UI, TUI (ratatui), декодером Jetton/NFT/DEX и REST API для Playwright.",
      kv: [
        ["stack", "Rust (7 crates), Axum, ratatui, TweetNaCl, Playwright"],
        ["binary", "cargo run --release --bin tonnector -- --port 8080"],
        ["license", "MIT · Cross-platform static binary"]
      ],
      links: [
        { label: "GitHub", url: "https://github.com/SparkyOfficial-ops/tonnector-rs", primary: true },
        { label: "README", url: "https://github.com/SparkyOfficial-ops/tonnector-rs#readme" }
      ],
      code: [
        '# Локальный запуск с Web UI и мостом',
        'cargo run --release --bin tonnector -- --port 8080 --network testnet',
        '',
        '# Headless CI/CD режим для Playwright E2E',
        'tonnector --headless --policy auto-approve --json-logs',
        '',
        '// Playwright: перехват и проверка USDT-транзакции',
        'const waitTx = request.post("http://127.0.0.1:8080/api/v1/wait/tx?timeout_ms=5000");',
        'await page.getByText("Pay 10 USDT").click();',
        'const tx = await (await waitTx).json();',
        'expect(tx.decoded[0].kind).toBe("jetton_transfer");',
        'await request.post(`http://127.0.0.1:8080/api/v1/requests/${tx.id}/approve`);'
      ].join("\n"),
      flow: [
        { idx: "01", title: "TonConnect 2.0 Bridge", desc: "Локальные /bridge/events (SSE), /bridge/message, /wallets-list.json и /tc для @tonconnect/ui." },
        { idx: "02", title: "Pure-Rust TON Engine", desc: "X25519 + crypto_box, Wallet v4r2 / W5 StateInit, валидный ton_proof и signData." },
        { idx: "03", title: "Transaction Inspector", desc: "Декодирует комментарии, TEP-74 Jetton, TEP-62 NFT, свопы STON.fi и DeDust плюс dry-run эмуляцию." },
        { idx: "04", title: "CI/CD & Chaos Mode", desc: "Политики manual/auto-approve/scripted, long-poll /wait/tx, искусственные задержки и обрыв SSE." }
      ]
    }
  };

  let currentKey = "core";
  let currentMode = "code";

  const cards = Array.from(document.querySelectorAll(".proj-card"));
  const openBtns = Array.from(document.querySelectorAll("[data-open]"));
  const tabs = Array.from(document.querySelectorAll(".ide-tab"));
  const modeBtns = Array.from(document.querySelectorAll(".preview-mode-btn"));

  const headlineEl = document.getElementById("ide-headline");
  const proseEl = document.getElementById("ide-prose");
  const kvEl = document.getElementById("ide-kv");
  const linksEl = document.getElementById("ide-links");
  const pathEl = document.getElementById("window-path");
  const contentEl = document.getElementById("window-content");
  const copyBtn = document.getElementById("window-copy-btn");
  const statusLeft = document.getElementById("ide-status-left");
  const nextBtn = document.getElementById("ide-next-btn");
  const inspectSection = document.getElementById("inspect");

  function renderPreview(p) {
    if (!contentEl || !pathEl) return;
    pathEl.textContent = p.file + " · " + currentMode;
    contentEl.innerHTML = "";

    if (currentMode === "code") {
      const pre = document.createElement("pre");
      const code = document.createElement("code");
      code.textContent = p.code;
      pre.appendChild(code);
      contentEl.appendChild(pre);
    } else {
      const list = document.createElement("div");
      list.className = "pipeline-list";
      p.flow.forEach(function (step) {
        const item = document.createElement("div");
        item.className = "pipeline-item";
        item.innerHTML =
          '<span class="pipeline-idx">' + step.idx + "</span>" +
          "<div><strong>" + step.title + "</strong><p>" + step.desc + "</p></div>";
        list.appendChild(item);
      });
      contentEl.appendChild(list);
    }
  }

  function selectProject(key, scrollToIde) {
    currentKey = projects[key] ? key : "core";
    const p = projects[currentKey];

    cards.forEach(function (card) {
      card.classList.toggle("is-selected", card.dataset.card === currentKey);
    });

    tabs.forEach(function (tab) {
      const active = tab.dataset.project === currentKey;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    if (headlineEl) headlineEl.textContent = p.headline;
    if (proseEl) proseEl.textContent = p.prose;

    if (kvEl) {
      kvEl.innerHTML = "";
      p.kv.forEach(function (pair) {
        const k = document.createElement("span");
        k.textContent = pair[0];
        const v = document.createElement("span");
        v.textContent = pair[1];
        kvEl.appendChild(k);
        kvEl.appendChild(v);
      });
    }

    if (linksEl) {
      linksEl.innerHTML = "";
      p.links.forEach(function (lnk) {
        const a = document.createElement("a");
        a.href = lnk.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.className = lnk.primary ? "btn btn-white btn-sm" : "btn btn-outline btn-sm";
        a.textContent = lnk.label;
        linksEl.appendChild(a);
      });
    }

    if (statusLeft) {
      statusLeft.textContent = "main · " + p.repo + " · " + p.version;
    }

    renderPreview(p);

    if (scrollToIde && inspectSection) {
      inspectSection.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      selectProject(tab.dataset.project || "core", false);
    });
  });

  openBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      selectProject(btn.dataset.open || "core", true);
    });
  });

  modeBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      currentMode = btn.dataset.preview || "code";
      modeBtns.forEach(function (b) {
        b.classList.toggle("active", b === btn);
      });
      renderPreview(projects[currentKey]);
    });
  });

  if (nextBtn) {
    nextBtn.addEventListener("click", function () {
      const nextIdx = (order.indexOf(currentKey) + 1) % order.length;
      selectProject(order[nextIdx], false);
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      const payload = projects[currentKey].code;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(payload).then(markCopied);
      } else {
        markCopied();
      }
    });
  }

  function markCopied() {
    if (!copyBtn) return;
    const orig = copyBtn.textContent;
    copyBtn.textContent = "Скопировано";
    copyBtn.classList.add("copied");
    setTimeout(function () {
      copyBtn.textContent = orig;
      copyBtn.classList.remove("copied");
    }, 1400);
  }

  document.addEventListener("DOMContentLoaded", function () {
    selectProject("core", false);
  });
})();
