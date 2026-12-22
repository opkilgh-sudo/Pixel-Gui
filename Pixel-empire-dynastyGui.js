(function () {
  if (window.EmpireUI && window.RoyalDecree) return;

  const MENU_OPEN_SRC = "https://i.postimg.cc/K85C7WgY/Menu-Open-button.png";
  const MENU_CLOSE_SRC = "https://i.postimg.cc/YSnVZmRr/Menu-Close-button.png";
  const MENU_BAR_SRC = "https://i.postimg.cc/bJ6tQqzq/Menu-bar-new.png";
  const BUTTON_FRAME_SRC = "https://i.postimg.cc/1XT0xwYR/button-frame.png";
  const CONSTRUCTION_FRAME_SRC = "https://i.postimg.cc/fLYkWXLV/Construction-Ui-Frame.png";
  const CONSTRUCTION_CARD_FRAME_SRC = "https://i.postimg.cc/cHMgMjnz/construction-Card-frame.png";
  const ROYAL_DECREE_SRC = "https://i.postimg.cc/FKGgh7PV/Scroll-of-the-royal-decree.png";

  const styleEl = document.createElement("style");
  styleEl.textContent = `
    * {
      box-sizing: border-box;
      image-rendering: pixelated;
      -webkit-tap-highlight-color: transparent;
    }

    .panel-layer {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 62px;
      z-index: 40;
      pointer-events: none;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 12px;
    }

    .construction-panel {
      position: relative;
      width: min(88vw, 420px);
      height: min(64vh, 420px);
      transform: translateY(14px);
      pointer-events: auto;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .construction-panel > img {
      width: 100%;
      height: 100%;
      object-fit: fill;
      image-rendering: pixelated;
      pointer-events: none;
      display: block;
    }

    .construction-scrollbox {
      position: absolute;
      top: 11%;
      bottom: 11%;
      left: 8%;
      right: 8%;
      padding: 8px;
      background: transparent;
      border: 0;
      overflow-y: auto;
      overflow-x: hidden;
      scrollbar-width: none;
      -ms-overflow-style: none;
      -webkit-overflow-scrolling: touch;
      pointer-events: auto;
    }

    .construction-scrollbox::-webkit-scrollbar {
      display: none;
    }

    .construction-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      grid-auto-rows: 102px;
      gap: 8px;
      width: 100%;
    }

    .build-card {
      position: relative;
      width: 100%;
      height: 100%;
      padding: 0;
      background: transparent;
      border: 0;
      outline: none;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: transform 0.08s ease;
    }

    .build-card:active {
      transform: scale(0.95);
    }

    .build-card .card-frame {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: fill;
      image-rendering: pixelated;
      pointer-events: none;
      display: block;
    }

    .build-card .card-preview {
      position: relative;
      z-index: 1;
      width: 64%;
      height: 64%;
      transform: translateY(-6px);
      object-fit: contain;
      image-rendering: pixelated;
      pointer-events: none;
      display: block;
    }

    .build-card .card-name {
      position: absolute;
      left: 6px;
      right: 6px;
      bottom: 6px;
      z-index: 2;
      font-family: monospace, sans-serif;
      font-size: 11px;
      font-weight: bold;
      line-height: 1.1;
      text-align: center;
      color: #fff6de;
      text-shadow:
        -1px -1px 0 #24140b,
         1px -1px 0 #24140b,
        -1px  1px 0 #24140b,
         1px  1px 0 #24140b;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      pointer-events: none;
    }

    .warn-modal {
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      z-index: 60;
      min-width: 220px;
      max-width: 82vw;
      padding: 12px 16px;
      background-color: #24140b;
      color: #ffe3a1;
      border: 3px solid #b84a27;
      box-shadow: inset 0 0 0 2px #4a1e10;
      font-family: monospace, sans-serif;
      font-size: 12px;
      text-align: center;
      pointer-events: auto;
    }

    .decree-overlay {
      position: fixed;
      inset: 0;
      z-index: 80;
      background-color: rgba(0, 0, 0, 0.45);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 14px;
      pointer-events: auto;
    }

    .decree-scroll {
      position: relative;
      width: min(90vw, 430px);
      height: min(66vh, 430px);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .decree-scroll > img {
      width: 100%;
      height: 100%;
      object-fit: fill;
      image-rendering: pixelated;
      pointer-events: none;
      display: block;
    }

    .decree-content {
      position: absolute;
      top: 28%;
      bottom: 18%;
      left: 14%;
      right: 14%;
      color: #2c180c;
      font-family: monospace, sans-serif;
      font-size: 14px;
      font-weight: bold;
      line-height: 1.5;
      white-space: pre-wrap;
      word-break: break-word;
      overflow: hidden;
      pointer-events: none;
    }

    .decree-scroll.has-choices .decree-content {
      bottom: 30%;
    }

    .decree-choices {
      position: absolute;
      left: 14%;
      right: 14%;
      bottom: 14%;
      z-index: 3;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      pointer-events: none;
    }

    .decree-choice-btn {
      position: relative;
      flex: 1 1 0;
      min-width: 0;
      height: 38px;
      padding: 0 8px;
      background: transparent;
      border: 0;
      outline: none;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      pointer-events: auto;
      transition: transform 0.08s ease;
    }

    .decree-choice-btn:active {
      transform: scale(0.94);
    }

    .decree-choice-btn .choice-frame {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: fill;
      image-rendering: pixelated;
      pointer-events: none;
      display: block;
    }

    .decree-choice-btn .choice-label {
      position: relative;
      z-index: 1;
      color: #fff6de;
      font-family: monospace, sans-serif;
      font-size: 11px;
      font-weight: bold;
      line-height: 1.1;
      text-align: center;
      text-shadow:
        -1px -1px 0 #24140b,
         1px -1px 0 #24140b,
        -1px  1px 0 #24140b,
         1px  1px 0 #24140b;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      pointer-events: none;
    }

    .decree-page-hint {
      position: absolute;
      bottom: 10%;
      right: 16%;
      z-index: 2;
      color: #5c3416;
      font-family: monospace, sans-serif;
      font-size: 11px;
      font-weight: bold;
      pointer-events: none;
    }

    .decree-scroll.has-choices .decree-page-hint {
      bottom: 8.5%;
    }

    .ui-dock {
      position: fixed;
      bottom: 0;
      left: 1px;
      right: 1px;
      z-index: 50;
      display: flex;
      align-items: flex-end;
      justify-content: flex-end;
      gap: 0;
      pointer-events: none;
    }

    .menu-bar-wrap {
      position: relative;
      flex: 1 1 auto;
      min-width: 0;
      height: 60px;
      display: flex;
      align-items: flex-end;
      justify-content: flex-end;
      overflow: hidden;
      pointer-events: none;
      transform: translateX(0);
      transition: transform 0.14s ease-out;
    }

    .menu-bar-wrap.is-closed {
      transform: translateX(100%);
    }

    .menu-bar-wrap > img {
      width: 100%;
      height: 60px;
      object-fit: fill;
      image-rendering: pixelated;
      pointer-events: none;
      display: block;
    }

    .menu-scroll {
      position: absolute;
      top: 6px;
      bottom: 0;
      left: 18px;
      right: 6px;
      padding-top: 6px;
      display: flex;
      flex-direction: row-reverse;
      align-items: center;
      justify-content: flex-start;
      gap: 6px;
      overflow-x: auto;
      overflow-y: hidden;
      scrollbar-width: none;
      -ms-overflow-style: none;
      -webkit-overflow-scrolling: touch;
      pointer-events: auto;
    }

    .menu-scroll::-webkit-scrollbar {
      display: none;
    }

    .ui-button {
      position: relative;
      width: 36px;
      height: 36px;
      flex: 0 0 36px;
      padding: 0;
      opacity: 1;
      background: transparent;
      border: 0;
      outline: none;
      box-shadow: none;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      transition: transform 0.08s ease;
    }

    .ui-button:focus,
    .ui-button:focus-visible,
    .ui-button:active {
      outline: none;
      box-shadow: none;
      background: transparent;
      opacity: 1;
    }

    .ui-button:active {
      transform: scale(0.92);
    }

    .ui-button .btn-frame {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: fill;
      image-rendering: pixelated;
      pointer-events: none;
      display: block;
    }

    .ui-button .btn-icon {
      position: relative;
      z-index: 1;
      width: 24px;
      height: 24px;
      object-fit: contain;
      image-rendering: pixelated;
      pointer-events: none;
      display: block;
    }

    .ui-toggle-btn {
      position: relative;
      z-index: 2;
      width: 48px;
      height: 48px;
      flex: 0 0 48px;
      opacity: 1;
      background: transparent;
      border: 0;
      outline: none;
      padding: 0;
      border-radius: 0;
      cursor: pointer;
      display: flex;
      align-items: flex-end;
      justify-content: flex-end;
      pointer-events: auto;
    }

    .ui-toggle-btn:focus,
    .ui-toggle-btn:focus-visible,
    .ui-toggle-btn:active {
      outline: none;
      box-shadow: none;
      background: transparent;
      opacity: 1;
    }

    .ui-toggle-btn img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      object-position: right bottom;
      image-rendering: pixelated;
      pointer-events: none;
      transition: transform 0.08s ease;
      display: block;
    }

    .ui-toggle-btn:active img {
      transform: scale(0.92);
    }

    .hidden {
      display: none;
    }
  `;
  document.head.appendChild(styleEl);

  const rootContainer = document.createElement("div");
  rootContainer.id = "empire-ui-root";
  rootContainer.innerHTML = `
    <div id="panel-layer" class="panel-layer">
      <div id="construction-panel" class="construction-panel hidden">
        <img
          id="construction-panel-img"
          src="${CONSTRUCTION_FRAME_SRC}"
          alt="Construction Panel"
        />
        <div id="construction-scrollbox" class="construction-scrollbox">
          <div id="construction-grid" class="construction-grid"></div>
        </div>
      </div>
    </div>

    <div id="decree-overlay" class="decree-overlay hidden">
      <div id="decree-scroll" class="decree-scroll">
        <img
          id="decree-scroll-img"
          src="${ROYAL_DECREE_SRC}"
          alt="Scroll of the Royal Decree"
        />
        <div id="decree-content" class="decree-content"></div>
        <div id="decree-choices" class="decree-choices hidden">
          <button id="decree-left-btn" type="button" class="decree-choice-btn">
            <img src="${BUTTON_FRAME_SRC}" alt="" class="choice-frame" />
            <span id="decree-left-label" class="choice-label"></span>
          </button>
          <button id="decree-right-btn" type="button" class="decree-choice-btn">
            <img src="${BUTTON_FRAME_SRC}" alt="" class="choice-frame" />
            <span id="decree-right-label" class="choice-label"></span>
          </button>
        </div>
        <div id="decree-page-hint" class="decree-page-hint"></div>
      </div>
    </div>

    <div id="warn-modal" class="warn-modal hidden"></div>

    <div class="ui-dock">
      <div id="menu-bar" class="menu-bar-wrap hidden is-closed">
        <img
          id="menu-bar-img"
          src="${MENU_BAR_SRC}"
          alt="Menu bar"
        />
        <div id="menu-scroll" class="menu-scroll"></div>
      </div>

      <button
        id="ui-toggle-btn"
        type="button"
        aria-label="Toggle UI Menu"
        aria-expanded="false"
        class="ui-toggle-btn"
      >
        <img
          id="ui-toggle-img"
          src="${MENU_OPEN_SRC}"
          alt="Menu Open button"
        />
      </button>
    </div>
  `;
  document.body.appendChild(rootContainer);

  let IsMenuOpened = false;
  let closeTimer = null;
  let warnTimer = null;
  let typeTimer = null;

  const uiBtn = document.getElementById("ui-toggle-btn");
  const uiImg = document.getElementById("ui-toggle-img");
  const menuBar = document.getElementById("menu-bar");
  const menuScroll = document.getElementById("menu-scroll");
  const constructionPanel = document.getElementById("construction-panel");
  const constructionGrid = document.getElementById("construction-grid");
  const warnModal = document.getElementById("warn-modal");

  const decreeOverlay = document.getElementById("decree-overlay");
  const decreeScroll = document.getElementById("decree-scroll");
  const decreeContent = document.getElementById("decree-content");
  const decreeChoices = document.getElementById("decree-choices");
  const decreeLeftBtn = document.getElementById("decree-left-btn");
  const decreeRightBtn = document.getElementById("decree-right-btn");
  const decreeLeftLabel = document.getElementById("decree-left-label");
  const decreeRightLabel = document.getElementById("decree-right-label");
  const decreePageHint = document.getElementById("decree-page-hint");

  function showCenterWarning(message) {
    warnModal.textContent = message;
    warnModal.classList.remove("hidden");
    clearTimeout(warnTimer);
    warnTimer = setTimeout(() => {
      warnModal.classList.add("hidden");
    }, 2500);
  }

  const RoyalDecree = {
    isOpen: false,
    pages: [],
    pageIndex: 0,
    charIndex: 0,
    isTyping: false,
    typeSpeed: 22,
    onComplete: null,
    leftOption: null,
    rightOption: null,

    syncChoicesLayout() {
      const hasChoices = Boolean(this.leftOption || this.rightOption);
      decreeScroll.classList.toggle("has-choices", hasChoices);
      decreeChoices.classList.toggle("hidden", !hasChoices);

      if (hasChoices) {
        decreeLeftBtn.classList.toggle("hidden", !this.leftOption);
        decreeRightBtn.classList.toggle("hidden", !this.rightOption);
        decreeLeftLabel.textContent = this.leftOption?.label || "";
        decreeRightLabel.textContent = this.rightOption?.label || "";
      }
    },

    paginateText(rawText) {
      const clean = String(rawText ?? "").replace(/\r\n/g, "\n");
      if (!clean.trim()) return [""];

      const prevText = decreeContent.textContent;
      const prevHidden = decreeOverlay.classList.contains("hidden");
      decreeOverlay.classList.remove("hidden");

      const tokens = clean.split(/(\s+)/).filter(Boolean);
      const pages = [];
      let current = "";

      for (let i = 0; i < tokens.length; i++) {
        const candidate = current + tokens[i];
        decreeContent.textContent = candidate;
        if (decreeContent.scrollHeight > decreeContent.clientHeight && current !== "") {
          pages.push(current.trimStart());
          current = tokens[i].trimStart();
        } else {
          current = candidate;
        }
      }

      if (current.trim() !== "" || pages.length === 0) {
        pages.push(current.trimStart());
      }

      decreeContent.textContent = prevText;
      if (prevHidden) decreeOverlay.classList.add("hidden");
      return pages;
    },

    stopTyping() {
      clearTimeout(typeTimer);
      typeTimer = null;
      this.isTyping = false;
    },

    renderPage(index, instant = false) {
      this.stopTyping();
      this.pageIndex = index;
      const fullPageText = this.pages[this.pageIndex] || "";
      decreePageHint.textContent =
        this.pages.length > 1 ? `${this.pageIndex + 1}/${this.pages.length}` : "";

      if (instant) {
        this.charIndex = fullPageText.length;
        decreeContent.textContent = fullPageText;
        this.isTyping = false;
        return;
      }

      this.charIndex = 0;
      this.isTyping = true;
      decreeContent.textContent = "";

      const step = () => {
        if (!this.isOpen) return;
        this.charIndex++;
        decreeContent.textContent = fullPageText.slice(0, this.charIndex);
        if (this.charIndex < fullPageText.length) {
          typeTimer = setTimeout(step, this.typeSpeed);
        } else {
          this.isTyping = false;
        }
      };

      step();
    },

    Show(text, options = {}) {
      const {
        instant = false,
        typeSpeed = 22,
        onComplete = null,
        LeftOption = null,
        RightOption = null
      } = options;

      this.typeSpeed = typeSpeed;
      this.onComplete = onComplete;
      this.leftOption = LeftOption;
      this.rightOption = RightOption;
      this.isOpen = true;
      decreeOverlay.classList.remove("hidden");
      this.syncChoicesLayout();
      this.pages = this.paginateText(text);
      this.renderPage(0, instant);
    },

    SelectChoice(side) {
      if (!this.isOpen) return;
      const option = side === "left" ? this.leftOption : this.rightOption;
      this.Close();
      if (option && typeof option.onSelect === "function") {
        option.onSelect(option);
      }
    },

    Close() {
      this.stopTyping();
      this.isOpen = false;
      this.pages = [];
      this.pageIndex = 0;
      this.charIndex = 0;
      this.leftOption = null;
      this.rightOption = null;
      decreeContent.textContent = "";
      decreePageHint.textContent = "";
      this.syncChoicesLayout();
      decreeOverlay.classList.add("hidden");
      if (typeof this.onComplete === "function") {
        const cb = this.onComplete;
        this.onComplete = null;
        cb();
      }
    },

    HandleBackgroundClick() {
      if (!this.isOpen) return;
      this.stopTyping();
      if (this.pageIndex + 1 < this.pages.length) {
        this.renderPage(this.pageIndex + 1, false);
      } else {
        this.Close();
      }
    },

    HandleButtonClick() {
      if (!this.isOpen) return;
      if (this.isTyping) {
        this.renderPage(this.pageIndex, true);
        return;
      }
      if (this.pageIndex + 1 < this.pages.length) {
        this.renderPage(this.pageIndex + 1, false);
      } else {
        this.Close();
      }
    }
  };

  decreeOverlay.addEventListener("click", () => {
    RoyalDecree.HandleBackgroundClick();
  });

  decreeScroll.addEventListener("click", (e) => {
    e.stopPropagation();
    RoyalDecree.HandleButtonClick();
  });

  decreeLeftBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    RoyalDecree.SelectChoice("left");
  });

  decreeRightBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    RoyalDecree.SelectChoice("right");
  });

  const EmpireUI = {
    buttons: [],
    cards: [],
    panels: {
      construction: constructionPanel
    },
    activePanelKey: null,
    onPanelToggle: null,

    SetConstructionPanel(isOpen) {
      if (!constructionPanel) return;
      constructionPanel.classList.toggle("hidden", !isOpen);
      this.activePanelKey = isOpen ? "construction" : null;
    },

    CloseAllPanels() {
      Object.values(this.panels).forEach((panelEl) => {
        if (panelEl) {
          panelEl.classList.add("hidden");
        }
      });
      this.activePanelKey = null;
      this.buttons.forEach((btnEntry) => {
        if (btnEntry.isPanel) {
          btnEntry.panelOpen = false;
        }
      });
    },

    AddCard(config = {}) {
      const {
        StructureIconurl = "",
        StructureName = "",
        StructureLogicConnecter = null
      } = config;

      const card = document.createElement("button");
      card.type = "button";
      card.className = "build-card";
      card.setAttribute("aria-label", StructureName || "Structure Card");

      const frame = document.createElement("img");
      frame.src = CONSTRUCTION_CARD_FRAME_SRC;
      frame.alt = "";
      frame.className = "card-frame";
      card.appendChild(frame);

      if (StructureIconurl) {
        const preview = document.createElement("img");
        preview.src = StructureIconurl;
        preview.alt = StructureName || "Structure Icon";
        preview.className = "card-preview";
        card.appendChild(preview);
      }

      if (StructureName) {
        const nameEl = document.createElement("span");
        nameEl.className = "card-name";
        nameEl.textContent = StructureName;
        card.appendChild(nameEl);
      }

      const item = {
        element: card,
        structureIconurl: StructureIconurl,
        structureName: StructureName,
        structureLogicConnecter: StructureLogicConnecter
      };

      card.addEventListener("click", () => {
        if (typeof item.structureLogicConnecter === "function") {
          item.structureLogicConnecter(item);
        }
      });

      constructionGrid.appendChild(card);
      this.cards.push(item);
      return item;
    },

    AddButton(config = {}) {
      const {
        IconUrl = "",
        ButtonLogic = null,
        IsPanel = false,
        PanelKey = "construction",
        StopGameWhenOpen = false,
        StopGameLogic = null,
        Label = "UI Button"
      } = config;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ui-button";
      btn.setAttribute("aria-label", Label);
      btn.dataset.isPanel = String(Boolean(IsPanel));

      const frame = document.createElement("img");
      frame.src = BUTTON_FRAME_SRC;
      frame.alt = "";
      frame.className = "btn-frame";
      btn.appendChild(frame);

      if (IconUrl) {
        const icon = document.createElement("img");
        icon.src = IconUrl;
        icon.alt = Label;
        icon.className = "btn-icon";
        btn.appendChild(icon);
      }

      const entry = {
        element: btn,
        iconUrl: IconUrl,
        buttonLogic: ButtonLogic,
        isPanel: Boolean(IsPanel),
        panelKey: IsPanel ? PanelKey : null,
        stopGameWhenOpen: Boolean(IsPanel && StopGameWhenOpen),
        stopGameLogic: IsPanel ? StopGameLogic : null,
        panelOpen: false,
        remove() {
          btn.remove();
          EmpireUI.buttons = EmpireUI.buttons.filter((item) => item !== entry);
        }
      };

      btn.addEventListener("click", () => {
        if (entry.isPanel) {
          const nextState = !entry.panelOpen;
          EmpireUI.buttons.forEach((other) => {
            if (other !== entry && other.isPanel) {
              other.panelOpen = false;
            }
          });
          entry.panelOpen = nextState;

          if (entry.panelKey === "construction") {
            EmpireUI.SetConstructionPanel(entry.panelOpen);
          }

          if (entry.panelOpen && entry.stopGameWhenOpen) {
            if (typeof entry.stopGameLogic === "function") {
              entry.stopGameLogic(entry);
            } else {
              showCenterWarning("StopGameWhenOpen is enabled but StopGameLogic is missing");
            }
          }

          if (typeof EmpireUI.onPanelToggle === "function") {
            EmpireUI.onPanelToggle(entry);
          }
        }

        if (typeof entry.buttonLogic === "function") {
          entry.buttonLogic(entry);
        }
      });

      menuScroll.appendChild(btn);
      EmpireUI.buttons.push(entry);
      return entry;
    }
  };

  window.AddCard = (config) => EmpireUI.AddCard(config);
  window.AddButton = (config) => EmpireUI.AddButton(config);
  window.ShowRoyalDecree = (text, options) => RoyalDecree.Show(text, options);
  window.RoyalDecree = RoyalDecree;
  window.EmpireUI = EmpireUI;

  function syncMenuState() {
    uiImg.src = IsMenuOpened ? MENU_CLOSE_SRC : MENU_OPEN_SRC;
    uiImg.alt = IsMenuOpened ? "Menu Close button" : "Menu Open button";
    uiBtn.setAttribute("aria-expanded", String(IsMenuOpened));

    clearTimeout(closeTimer);

    if (IsMenuOpened) {
      menuBar.classList.remove("hidden");
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          menuBar.classList.remove("is-closed");
        });
      });
    } else {
      EmpireUI.CloseAllPanels();
      menuBar.classList.add("is-closed");
      closeTimer = setTimeout(() => {
        if (!IsMenuOpened) {
          menuBar.classList.add("hidden");
        }
      }, 140);
    }
  }

  uiBtn.addEventListener("click", () => {
    IsMenuOpened = !IsMenuOpened;
    syncMenuState();
  });

  syncMenuState();
})();
