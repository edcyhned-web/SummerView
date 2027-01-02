(() => {
  "use strict";

  const cfg = window.SUMMERVIEW_CONFIG || {};

  const I18N = {
    "zh-Hant": {
      pageTitle: "SummerView — 輕快、安靜的 Windows 看圖軟體",
      privPageTitle: "隱私權政策 — SummerView",
      navFeatures: "怎麼好用",
      navHowTo: "快速上手",
      navDownload: "下載",
      navChangelog: "更新日誌",
      navFeedback: "回報問題",
      navPrivacy: "隱私權",
      clPageTitle: "更新日誌 — SummerView",
      clTitle: "更新日誌",
      clSub: "只記錄使用者實際有感的新功能與問題修復。完整紀錄亦可於 GitHub 查閱。",
      clLatestTag: "最新版",
      cl550_1: "切換更穩定、不再閃屏：統一螢幕色彩管理與 HDR 狀態，底部縮圖滾輪預覽改走獨立顯示通道，解決停下回閃與跨色域跳色。",
      cl550_2: "護眼過渡與滾輪升清：單按左右鍵跳過模糊預覽直接高清漸變；拖曳縮圖滾輪停住 160ms 不需放手即自動升清。",
      cl550_3: "「收藏」融合進虛擬相簿：收藏成為系統唯一內建、永遠置頂且不可刪除的虛擬資料夾，與星標收藏即時同步。",
      cl550_4: "授權全文與商店合規：發佈包附齊完整授權條款全文，並備好 Microsoft Store 合規建置版本。",
      cl550_5: "細節修復：修復首頁顯示縮圖滾輪、頁尾裁切，並新增選擇性清除歷史紀錄選單。",
      cl541_1: "閒置零耗電與失焦修復：視窗切換或最小化時停止殘留動畫，確保閒置時 GPU 降回 0%。",
      cl541_2: "雲端硬碟防誤下載：瀏覽 OneDrive / iCloud 線上佔位圖時不再誤觸發整批下載，並強化低權限沙盒安全與隱私說明。",
      cl540_1: "焦距縮圖滾輪（Focus-Dial）預設開啟：底部浮現半透明縮圖條，停住滑鼠自動隱藏（按 G 切換），支援滑順慣性滾動、磁吸與邊界回彈。",
      cl540_2: "設定視窗 4 語系補齊：F5 設定視窗完整支援繁中、簡中、English、日本語，並復用常駐低權限解碼沙盒。",
      cl530_1: "照片牆即時多維搜尋：按 Ctrl+F 或 / 可依檔名、相機、鏡頭或拍攝日期篩選。",
      cl530_2: "沉浸幻燈片與批次挑片：支援淡入淡出防休眠幻燈片、一鍵整理挑片至 _Selected_ 子資料夾（支援 Ctrl+Z 復原），以及獨立浮動參考視窗。",
      cl530_3: "XMP 收藏同步與色彩修正：修正 Display P3 實況照片與 HDR 色調，收藏標記可安全同步至 .xmp 副檔。",
      cl510_1: "RAW 瀏覽與伴隨副檔：內嵌預覽極速開圖（按 J 單張切換全解碼）、RAW+JPG 配對摺疊、刪除改名同步處理 .xmp/.acr/.dop 等副檔、按 E 叫出外部修圖軟體。",
      cl510_2: "單行資訊列與雙欄設定：新增可選單行 EXIF 資訊列與雙欄 F5 設定視窗，支援螢幕 ICC 健康檢查。",
      cl500_1: "實況／動態照片與高速瀏覽：支援 iPhone（.livp / 配對影片）、Pixel、Samsung、OPPO、Xiaomi 動態照片自動播放一次（預設靜音），並大幅提升大資料夾載入與切圖速度。",
      clFeedbackCta: "發現問題或有建議？前往回報",
      clFullGithub: "查看 GitHub 完整日誌",
      fbPageTitle: "回報問題與建議 — SummerView",
      fbTitle: "回報問題與建議",
      fbSub: "為防止匿名灌水與無效回報，所有公開紀錄需透過 GitHub 登入並經開發者審核確認後，才會納入更新計畫。",
      fbBugTag: "閃退 / 顯示異常",
      fbBugTitle: "回報 Bug",
      fbBugDesc: "使用結構化表單填寫版本、Windows 環境與重現步驟，幫助我更快定位與修復問題。",
      fbBugBtn: "填寫 Bug 回報表單",
      fbFeatTag: "格式 / 新點子",
      fbFeatTitle: "功能建議",
      fbFeatDesc: "想支援某種相機 RAW 格式，或覺得某個操作可以更順手，歡迎提出來討論。",
      fbFeatBtn: "提交功能建議",
      fbListTag: "公開進度",
      fbListTitle: "查看已審核紀錄",
      fbListDesc: "可以先搜尋是否已經有人回報過同樣的問題，避免重複提交。",
      fbListBtn: "查看 Issues 列表",
      fbRuleTitle: "審核與隱私提醒",
      fbRule1: "所有回報均需通過開發者人工審核；無重現步驟、廣告或惡意灌水內容將直接關閉不予採納。",
      fbRule2: "GitHub Issues 為公開頁面，請勿上傳私人照片、身分資訊或包含個人路徑／GPS 的截圖。",
      fbRule3: "確認修復的項目會同步整理進更新日誌。",
      fbHelperTitle: "沒有 GitHub 帳號？先在這裡整理回報內容",
      fbHelperSub: "填寫後可一鍵複製標準格式，貼到小紅書評論區或寄給開發者（不會在本網頁自動送出任何資料）。",
      fbFieldType: "類型",
      fbOptBug: "Bug 問題回報",
      fbOptFeat: "功能 / 格式建議",
      fbFieldVer: "軟體版本",
      fbFieldWin: "Windows 版本",
      fbFieldFmt: "相關圖片格式（選填）",
      fbFieldDesc: "發生了什麼 / 操作步驟（必填）",
      fbCopyBtn: "檢查並複製回報範本",
      fbNeedMore: "請至少簡單寫下 8 個字以上的操作步驟或問題說明，方便確認與重現。",
      fbCopied: "已複製標準回報範本！可貼到評論區或私訊回報。",
      heroBadge: "免費 · 零廣告 · 打開就能用",
      heroTitle: "輕快、安靜，打開就能看圖",
      heroSub: "專為日常看照片與整理資料夾設計的 Windows 相片檢視器。手機實況照片、相機 RAW、漫畫壓縮包直接拖進來就能看，沒有多餘視窗與廣告。",
      btnInstaller: "下載安裝版 (.exe)",
      btnPortable: "攜帶版（免安裝）",
      sysReqShort: "Windows 10 / 11 (64 位元)",
      heroMirrorLink: "國內網盤備用下載",
      tabViewer: "單圖瀏覽與滾輪",
      tabGrid: "照片牆搜尋",
      tabAlbums: "虛擬相簿整理",
      tabInfo: "拍攝資訊與工具",
      menuFile: "檔案",
      menuView: "檢視",
      menuColor: "色彩",
      menuTools: "工具",
      menuWindow: "視窗",
      menuHelp: "說明",
      toggleThemeAria: "切換深淺色主題",
      dockGrid: "照片牆",
      mockSearchHint: "搜尋檔名、相機、鏡頭或日期…",
      mockSortPill: "依拍攝日期",
      sideOverview: "主頁總覽",
      sideFolders: "最近資料夾",
      sideRecent: "最近開啟",
      sideFavorites: "收藏照片",
      sideAlbums: "虛擬相簿",
      mockAlbumHeading: "我的虛擬相簿",
      mockAlbumSafe: "不複製原圖 · 移出也不會刪除檔案",
      album1Title: "週末海邊",
      album1Sub: "48 張照片",
      album2Title: "旅遊精選",
      album2Sub: "126 張照片",
      album3Title: "待修圖挑片",
      album3Sub: "32 張照片",
      mockInfoTitle: "拍攝資訊 (按 I 開關)",
      exifShutter: "快門",
      exifAperture: "光圈",
      exifFocal: "焦距",
      mockHist: "明暗分布",
      mockToolHint: "按 H 看直方圖 · 按 L 開放大鏡 · Ctrl+O 辨識圖中文字",
      exifCamera: "相機",
      wipeOrig: "原圖",
      wipeGraded: "調色",
      gridDensityLabel: "密度",
      previewHint: "拖動縮圖換圖 · 雙擊放大 · 點 LIVE 預覽",
      copiedToast: "已複製目前示範圖片名稱",
      moreToast: "在正式版中可開啟命令面板 (Ctrl+K) 搜尋全部功能",
      delToast: "網頁示範模式不刪除示範照片",
      searchPlaceholder: "搜尋檔名、相機、鏡頭或格式…",
      featTitle: "平常看照片，就該這麼順手",
      featSub: "不用學複雜設定，也不用擔心軟體拖慢電腦。你需要的小方便都放好了。",
      f1Title: "打開就看，不用等",
      f1Desc: "點開大資料夾或高畫素照片都非常俐落，放大縮小不卡頓；不用額外裝任何外掛或執行環境，開機直接用。",
      f2Title: "幾乎什麼圖都能直接開",
      f2Desc: "日常照片、iPhone 與安卓手機的實況動態照片、主流相機 RAW、PSD、漫畫壓縮包（ZIP / CBZ），甚至 PDF 拖進來就能看。",
      f3Title: "滑起來很跟手",
      f3Desc: "底部有可滑動的縮圖滾輪，停下會自動收起來不擋畫面；照片牆能直接搜尋檔名、相機或日期，看漫畫也有雙頁並排模式。",
      f4Title: "整理照片不怕誤刪",
      f4Desc: "「虛擬相簿」能跨資料夾分類精選照片，不會多佔一份硬碟空間，移出或刪相簿也不會動到原本的照片。",
      f5Title: "日常與攝影小工具齊全",
      f5Desc: "一鍵看快門光圈、離線複製圖中文字、量尺寸、畫紅框標註、順手旋轉或去除拍攝資訊；愛拍照也能快速挑片、同步修圖副檔並叫出修圖軟體。",
      f6Title: "安靜、乾淨、重視隱私",
      f6Desc: "零廣告、不彈窗、不收集個人資料，預設完全離線運作。所有設定與相簿都只留在你自己的電腦裡，從網路抓的檔案也會自動隔離保護。",
      howTitle: "三步就能開始用",
      howSub: "介面會自動跟著 Windows 語言切換（繁中、簡中、English、日本語）。",
      s1Title: "下載安裝版或攜帶版",
      s1Desc: "新手推薦直接執行安裝版（不需要管理員權限，升級會保留相簿）；喜歡乾淨不寫系統的人可選攜帶版，解壓後打開即可。",
      s2Title: "打開照片或整個資料夾",
      s2Desc: "直接把照片、資料夾或漫畫壓縮包拖進視窗。想從檔案總管雙擊就開，可在主頁按「設為預設程式」再去 Windows 設定選 SummerView。",
      s3Title: "順手瀏覽、整理或挑片",
      s3Desc: "用滾輪縮放或滑動底部縮圖條換圖；記不住快捷鍵也沒關係，隨時按 Ctrl+K 輸入關鍵字就能找到任何功能。",
      accShortcuts: "常用快捷鍵",
      kPrevNext: "上一張 / 下一張",
      kGrid: "打開照片牆",
      kSearch: "照片牆搜尋",
      kZoom11: "實際大小 / 回適應視窗",
      kInfo: "顯示拍攝資訊",
      kPalette: "搜尋所有功能",
      kOcr: "複製圖中文字（離線）",
      kEdit: "用外部修圖軟體開啟",
      kSlide: "沉浸式幻燈片",
      kSettings: "偏好設定 / 說明",
      accFormats: "支援哪些圖片與檔案格式？",
      fgCommon: "日常與網頁圖片",
      fgLive: "手機實況／動態照片",
      fgLiveDesc: "iPhone（.livp / 配對影片）、Pixel、Samsung、OPPO / OnePlus、Xiaomi 等常見動態照片，打開會自動播放一次或點標籤重播。",
      fgRaw: "相機 RAW 原始檔",
      fgMore: "修圖檔、漫畫包與其他",
      fgMoreDesc: "PSD / PSB、HDR / EXR、DDS、ZIP / CBZ 漫畫壓縮包、PDF 檢視，並可讀取 PNG 內嵌的 SD WebUI / ComfyUI 繪圖參數。",
      accFaq: "常見小問題",
      faq1Q: "下載後 Windows 提示「已保護您的電腦」怎麼辦？",
      faq1A: "因為目前屬於公開測試版，尚未購買商業程式碼簽章憑證，系統會提示未知發行者。從官方 GitHub Releases 或下方指定網盤下載並核對 SHA-256 後，點選「其他資訊 → 仍要執行」即可。",
      faq2Q: "攜帶版要注意什麼？",
      faq2A: "解壓縮後請保持 codecs 資料夾和主程式在同一層，才能正常開啟 HEIC、AVIF、RAW 等格式。如果需要把設定與相簿全放進同資料夾，建立一個空的 portable.flag 檔案即可。",
      faq3Q: "從虛擬相簿移除照片，會刪掉原圖嗎？",
      faq3A: "不會。虛擬相簿只記錄照片的位置，移除或刪除相簿時，原本硬碟裡的照片都會完整保留。",
      dlTitle: "下載 SummerView",
      dlSub: "預設直接透過 GitHub Releases 下載，免費、無捆綁軟體。",
      dlTagRec: "推薦一般用戶",
      dlInstTitle: "安裝版 (.exe)",
      dlInstDesc: "免系統管理員權限，自動建立捷徑並可選擇註冊 Windows 預設相片檢視器與檔案總管縮圖，日後升級完整保留你的設定與相簿。",
      dlInstBtn: "前往 GitHub 下載安裝版",
      dlTagPort: "免安裝 / 隨身攜帶",
      dlPortTitle: "攜帶版 (.zip)",
      dlPortDesc: "解壓縮到任意可寫入的資料夾就能打開（請保留同層的 codecs 資料夾）。適合放在隨身碟或不想寫入系統的人。",
      dlPortBtn: "前往 GitHub 下載攜帶版",
      mirrorTitle: "國內備用網盤下載",
      mirrorSub: "如果 GitHub 下載速度較慢，也可以使用以下備用網盤。",
      copyCode: "複製提取碼",
      copiedCode: "已複製提取碼：",
      sysNote: "系統需求：Windows 10（22H2 以上）或 Windows 11，64 位元（x64）與支援 Direct3D 11 的顯示卡。",
      currentVerPrefix: "目前線上版本：",
      linkReleases: "所有版本",
      linkChangelog: "更新日誌",
      linkSecurity: "校驗與安全說明",
      linkIssues: "問題回報",
      footerTag: "專注、安靜的 Windows 看圖體驗",
      footerManual: "使用說明書",
      footerLicense: "授權聲明",
      footerNotices: "第三方元件",
      privBack: "← 返回 SummerView 首頁",
      privBackHome: "首頁",
      privTitle: "隱私權政策",
      privUpdated: "最後更新：2026-12-31",
      priv1Title: "一句話摘要",
      priv1Body: "SummerView 是一款完全在你的電腦本機運行的 Windows 相片檢視器。我們不要求註冊帳號、不內嵌廣告、不植入統計或遙測程式，也不會上傳或收集你的照片、檔名或任何個人資料。",
      priv2Title: "資料會存在哪裡？",
      priv2Item1: "一般安裝版：設定、縮圖快取與虛擬相簿紀錄（homehub.bin）僅儲存在你的電腦 %LOCALAPPDATA%\\Win10ImageViewer\\ 目錄中。",
      priv2Item2: "攜帶模式（同層存在 portable.flag）：所有資料僅儲存在程式資料夾內的 data\\ 目錄。",
      priv2Item3: "文字辨識（OCR）功能直接呼叫 Windows 內建的離線辨識元件，影像不會離開你的電腦。",
      priv2Item4: "你可以隨時刪除本地資料夾或使用內建備份／清除快取功能，完全掌握自己的資料。",
      priv3Title: "網路連線說明",
      priv3Item1: "一般看圖、整理相簿與使用各項工具時，SummerView 不會自動發起背景網路連線。",
      priv3Item2: "獨立下載版僅在你主動點擊「檢查更新」時，才會向 GitHub Releases 發出單次查詢，不夾帶個人識別資訊。",
      priv3Item3: "未來若發佈 Microsoft Store 版本，該版本將移除外部自動更新查詢，完全交由商店管理更新。",
      priv4Title: "關於本官方網站",
      priv4Body: "本網站不使用追蹤 Cookie 或第三方廣告分析腳本，僅啟用無 Cookie、不識別個人身分的 Cloudflare 基礎訪問統計。你的語言偏好與深淺色主題僅儲存在瀏覽器的 localStorage 中。當你點擊下載按鈕時，會直接前往 GitHub Releases 或你選擇的備用網盤服務，該等外部服務將適用其各自的隱私權政策。",
      priv5Title: "聯絡與問題回報",
      priv5Body: "若對本隱私權政策或軟體安全性有任何疑問，歡迎前往官方 GitHub Issues 回報："
    },
    "zh-Hans": {
      pageTitle: "SummerView — 轻快、安静的 Windows 看图软件",
      privPageTitle: "隐私政策 — SummerView",
      navFeatures: "怎么好用",
      navHowTo: "快速上手",
      navDownload: "下载",
      navChangelog: "更新日志",
      navFeedback: "反馈问题",
      navPrivacy: "隐私政策",
      clPageTitle: "更新日志 — SummerView",
      clTitle: "更新日志",
      clSub: "只记录用户实际有感的新功能与问题修复。完整记录也可在 GitHub 查阅。",
      clLatestTag: "最新版",
      cl550_1: "切换更稳定、不再闪屏：统一屏幕色彩管理与 HDR 状态，底部缩略图滚轮预览改走独立显示通道，解决停下回闪与跨色域跳色。",
      cl550_2: "护眼过渡与滚轮升清：单按左右键跳过模糊预览直接高清渐变；拖拽缩略图滚轮停住 160ms 无需松手即自动升清。",
      cl550_3: "“收藏”融合进虚拟相册：收藏成为系统唯一内建、永远置顶且不可删除的虚拟文件夹，与星标收藏实时同步。",
      cl550_4: "授权全文与商店合规：发布包附齐完整授权条款全文，并备好 Microsoft Store 合规构建版本。",
      cl550_5: "细节修复：修复首页显示缩略图滚轮、页脚裁切，并新增选择性清除历史记录菜单。",
      cl541_1: "闲置零耗电与失焦修复：窗口切换或最小化时停止残留动画，确保闲置时 GPU 降回 0%。",
      cl541_2: "云盘防误下载：浏览 OneDrive / iCloud 在线占位图时不再误触发整批下载，并强化低权限沙盒安全与隐私说明。",
      cl540_1: "焦距缩略图滚轮（Focus-Dial）默认开启：底部浮现半透明缩略图条，停住鼠标自动隐藏（按 G 切换），支持顺滑惯性滚动、磁吸与边界回弹。",
      cl540_2: "设置窗口 4 语系补齐：F5 设置窗口完整支持繁中、简中、English、日本語，并复用常驻低权限解码沙盒。",
      cl530_1: "照片墙实时多维搜索：按 Ctrl+F 或 / 可按文件名、相机、镜头或拍摄日期筛选。",
      cl530_2: "沉浸幻灯片与批量挑片：支持淡入淡出防休眠幻灯片、一键整理挑片至 _Selected_ 子文件夹（支持 Ctrl+Z 撤销），以及独立浮动参考窗口。",
      cl530_3: "XMP 收藏同步与色彩修正：修正 Display P3 实况照片与 HDR 色调，收藏标记可安全同步至 .xmp 副文件。",
      cl510_1: "RAW 浏览与伴随副文件：内嵌预览极速开图（按 J 单张切换全解码）、RAW+JPG 配对折叠、删除改名同步处理 .xmp/.acr/.dop 等副文件、按 E 唤起外部修图软件。",
      cl510_2: "单行信息栏与双栏设置：新增可选单行 EXIF 信息栏与双栏 F5 设置窗口，支持屏幕 ICC 健康检查。",
      cl500_1: "实况／动态照片与高速浏览：支持 iPhone（.livp / 配对视频）、Pixel、Samsung、OPPO、Xiaomi 动态照片自动播放一次（默认静音），并大幅提升大文件夹加载与切图速度。",
      clFeedbackCta: "发现问题或有建议？前往反馈",
      clFullGithub: "查看 GitHub 完整日志",
      fbPageTitle: "反馈问题与建议 — SummerView",
      fbTitle: "反馈问题与建议",
      fbSub: "为防止匿名灌水与无效反馈，所有公开记录需通过 GitHub 登录并经开发者审核确认后，才会纳入更新计划。",
      fbBugTag: "闪退 / 显示异常",
      fbBugTitle: "报告 Bug",
      fbBugDesc: "使用结构化表单填写版本、Windows 环境与复现步骤，帮助我更快定位与修复问题。",
      fbBugBtn: "填写 Bug 报告表单",
      fbFeatTag: "格式 / 新点子",
      fbFeatTitle: "功能建议",
      fbFeatDesc: "想支持某种相机 RAW 格式，或觉得某个操作可以更顺手，欢迎提出来讨论。",
      fbFeatBtn: "提交功能建议",
      fbListTag: "公开进度",
      fbListTitle: "查看已审核记录",
      fbListDesc: "可以先搜索是否已经有人报告过同样的问题，避免重复提交。",
      fbListBtn: "查看 Issues 列表",
      fbRuleTitle: "审核与隐私提醒",
      fbRule1: "所有反馈均需通过开发者人工审核；无复现步骤、广告或恶意灌水内容将直接关闭不予采纳。",
      fbRule2: "GitHub Issues 为公开页面，请勿上传私人照片、身份信息或包含个人路径／GPS 的截图。",
      fbRule3: "确认修复的项目会同步整理进更新日志。",
      fbHelperTitle: "没有 GitHub 账号？先在这里整理反馈内容",
      fbHelperSub: "填写后可一键复制标准格式，贴到小红书评论区或发给开发者（不会在本网页自动提交任何数据）。",
      fbFieldType: "类型",
      fbOptBug: "Bug 问题报告",
      fbOptFeat: "功能 / 格式建议",
      fbFieldVer: "软件版本",
      fbFieldWin: "Windows 版本",
      fbFieldFmt: "相关图片格式（选填）",
      fbFieldDesc: "发生了什么 / 操作步骤（必填）",
      fbCopyBtn: "检查并复制反馈模板",
      fbNeedMore: "请至少简单写下 8 个字以上的操作步骤或问题描述，方便确认与复现。",
      fbCopied: "已复制标准反馈模板！可贴到评论区或私信反馈。",
      heroBadge: "免费 · 零广告 · 打开就能用",
      heroTitle: "轻快、安静，打开就能看图",
      heroSub: "专为日常看照片与整理文件夹设计的 Windows 看图软件。手机实况照片、相机 RAW、漫画压缩包直接拖进来就能看，没有多余弹窗与广告。",
      btnInstaller: "下载安装版 (.exe)",
      btnPortable: "便携版（免安装）",
      sysReqShort: "Windows 10 / 11 (64 位)",
      heroMirrorLink: "国内网盘备用下载",
      tabViewer: "单图浏览与滚轮",
      tabGrid: "照片墙搜索",
      tabAlbums: "虚拟相册整理",
      tabInfo: "拍摄信息与工具",
      menuFile: "文件",
      menuView: "查看",
      menuColor: "色彩",
      menuTools: "工具",
      menuWindow: "窗口",
      menuHelp: "帮助",
      toggleThemeAria: "切换深浅色主题",
      dockGrid: "照片墙",
      mockSearchHint: "搜索文件名、相机、镜头或日期…",
      mockSortPill: "按拍摄日期",
      sideOverview: "主页总览",
      sideFolders: "最近文件夹",
      sideRecent: "最近打开",
      sideFavorites: "收藏照片",
      sideAlbums: "虚拟相册",
      mockAlbumHeading: "我的虚拟相册",
      mockAlbumSafe: "不复制原图 · 移出也不会删除文件",
      album1Title: "周末海边",
      album1Sub: "48 张照片",
      album2Title: "旅行精选",
      album2Sub: "126 张照片",
      album3Title: "待修图挑片",
      album3Sub: "32 张照片",
      mockInfoTitle: "拍摄信息 (按 I 开关)",
      exifShutter: "快门",
      exifAperture: "光圈",
      exifFocal: "焦距",
      mockHist: "明暗分布",
      mockToolHint: "按 H 看直方图 · 按 L 开放大镜 · Ctrl+O 识别图中文字",
      exifCamera: "相机",
      wipeOrig: "原图",
      wipeGraded: "调色",
      gridDensityLabel: "密度",
      previewHint: "拖动缩略图换图 · 双击放大 · 点 LIVE 预览",
      copiedToast: "已复制当前示范图片名称",
      moreToast: "在正式版中可打开命令面板 (Ctrl+K) 搜索全部功能",
      delToast: "网页示范模式不删除示范照片",
      searchPlaceholder: "搜索文件名、相机、镜头或格式…",
      featTitle: "平时看照片，就该这么顺手",
      featSub: "不用学复杂设置，也不用担心软件拖慢电脑。你需要的小方便都放好了。",
      f1Title: "打开就看，不用等",
      f1Desc: "点开大文件夹或高像素照片都非常利落，放大缩小不卡顿；不用额外装任何插件或运行环境，开机直接用。",
      f2Title: "几乎什么图都能直接开",
      f2Desc: "日常照片、iPhone 和安卓手机的实况动态照片、主流相机 RAW、PSD、漫画压缩包（ZIP / CBZ），甚至 PDF 拖进来就能看。",
      f3Title: "滑起来很跟手",
      f3Desc: "底部有可滑动的缩略图滚轮，停下会自动收起不挡画面；照片墙能直接搜索文件名、相机或日期，看漫画也有双页并排模式。",
      f4Title: "整理照片不怕误删",
      f4Desc: "“虚拟相册”能跨文件夹分类精选照片，不会多占一份硬盘空间，移出或删相册也不会动到原本的照片。",
      f5Title: "日常与摄影小工具齐全",
      f5Desc: "一键看快门光圈、离线复制图中文字、量尺寸、画红框标注、顺手旋转或去除拍摄信息；爱拍照也能快速挑片、同步修图副档并唤起修图软件。",
      f6Title: "安静、干净、重视隐私",
      f6Desc: "零广告、不弹窗、不收集个人资料，默认完全离线运行。所有设置与相册都只留在你自己的电脑里，从网上下载的文件也会自动隔离保护。",
      howTitle: "三步就能开始用",
      howSub: "界面会自动跟随 Windows 语言切换（简中、繁中、English、日本語）。",
      s1Title: "下载安装版或便携版",
      s1Desc: "新手推荐直接运行安装版（不需要管理员权限，升级会保留相册）；喜欢干净不写系统的人可选便携版，解压后打开即可。",
      s2Title: "打开照片或整个文件夹",
      s2Desc: "直接把照片、文件夹或漫画压缩包拖进窗口。想在资源管理器双击就开，可在主页点“设为默认程序”再去 Windows 设置选 SummerView。",
      s3Title: "顺手浏览、整理或挑片",
      s3Desc: "用滚轮缩放或滑动底部缩略图条换图；记不住快捷键也没关系，随时按 Ctrl+K 输入关键字就能找到任何功能。",
      accShortcuts: "常用快捷键",
      kPrevNext: "上一张 / 下一张",
      kGrid: "打开照片墙",
      kSearch: "照片墙搜索",
      kZoom11: "实际大小 / 回适应窗口",
      kInfo: "显示拍摄信息",
      kPalette: "搜索所有功能",
      kOcr: "复制图中文字（离线）",
      kEdit: "用外部修图软件打开",
      kSlide: "沉浸式幻灯片",
      kSettings: "偏好设置 / 帮助",
      accFormats: "支持哪些图片与文件格式？",
      fgCommon: "日常与网页图片",
      fgLive: "手机实况 / 动态照片",
      fgLiveDesc: "iPhone（.livp / 配对视频）、Pixel、Samsung、OPPO / OnePlus、Xiaomi 等常见动态照片，打开会自动播放一次或点标签重播。",
      fgRaw: "相机 RAW 原始文件",
      fgMore: "修图文件、漫画包与其他",
      fgMoreDesc: "PSD / PSB、HDR / EXR、DDS、ZIP / CBZ 漫画压缩包、PDF 查看，并可读取 PNG 内嵌的 SD WebUI / ComfyUI 绘图参数。",
      accFaq: "常见小问题",
      faq1Q: "下载后 Windows 提示“已保护你的电脑”怎么办？",
      faq1A: "因为目前属于公开测试版，尚未购买商业代码签名证书，系统会提示未知发布者。从官方 GitHub Releases 或下方指定网盘下载并核对 SHA-256 后，点击“更多信息 → 仍要运行”即可。",
      faq2Q: "便携版要注意什么？",
      faq2A: "解压后请保持 codecs 文件夹和主程序在同一层，才能正常打开 HEIC、AVIF、RAW 等格式。如果需要把设置与相册全放进同文件夹，新建一个空的 portable.flag 文件即可。",
      faq3Q: "从虚拟相册移除照片，会删掉原图吗？",
      faq3A: "不会。虚拟相册只记录照片的位置，移除或删除相册时，原本硬盘里的照片都会完整保留。",
      dlTitle: "下载 SummerView",
      dlSub: "默认直接通过 GitHub Releases 下载，免费、无捆绑软件。",
      dlTagRec: "推荐普通用户",
      dlInstTitle: "安装版 (.exe)",
      dlInstDesc: "免管理员权限，自动创建快捷方式并可选择注册 Windows 默认照片查看器与资源管理器缩略图，日后升级完整保留你的设置与相册。",
      dlInstBtn: "前往 GitHub 下载安装版",
      dlTagPort: "免安装 / 随身携带",
      dlPortTitle: "便携版 (.zip)",
      dlPortDesc: "解压到任意可写入的文件夹就能打开（请保留同层的 codecs 文件夹）。适合放在 U 盘或不想写入系统的人。",
      dlPortBtn: "前往 GitHub 下载便携版",
      mirrorTitle: "国内备用网盘下载",
      mirrorSub: "如果 GitHub 下载速度较慢，也可以使用以下备用网盘。",
      copyCode: "复制提取码",
      copiedCode: "已复制提取码：",
      sysNote: "系统要求：Windows 10（22H2 以上）或 Windows 11，64 位（x64）与支持 Direct3D 11 的显卡。",
      currentVerPrefix: "当前线上版本：",
      linkReleases: "所有版本",
      linkChangelog: "更新日志",
      linkSecurity: "校验与安全说明",
      linkIssues: "问题反馈",
      footerTag: "专注、安静的 Windows 看图体验",
      footerManual: "使用说明书",
      footerLicense: "授权声明",
      footerNotices: "第三方组件",
      privBack: "← 返回 SummerView 首页",
      privBackHome: "首页",
      privTitle: "隐私政策",
      privUpdated: "最后更新：2026-12-31",
      priv1Title: "一句话摘要",
      priv1Body: "SummerView 是一款完全在你的电脑本地运行的 Windows 照片查看器。我们不要求注册账号、不内嵌广告、不植入统计或遥测程序，也不会上传或收集你的照片、文件名或任何个人资料。",
      priv2Title: "数据会存在哪里？",
      priv2Item1: "一般安装版：设置、缩略图缓存与虚拟相册记录（homehub.bin）仅储存在你的电脑 %LOCALAPPDATA%\\Win10ImageViewer\\ 目录中。",
      priv2Item2: "便携模式（同层存在 portable.flag）：所有数据仅储存在程序文件夹内的 data\\ 目录。",
      priv2Item3: "文字识别（OCR）功能直接调用 Windows 内置的离线识别组件，图像不会离开你的电脑。",
      priv2Item4: "你可以随时删除本地文件夹或使用内置备份／清除缓存功能，完全掌握自己的数据。",
      priv3Title: "网络连接说明",
      priv3Item1: "一般看图、整理相册与使用各项工具时，SummerView 不会自动发起后台网络连接。",
      priv3Item2: "独立下载版仅在你主动点击“检查更新”时，才会向 GitHub Releases 发出单次查询，不携带个人识别信息。",
      priv3Item3: "未来若发布 Microsoft Store 版本，该版本将移除外部自动更新查询，完全交由商店管理更新。",
      priv4Title: "关于本官方网站",
      priv4Body: "本网站不使用追踪 Cookie 或第三方广告分析脚本，仅启用无 Cookie、不识别个人身份的 Cloudflare 基础访问统计。你的语言偏好与深浅色主题仅保存在浏览器的 localStorage 中。当你点击下载按钮时，会直接前往 GitHub Releases 或你选择的备用网盘服务，这些外部服务适用其各自的隐私政策。",
      priv5Title: "联系与问题反馈",
      priv5Body: "若对本隐私政策或软件安全性有任何疑问，欢迎前往官方 GitHub Issues 反馈："
    },
    "en": {
      pageTitle: "SummerView — Fast, Quiet Photo Viewer for Windows",
      privPageTitle: "Privacy Policy — SummerView",
      navFeatures: "Features",
      navHowTo: "Quick Start",
      navDownload: "Download",
      navChangelog: "Changelog",
      navFeedback: "Feedback",
      navPrivacy: "Privacy",
      clPageTitle: "Changelog — SummerView",
      clTitle: "Changelog",
      clSub: "User-facing updates and fixes. Full history is also available on GitHub.",
      clLatestTag: "Latest",
      cl550_1: "Flicker-free color switching: unified display color management and HDR state with a dedicated Focus-Dial preview path to eliminate post-stop flashes and gamut jumps.",
      cl550_2: "Softer transitions & drag-dwell HD: single arrow-key steps crossfade cleanly to full detail; pausing 160ms while dragging the Focus-Dial upgrades to HD without releasing.",
      cl550_3: "Favorites merged into Virtual Albums: Favorites is now the built-in, always-pinned, undeletable virtual folder synced with star picks.",
      cl550_4: "Full license texts & Store compliance: bundled complete third-party license notices and prepared the Microsoft Store compliant build.",
      cl550_5: "Polish & fixes: fixed Focus-Dial appearing on the home screen, footer clipping, and added selective history clearing.",
      cl541_1: "Zero idle GPU usage: halts residual animations when unfocused or minimized so GPU usage returns to 0% at idle.",
      cl541_2: "Cloud placeholder safety: avoids triggering unintended batch downloads on OneDrive / iCloud online-only files, and hardened Low-IL sandbox & privacy notes.",
      cl540_1: "Focus-Dial enabled by default: translucent bottom thumbnail dial with auto-hide (toggle with G), smooth inertia, magnetic snap, and rubber-band bounce.",
      cl540_2: "4-language Settings & persistent sandbox: completed zh-Hant, zh-Hans, English, and Japanese localization in F5 Settings and reused the Low-IL decode sandbox.",
      cl530_1: "Instant multi-field Grid search: press Ctrl+F or / to filter by filename, camera, lens, or date.",
      cl530_2: "Slideshow & batch culling: fade slideshow with keep-awake, one-click cull to _Selected_ subfolder (Ctrl+Z undo), and floating reference window.",
      cl530_3: "XMP favorites sync & color fixes: fixed Display P3 Live Photos and HDR tone mapping; favorite marks sync safely to .xmp sidecars.",
      cl510_1: "RAW workflow & sidecars: instant embedded preview (press J for full decode), RAW+JPG pairing, synced delete/rename for .xmp/.acr/.dop, and external editor launch (E).",
      cl510_2: "Single-line info bar & dual-pane Settings: optional EXIF strip, dual-column F5 Settings, and display ICC health check.",
      cl500_1: "Live/Motion Photos & faster browsing: auto-plays iPhone (.livp / paired video), Pixel, Samsung, OPPO, and Xiaomi motion photos once muted by default, with faster large-folder loading.",
      clFeedbackCta: "Found a bug or have an idea?",
      clFullGithub: "Full changelog on GitHub",
      fbPageTitle: "Feedback & Bug Reports — SummerView",
      fbTitle: "Feedback & Bug Reports",
      fbSub: "To prevent anonymous spam, public reports require GitHub sign-in and manual review before entering the roadmap.",
      fbBugTag: "Crash / Display Issue",
      fbBugTitle: "Report a Bug",
      fbBugDesc: "Share your version, Windows build, and repro steps via a structured form.",
      fbBugBtn: "Open Bug Report Form",
      fbFeatTag: "Format / Idea",
      fbFeatTitle: "Feature Request",
      fbFeatDesc: "Suggest a camera RAW format or workflow improvement.",
      fbFeatBtn: "Request a Feature",
      fbListTag: "Public Status",
      fbListTitle: "Reviewed Issues",
      fbListDesc: "Check if your issue has already been reported before posting.",
      fbListBtn: "Browse Issues",
      fbRuleTitle: "Moderation & Privacy",
      fbRule1: "Every report is manually reviewed; spam, ads, or empty reports are closed.",
      fbRule2: "GitHub Issues are public — never attach private photos, personal paths, or GPS screenshots.",
      fbRule3: "Verified fixes are summarized in the Changelog.",
      fbHelperTitle: "No GitHub account? Draft a clean report here",
      fbHelperSub: "Format your report locally and copy it to share elsewhere (nothing is sent from this page).",
      fbFieldType: "Type",
      fbOptBug: "Bug Report",
      fbOptFeat: "Feature / Format Request",
      fbFieldVer: "App Version",
      fbFieldWin: "Windows Version",
      fbFieldFmt: "Image Format (optional)",
      fbFieldDesc: "What happened / steps to reproduce (required)",
      fbCopyBtn: "Validate & Copy Template",
      fbNeedMore: "Please describe the issue or steps in at least 8 characters.",
      fbCopied: "Copied formatted report template!",
      heroBadge: "Free · Zero Ads · Ready to Use",
      heroTitle: "Fast, quiet photo viewing on Windows",
      heroSub: "A clean desktop viewer made for everyday browsing and organizing. Drag in photos, Live/Motion Photos, camera RAWs, or comic archives—no popups, no clutter.",
      btnInstaller: "Download Installer (.exe)",
      btnPortable: "Portable (.zip)",
      sysReqShort: "Windows 10 / 11 (64-bit)",
      heroMirrorLink: "Mirror downloads",
      tabViewer: "Viewer & Dial",
      tabGrid: "Photo Wall Search",
      tabAlbums: "Virtual Albums",
      tabInfo: "Photo Info & Tools",
      menuFile: "File",
      menuView: "View",
      menuColor: "Color",
      menuTools: "Tools",
      menuWindow: "Window",
      menuHelp: "Help",
      toggleThemeAria: "Toggle light or dark theme",
      dockGrid: "Wall",
      mockSearchHint: "Search filename, camera, lens, or date…",
      mockSortPill: "Date Taken",
      sideOverview: "Overview",
      sideFolders: "Recent Folders",
      sideRecent: "Recent Files",
      sideFavorites: "Favorites",
      sideAlbums: "Virtual Albums",
      mockAlbumHeading: "My Virtual Albums",
      mockAlbumSafe: "No copies made · Removing never deletes originals",
      album1Title: "Weekend Coast",
      album1Sub: "48 photos",
      album2Title: "Travel Picks",
      album2Sub: "126 photos",
      album3Title: "To Edit",
      album3Sub: "32 photos",
      mockInfoTitle: "Photo Info (Press I)",
      exifShutter: "Shutter",
      exifAperture: "Aperture",
      exifFocal: "Focal",
      mockHist: "Tone Distribution",
      mockToolHint: "H for histogram · L for loupe · Ctrl+O for offline text copy",
      exifCamera: "Camera",
      wipeOrig: "Original",
      wipeGraded: "Graded",
      gridDensityLabel: "Density",
      previewHint: "Drag thumbnails to browse · Double-click to zoom · Click LIVE",
      copiedToast: "Copied demo photo name",
      moreToast: "Press Ctrl+K in the desktop app to search all commands",
      delToast: "Demo photos cannot be deleted on the web preview",
      searchPlaceholder: "Search filename, camera, lens, or format…",
      featTitle: "Everything feels effortless",
      featSub: "No complicated setup and nothing slowing your PC down—just the conveniences you actually use.",
      f1Title: "Opens immediately, no waiting",
      f1Desc: "Big folders and high-resolution shots feel snappy to open and zoom. No extra runtimes or plugins required.",
      f2Title: "Opens almost anything",
      f2Desc: "Everyday photos, iPhone & Android Live/Motion Photos, major camera RAW formats, PSDs, comic archives (ZIP/CBZ), and even PDFs.",
      f3Title: "Smooth to browse",
      f3Desc: "Slide through photos with an auto-hiding thumbnail dial, search your photo wall by filename, camera, or date, and read comics side-by-side.",
      f4Title: "Organize without risk",
      f4Desc: "Virtual albums group favorites across folders without duplicating files. Removing a photo or album never deletes originals on disk.",
      f5Title: "Handy everyday & photo tools",
      f5Desc: "Quick EXIF info, offline text copy (OCR), ruler, quick annotations, rotation, and EXIF stripping—plus fast culling, sidecar sync, and external editor launch.",
      f6Title: "Quiet and private by default",
      f6Desc: "Zero ads, zero tracking, offline by default. Your settings and albums stay on your PC, and files downloaded from the web are opened in isolation.",
      howTitle: "Start in three simple steps",
      howSub: "Follows your Windows language automatically (English, Traditional/Simplified Chinese, Japanese).",
      s1Title: "Pick installer or portable",
      s1Desc: "The installer needs no admin rights and keeps your albums on upgrades. Prefer zero system setup? Unzip the portable edition and run it.",
      s2Title: "Open a photo or folder",
      s2Desc: "Drop files, folders, or comic archives onto the window. Click 'Set as Default' inside the app to choose SummerView in Windows Settings.",
      s3Title: "Browse, sort, or cull",
      s3Desc: "Zoom with the wheel or glide along the bottom thumbnail dial. Press Ctrl+K anytime to search for any command.",
      accShortcuts: "Common shortcuts",
      kPrevNext: "Previous / Next",
      kGrid: "Open Photo Wall",
      kSearch: "Search Photo Wall",
      kZoom11: "Actual 1:1 / Fit",
      kInfo: "Toggle Photo Info",
      kPalette: "Search All Actions",
      kOcr: "Copy Text (Offline OCR)",
      kEdit: "Open in External Editor",
      kSlide: "Slideshow",
      kSettings: "Settings / Help",
      accFormats: "Supported formats",
      fgCommon: "Everyday & Web Images",
      fgLive: "Live / Motion Photos",
      fgLiveDesc: "iPhone (.livp / paired video), Pixel, Samsung, OPPO / OnePlus, and Xiaomi motion photos—play automatically once or tap the badge to replay.",
      fgRaw: "Camera RAW",
      fgMore: "Editing, Archives & More",
      fgMoreDesc: "PSD / PSB, HDR / EXR, DDS, ZIP / CBZ comic archives, PDF viewing, and SD WebUI / ComfyUI metadata in PNG files.",
      accFaq: "Common questions",
      faq1Q: "Why does Windows show 'Windows protected your PC'?",
      faq1A: "As a public beta without a commercial code-signing certificate yet, SmartScreen may warn about an unknown publisher. Download only from official GitHub Releases or listed mirrors, verify SHA-256 if desired, then click More info → Run anyway.",
      faq2Q: "Anything to know about the portable edition?",
      faq2A: "Keep the codecs folder beside the main app so HEIC, AVIF, and RAW files open properly. To store settings and albums inside the same folder, add an empty portable.flag file.",
      faq3Q: "Does removing a photo from a virtual album delete it?",
      faq3A: "No. Virtual albums only store references. Your original files stay completely untouched on disk.",
      dlTitle: "Download SummerView",
      dlSub: "Downloaded directly from GitHub Releases—free with no bundled software.",
      dlTagRec: "Recommended",
      dlInstTitle: "Installer (.exe)",
      dlInstDesc: "No admin rights required. Adds shortcuts and optional default viewer / Explorer thumbnail registration while keeping your albums across upgrades.",
      dlInstBtn: "Download Installer on GitHub",
      dlTagPort: "No Install / Portable",
      dlPortTitle: "Portable (.zip)",
      dlPortDesc: "Extract to any writable folder and launch (keep the codecs folder beside it). Great for USB drives or clean systems.",
      dlPortBtn: "Download Portable on GitHub",
      mirrorTitle: "Alternative Mirror Downloads",
      mirrorSub: "Use these mirrors if GitHub downloads are slow in your region.",
      copyCode: "Copy code",
      copiedCode: "Copied code: ",
      sysNote: "Requirements: Windows 10 (22H2+) or Windows 11, 64-bit (x64) and a Direct3D 11 GPU.",
      currentVerPrefix: "Latest online release: ",
      linkReleases: "All Releases",
      linkChangelog: "Changelog",
      linkSecurity: "Security & Verify",
      linkIssues: "Report Issue",
      footerTag: "A focused, quiet Windows photo viewer",
      footerManual: "User Manual",
      footerLicense: "License",
      footerNotices: "Third-Party Notices",
      privBack: "← Back to SummerView",
      privBackHome: "Home",
      privTitle: "Privacy Policy",
      privUpdated: "Last updated: 2026-12-31",
      priv1Title: "Short Summary",
      priv1Body: "SummerView runs entirely locally on your Windows PC. There are no accounts, no ads, no analytics or telemetry, and we never upload or collect your photos, filenames, or personal data.",
      priv2Title: "Where Data Is Stored",
      priv2Item1: "Installed mode: Settings, thumbnail caches, and virtual albums (homehub.bin) stay inside %LOCALAPPDATA%\\Win10ImageViewer\\.",
      priv2Item2: "Portable mode (with portable.flag beside the app): Everything stays inside the local data\\ folder.",
      priv2Item3: "Offline OCR uses built-in Windows recognition components—images never leave your computer.",
      priv2Item4: "You can delete local folders or clear caches anytime for full control over your data.",
      priv3Title: "Network Access",
      priv3Item1: "SummerView makes no automatic background network requests during normal use.",
      priv3Item2: "The standalone edition checks GitHub Releases only when you manually click Check for Updates, with no personal identifiers sent.",
      priv3Item3: "Any future Microsoft Store edition removes external update checks entirely and uses Store updates.",
      priv4Title: "About This Website",
      priv4Body: "This site uses no tracking cookies or third-party ad analytics—only privacy-first, cookieless Cloudflare Web Analytics for aggregate traffic counts. Language and theme preferences are stored only in your browser's localStorage. Download links take you to GitHub Releases or selected mirror hosts, which have their own privacy policies.",
      priv5Title: "Contact & Issues",
      priv5Body: "If you have privacy or security questions, please reach out via GitHub Issues:"
    },
    "ja": {
      pageTitle: "SummerView — 軽快で静かな Windows 画像ビューアー",
      privPageTitle: "プライバシーポリシー — SummerView",
      navFeatures: "使いやすさ",
      navHowTo: "はじめ方",
      navDownload: "ダウンロード",
      navChangelog: "更新履歴",
      navFeedback: "報告・要望",
      navPrivacy: "プライバシー",
      clPageTitle: "更新履歴 — SummerView",
      clTitle: "更新履歴",
      clSub: "主な新機能と不具合修正をまとめています。完全版は GitHub で確認できます。",
      clLatestTag: "最新",
      cl550_1: "フリッカー解消と安定した色管理：カラーマネジメントと HDR 状態を統一し、下部ダイヤルのプレビュー経路を分離して色域ジャンプや停止後の点滅を解消。",
      cl550_2: "目に優しい切替とドラッグ高画質化：左右キー単押しは鮮明なままクロスフェードし、ダイヤル操作中に 160ms 止めると離さずに高画質化。",
      cl550_3: "「お気に入り」を仮想アルバムに統合：常に先頭固定・削除不可の組み込み仮想フォルダとなり、星マークと即時同期。",
      cl550_4: "ライセンス全文とストア準拠：サードパーティのライセンス全文を同梱し、Microsoft Store 準拠ビルドを整備。",
      cl550_5: "細部の修正：ホーム画面でのダイヤル誤表示やフッター見切れを修正し、選択式の履歴消去メニューを追加。",
      cl541_1: "アイドル時ゼロ負荷：非アクティブ・最小化時に残余アニメーションを停止し、GPU 使用率を 0% に維持。",
      cl541_2: "クラウド誤ダウンロード防止：OneDrive / iCloud のオンライン専用ファイルの誤取得を防止し、低権限サンドボックスとプライバシー説明を強化。",
      cl540_1: "Focus-Dial を既定で有効化：半透明サムネイルダイヤル（G キー切替）、滑らかな慣性・吸着・バウンドに対応。",
      cl540_2: "設定画面 4 言語対応：F5 設定を繁中・簡中・English・日本語に完全対応し、常駐サンドボックスを再利用。",
      cl530_1: "写真ウォール高速検索：Ctrl+F または / でファイル名・カメラ・レンズ・撮影日から絞り込み。",
      cl530_2: "スライドショーと一括セレクト：スリープ防止フェード再生、_Selected_ フォルダ整理（Ctrl+Z 対応）、フローティング参照ウィンドウ。",
      cl530_3: "XMP 同期と色調修正：Display P3 ライブ写真や HDR トーンを修正し、お気に入りを .xmp に安全同期。",
      cl510_1: "RAW 対応とサイドカー連動：内蔵プレビュー高速表示（J でフルデコード）、RAW+JPG ペア折りたたみ、.xmp/.acr/.dop 連動操作、外部編集起動（E）。",
      cl510_2: "1 行情報バーと 2 カラム設定：EXIF 情報バー、F5 設定画面、モニター ICC 健全性チェックを追加。",
      cl500_1: "ライブ／モーション写真と高速表示：iPhone（.livp／ペア動画）、Pixel、Samsung、OPPO、Xiaomi のモーション写真をミュートで 1 回自動再生。",
      clFeedbackCta: "不具合報告や要望を送る",
      clFullGithub: "GitHub で完全な履歴を見る",
      fbPageTitle: "不具合報告・要望 — SummerView",
      fbTitle: "不具合報告・要望",
      fbSub: "スパム防止のため、公開報告は GitHub ログインと開発者確認を経て更新計画に反映されます。",
      fbBugTag: "クラッシュ / 表示異常",
      fbBugTitle: "不具合を報告",
      fbBugDesc: "バージョン・Windows 環境・再現手順をフォームで送れます。",
      fbBugBtn: "不具合報告フォーム",
      fbFeatTag: "形式 / アイデア",
      fbFeatTitle: "機能リクエスト",
      fbFeatDesc: "対応してほしい RAW 形式や操作改善をお知らせください。",
      fbFeatBtn: "要望を送る",
      fbListTag: "公開進捗",
      fbListTitle: "確認済み一覧",
      fbListDesc: "重複投稿を避けるため、先に既存の報告をご確認ください。",
      fbListBtn: "Issues 一覧を見る",
      fbRuleTitle: "審査とプライバシー",
      fbRule1: "すべての報告は手動で確認します。内容不明・スパム等はクローズされます。",
      fbRule2: "GitHub Issues は公開ページです。個人写真や GPS 付きスクリーンショットは添付しないでください。",
      fbRule3: "修正済み項目は更新履歴に反映されます。",
      fbHelperTitle: "GitHub アカウントがない場合",
      fbHelperSub: "ここで定型文を整えてコピーできます（このページから自動送信はされません）。",
      fbFieldType: "種別",
      fbOptBug: "不具合報告",
      fbOptFeat: "機能・形式要望",
      fbFieldVer: "アプリバージョン",
      fbFieldWin: "Windows バージョン",
      fbFieldFmt: "画像形式（任意）",
      fbFieldDesc: "状況・再現手順（必須）",
      fbCopyBtn: "確認してテンプレートをコピー",
      fbNeedMore: "8文字以上で状況や手順を入力してください。",
      fbCopied: "定型テンプレートをコピーしました。",
      heroBadge: "無料 · 広告ゼロ · すぐ使える",
      heroTitle: "軽快で静か、開けばすぐ見られる",
      heroSub: "普段の写真閲覧とフォルダ整理のために作った Windows 画像ビューアー。スマホのライブ写真、カメラ RAW、コミック圧縮ファイルもドラッグするだけで開けます。",
      btnInstaller: "インストーラー (.exe)",
      btnPortable: "ポータブル版 (.zip)",
      sysReqShort: "Windows 10 / 11 (64-bit)",
      heroMirrorLink: "ミラーからダウンロード",
      tabViewer: "単一表示とダイヤル",
      tabGrid: "写真一覧検索",
      tabAlbums: "仮想アルバム整理",
      tabInfo: "撮影情報とツール",
      menuFile: "ファイル",
      menuView: "表示",
      menuColor: "カラー",
      menuTools: "ツール",
      menuWindow: "ウィンドウ",
      menuHelp: "ヘルプ",
      toggleThemeAria: "ライト／ダークテーマを切り替え",
      dockGrid: "一覧",
      mockSearchHint: "ファイル名・カメラ・レンズ・日付で検索…",
      mockSortPill: "撮影日順",
      sideOverview: "ホーム概要",
      sideFolders: "最近のフォルダ",
      sideRecent: "最近開いた項目",
      sideFavorites: "お気に入り",
      sideAlbums: "仮想アルバム",
      mockAlbumHeading: "仮想アルバム",
      mockAlbumSafe: "コピー不要 · 削除しても元画像は残ります",
      album1Title: "週末の海辺",
      album1Sub: "48 枚",
      album2Title: "旅行ベスト",
      album2Sub: "126 枚",
      album3Title: "現像候補",
      album3Sub: "32 枚",
      mockInfoTitle: "撮影情報 (I キー)",
      exifShutter: "シャッター",
      exifAperture: "絞り",
      exifFocal: "焦点距離",
      mockHist: "明るさ分布",
      mockToolHint: "H でヒストグラム · L でルーペ · Ctrl+O で文字コピー",
      exifCamera: "カメラ",
      wipeOrig: "元画像",
      wipeGraded: "調整後",
      gridDensityLabel: "密度",
      previewHint: "サムネイルをドラッグで切替 · ダブルクリックで拡大 · LIVE で再生",
      copiedToast: "デモ写真名をコピーしました",
      moreToast: "デスクトップ版では Ctrl+K で全機能を検索できます",
      delToast: "Web デモでは写真は削除されません",
      searchPlaceholder: "ファイル名・カメラ・レンズ・形式で検索…",
      featTitle: "毎日の写真閲覧が、こんなに気軽に",
      featSub: "難しい設定はいりません。パソコンを重くせず、必要な便利さだけをまとめました。",
      f1Title: "待たずにすぐ開く",
      f1Desc: "大きなフォルダや高画素写真も軽快に表示。拡大・縮小も滑らかで、追加の実行環境は不要です。",
      f2Title: "ほとんどの形式に対応",
      f2Desc: "一般的な写真、iPhone / Android のライブ・モーション写真、各社カメラ RAW、PSD、ZIP / CBZ コミック、PDF までそのまま開けます。",
      f3Title: "なめらかな操作感",
      f3Desc: "下のサムネイルダイヤルでサッと切替でき、止まると自動で隠れます。写真一覧の検索や見開き閲覧にも対応。",
      f4Title: "整理しても消えない安心感",
      f4Desc: "仮想アルバムは元画像を複製せず、フォルダをまたいで分類可能。外したりアルバムを消しても元ファイルは残ります。",
      f5Title: "日常にも撮影にも便利な道具",
      f5Desc: "撮影情報表示、オフライン文字認識、定規、簡易注釈、回転・EXIF 削除から、セレクト作業や外部エディタ起動まで。",
      f6Title: "静かでプライバシー重視",
      f6Desc: "広告ゼロ・収集ゼロ・既定でオフライン動作。設定やアルバムは PC 内にのみ保存され、ネット取得ファイルは保護環境で開きます。",
      howTitle: "3 ステップですぐ開始",
      howSub: "Windows の言語に合わせて自動表示（日本語 / 繁体字 / 簡体字 / English）。",
      s1Title: "インストール版かポータブル版を選ぶ",
      s1Desc: "管理者権限不要のインストール版がおすすめ（更新時もアルバム維持）。環境を汚したくない場合はポータブル版を解凍するだけです。",
      s2Title: "写真やフォルダを開く",
      s2Desc: "写真・フォルダ・CBZ をウィンドウにドラッグ。既定アプリにする場合はホームから設定画面を開いて選べます。",
      s3Title: "閲覧・整理・セレクト",
      s3Desc: "ホイールや下のサムネイルで移動。操作に迷ったら Ctrl+K で機能名を検索できます。",
      accShortcuts: "よく使うショートカット",
      kPrevNext: "前へ / 次へ",
      kGrid: "写真一覧を開く",
      kSearch: "一覧を検索",
      kZoom11: "等倍 1:1 / 画面に合わせる",
      kInfo: "撮影情報を表示",
      kPalette: "すべての機能を検索",
      kOcr: "画像内テキストをコピー",
      kEdit: "外部ソフトで編集",
      kSlide: "スライドショー",
      kSettings: "設定 / ヘルプ",
      accFormats: "対応フォーマット",
      fgCommon: "日常・Web 画像",
      fgLive: "ライブ / モーション写真",
      fgLiveDesc: "iPhone (.livp / ペア動画)、Pixel、Samsung、OPPO / OnePlus、Xiaomi などの動き付き写真に対応。",
      fgRaw: "カメラ RAW",
      fgMore: "編集形式・書庫など",
      fgMoreDesc: "PSD / PSB、HDR / EXR、DDS、ZIP / CBZ コミック圧縮、PDF 閲覧、PNG 内の SD WebUI / ComfyUI 生成情報表示に対応。",
      accFaq: "よくある質問",
      faq1Q: "Windows の保護警告が表示されたら？",
      faq1A: "公開ベータのため商用コード署名証明書が未適用です。公式 GitHub Releases または案内ミラーから取得し、SHA-256 を確認のうえ「詳細情報 → 実行」を選んでください。",
      faq2Q: "ポータブル版の注意点は？",
      faq2A: "codecs フォルダを本体と同じ階層に置いてください。設定やアルバムを同フォルダ内に保存したい場合は空の portable.flag を作成します。",
      faq3Q: "仮想アルバムから外すと元画像は消えますか？",
      faq3A: "いいえ。仮想アルバムは参照情報のみを保存するため、元ファイルはそのまま残ります。",
      dlTitle: "SummerView をダウンロード",
      dlSub: "GitHub Releases から直接ダウンロードできます（無料・バンドルなし）。",
      dlTagRec: "おすすめ",
      dlInstTitle: "インストーラー (.exe)",
      dlInstDesc: "管理者権限不要。ショートカット作成や既定アプリ・エクスプローラーサムネイル登録が選べ、更新後も設定とアルバムを保持します。",
      dlInstBtn: "GitHub でインストーラーを取得",
      dlTagPort: "インストール不要",
      dlPortTitle: "ポータブル版 (.zip)",
      dlPortDesc: "書き込み可能なフォルダへ展開するだけ（codecs フォルダを同階層に配置）。USB 持ち運びにも便利です。",
      dlPortBtn: "GitHub でポータブル版を取得",
      mirrorTitle: "代替ミラーダウンロード",
      mirrorSub: "GitHub の速度が遅い場合は以下のミラーをご利用ください。",
      copyCode: "パスコピー",
      copiedCode: "コピーしました：",
      sysNote: "動作環境：Windows 10（22H2 以降）または Windows 11、64 ビット（x64）、Direct3D 11 対応 GPU。",
      currentVerPrefix: "現在の公開バージョン：",
      linkReleases: "すべてのリリース",
      linkChangelog: "更新履歴",
      linkSecurity: "検証と安全性",
      linkIssues: "不具合報告",
      footerTag: "静かで軽快な Windows 画像ビューアー",
      footerManual: "ユーザーマニュアル",
      footerLicense: "ライセンス",
      footerNotices: "サードパーティ表記",
      privBack: "← SummerView ホームへ戻る",
      privBackHome: "ホーム",
      privTitle: "プライバシーポリシー",
      privUpdated: "最終更新：2026-12-31",
      priv1Title: "概要",
      priv1Body: "SummerView はお使いの PC 内で完結して動作する画像ビューアーです。アカウント登録・広告・解析ツール・テレメトリは一切なく、写真や個人情報を送信・収集しません。",
      priv2Title: "データの保存場所",
      priv2Item1: "インストール版：設定・サムネイルキャッシュ・仮想アルバム（homehub.bin）は %LOCALAPPDATA%\\Win10ImageViewer\\ にのみ保存されます。",
      priv2Item2: "ポータブル版（portable.flag 配置時）：すべてアプリ内の data\\ フォルダに保存されます。",
      priv2Item3: "オフライン OCR は Windows 標準機能を使用するため、画像が外部に送信されることはありません。",
      priv2Item4: "ローカルフォルダの削除やキャッシュ消去により、いつでもデータを管理できます。",
      priv3Title: "ネットワーク通信",
      priv3Item1: "通常の閲覧や整理では、バックグラウンド通信を自動で行いません。",
      priv3Item2: "配布版は「更新を確認」を手動で押した時のみ GitHub Releases へ単発で問い合わせます（個人識別情報は送りません）。",
      priv3Item3: "将来の Microsoft Store 版では外部更新確認を完全に削除し、ストア経由でのみ更新されます。",
      priv4Title: "本ウェブサイトについて",
      priv4Body: "追跡 Cookie や外部広告解析は使用せず、Cookie 不要・個人非特定の Cloudflare Web Analytics による集計アクセス統計のみを利用しています。言語とテーマ設定のみブラウザの localStorage に保存されます。ダウンロード先は GitHub Releases または選択した外部ミラーとなり、各サービスのポリシーが適用されます。",
      priv5Title: "お問い合わせ",
      priv5Body: "プライバシーや安全性に関するご質問は GitHub Issues よりお知らせください："
    }
  };

  // Curated demo photography (stored locally in assets/samples/ — zero privacy leak, fast load)
  const PHOTOS = [
    {
      id: "harbor",
      file: "Sunset_Harbor.heic",
      src: "assets/samples/harbor.jpg",
      thumb: "assets/samples/harbor_t.jpg",
      exif: "1/250s · f/1.8 · ISO 64",
      shutter: "1/250 s", aperture: "f/1.8", iso: "64", focal: "23 mm",
      camera: "Compact 1\" Sensor",
      live: true, tag: "LIVE", fav: true, pick: true,
      hist: {
        l: "M0,60 L0,52 Q24,42 54,28 T108,22 T156,30 T196,48 L220,56 L220,60 Z",
        r: "M0,60 L0,56 Q28,48 64,20 T124,14 T168,26 T204,48 L220,55 L220,60 Z",
        g: "M0,60 L0,54 Q26,44 58,28 T114,22 T160,36 T198,50 L220,57 L220,60 Z",
        b: "M0,60 L0,46 Q24,26 52,20 T102,32 T148,40 T194,52 L220,58 L220,60 Z"
      }
    },
    {
      id: "pine",
      file: "Misty_Pine.arw",
      src: "assets/samples/pine.jpg",
      thumb: "assets/samples/pine_t.jpg",
      exif: "1/125s · f/4.0 · ISO 200",
      shutter: "1/125 s", aperture: "f/4.0", iso: "200", focal: "50 mm",
      camera: "Sony ILCE-7RM5",
      live: false, tag: "RAW", fav: false, pick: true,
      hist: {
        l: "M0,60 L0,54 Q28,36 66,22 T124,20 T174,38 L220,54 L220,60 Z",
        r: "M0,60 L0,56 Q32,46 72,30 T132,26 T182,42 L220,56 L220,60 Z",
        g: "M0,60 L0,52 Q26,30 68,16 T128,18 T176,36 L220,52 L220,60 Z",
        b: "M0,60 L0,48 Q26,28 64,20 T120,24 T172,40 L220,54 L220,60 Z"
      }
    },
    {
      id: "lighthouse",
      file: "Coast_Beacon.jpg",
      src: "assets/samples/lighthouse.jpg",
      thumb: "assets/samples/lighthouse_t.jpg",
      exif: "1/500s · f/2.8 · ISO 100",
      shutter: "1/500 s", aperture: "f/2.8", iso: "100", focal: "35 mm",
      camera: "Full-Frame 35mm",
      live: true, tag: "LIVE", fav: true, pick: false,
      hist: {
        l: "M0,60 L0,52 Q22,40 58,28 T118,16 T174,26 L220,50 L220,60 Z",
        r: "M0,60 L0,54 Q30,42 74,26 T136,24 T182,36 L220,54 L220,60 Z",
        g: "M0,60 L0,50 Q26,36 64,22 T124,18 T176,32 L220,52 L220,60 Z",
        b: "M0,60 L0,46 Q24,32 58,24 T112,14 T172,20 L220,44 L220,60 Z"
      }
    },
    {
      id: "alpine",
      file: "Alpine_Blue.cr3",
      src: "assets/samples/alpine.jpg",
      thumb: "assets/samples/alpine_t.jpg",
      exif: "1/400s · f/5.6 · ISO 100",
      shutter: "1/400 s", aperture: "f/5.6", iso: "100", focal: "70 mm",
      camera: "Canon EOS R5",
      live: false, tag: "RAW", fav: true, pick: true,
      hist: {
        l: "M0,60 L0,46 Q24,22 60,18 T118,32 T174,40 L220,54 L220,60 Z",
        r: "M0,60 L0,52 Q28,36 66,30 T124,42 T180,48 L220,57 L220,60 Z",
        g: "M0,60 L0,48 Q26,28 62,22 T120,34 T176,42 L220,55 L220,60 Z",
        b: "M0,60 L0,40 Q22,16 56,14 T112,24 T168,36 L220,52 L220,60 Z"
      }
    },
    {
      id: "alley",
      file: "Rainy_Alley.jpg",
      src: "assets/samples/alley.jpg",
      thumb: "assets/samples/alley_t.jpg",
      exif: "1/60s · f/2.0 · ISO 400",
      shutter: "1/60 s", aperture: "f/2.0", iso: "400", focal: "28 mm",
      camera: "Leica Q3",
      live: false, tag: "JPG", fav: false, pick: false,
      hist: {
        l: "M0,60 L0,34 Q22,14 54,26 T116,42 T178,52 L220,58 L220,60 Z",
        r: "M0,60 L0,38 Q24,18 58,28 T120,38 T182,48 L220,56 L220,60 Z",
        g: "M0,60 L0,36 Q22,16 56,28 T118,44 T180,54 L220,58 L220,60 Z",
        b: "M0,60 L0,30 Q20,12 52,22 T114,42 T176,54 L220,58 L220,60 Z"
      }
    },
    {
      id: "dew",
      file: "Morning_Dew.png",
      src: "assets/samples/dew.jpg",
      thumb: "assets/samples/dew_t.jpg",
      exif: "1/320s · f/2.8 · ISO 160",
      shutter: "1/320 s", aperture: "f/2.8", iso: "160", focal: "90 mm",
      camera: "90mm Macro",
      live: false, tag: "PNG", fav: false, pick: true,
      hist: {
        l: "M0,60 L0,50 Q28,38 66,24 T124,22 T176,34 L220,52 L220,60 Z",
        r: "M0,60 L0,54 Q30,40 68,26 T128,30 T182,44 L220,55 L220,60 Z",
        g: "M0,60 L0,44 Q24,24 62,14 T120,18 T174,30 L220,48 L220,60 Z",
        b: "M0,60 L0,56 Q28,46 66,38 T124,42 T180,50 L220,57 L220,60 Z"
      }
    }
  ];

  // 12-item filmstrip deck so users can really fling & feel inertia + magnetic detent snap
  const DECK = [0, 1, 2, 3, 4, 5, 0, 1, 2, 3, 4, 5].map((pIdx, i) => ({
    ...PHOTOS[pIdx],
    deckIndex: i,
    photoIndex: pIdx
  }));

  // 1:1 port of src/gfx/motion_tokens.hpp SpringState & RubberBandOffset
  class Spring {
    constructor(x = 0) {
      this.x = x;
      this.v = 0;
      this.target = x;
    }
    snap(val) {
      this.x = val;
      this.v = 0;
      this.target = val;
    }
    atRest(posEps = 0.002, velEps = 0.01) {
      return Math.abs(this.x - this.target) < posEps && Math.abs(this.v) < velEps;
    }
    step(dtSec, zeta = 1.0, response = 0.18, posEps = 0.002, velEps = 0.01) {
      const dt = Math.min(0.05, Math.max(0.0001, dtSec));
      const resp = Math.max(0.02, response);
      const z = Math.min(1.0, Math.max(0.05, zeta));
      const w = (Math.PI * 2) / resp;
      const j0 = this.x - this.target;
      if (z >= 0.999) {
        const j1 = this.v + j0 * w;
        const e = Math.exp(-w * dt);
        this.x = e * (j0 + j1 * dt) + this.target;
        this.v = e * (this.v - j1 * w * dt);
      } else {
        const wd = w * Math.sqrt(1 - z * z);
        const c = Math.cos(wd * dt);
        const s = Math.sin(wd * dt);
        const e = Math.exp(-z * w * dt);
        const k = (this.v + z * w * j0) / wd;
        this.x = this.target + e * (j0 * c + k * s);
        this.v = e * (this.v * c - (j0 * wd + z * w * k) * s);
      }
      if (!Number.isFinite(this.x) || !Number.isFinite(this.v) || this.atRest(posEps, velEps)) {
        this.snap(this.target);
        return false;
      }
      return true;
    }
  }

  function rubberBandOffset(raw) {
    if (raw === 0) return 0;
    return Math.sign(raw) * Math.pow(Math.abs(raw), 0.7);
  }

  function clamp(v, lo, hi) {
    return v < lo ? lo : (v > hi ? hi : v);
  }

  // Physics constants mirrored from DarkroomTokens & main_decode_media.cpp
  const DIAL_CENTER_W = 44;
  const DIAL_CENTER_H = 44;
  const DIAL_NARROW_W = 20;
  const DIAL_NARROW_H = 36;
  const DIAL_SIDE_GAP = 12;
  const DIAL_ITEM_GAP = 3;
  const DIAL_STEP = DIAL_NARROW_W + DIAL_ITEM_GAP; // 23px
  const DIAL_DECEL = 2.8; // iOS exponential free-coast momentum

  let currentLang = "zh-Hant";
  let currentDeckIdx = 0;
  let activeLayerIsA = true;
  let exposureEv = 0;
  let rotationDeg = 0;
  let rotSpring = new Spring(0);
  let zoomTarget = 1.0;
  let zoomSpring = new Spring(1.0);
  let panX = 0;
  let panY = 0;
  let autoHideEnabled = true; // matches commit 4633a76 real auto-hide on idle
  let idleTimer = null;

  // Focus-Dial runtime state
  const dial = {
    scroll: new Spring(0),
    gapSplitP: new Spring(1),
    hoverWaveP: new Spring(0),
    dragging: false,
    coasting: false,
    pointerId: null,
    dragStartX: 0,
    dragStartScroll: 0,
    movedPx: 0,
    rubberDip: 0,
    hovered: false,
    hoverSlot: -1,
    hoverPosF: 0,
    samples: [], // 32-sample time-windowed velocity ring
    thumbs: [],
    rafId: 0,
    lastTs: 0,
    lastShownIdx: -1
  };

  function detectLang() {
    const saved = localStorage.getItem("sv_lang");
    if (saved && I18N[saved]) return saved;
    const nav = (navigator.language || "zh-Hant").toLowerCase();
    if (nav.startsWith("ja")) return "ja";
    if (nav.startsWith("zh-cn") || nav.startsWith("zh-sg") || nav.includes("hans")) return "zh-Hans";
    if (nav.startsWith("zh")) return "zh-Hant";
    return "en";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("sv_theme", theme);
    const sun = document.getElementById("themeIconSun");
    const moon = document.getElementById("themeIconMoon");
    if (sun && moon) {
      sun.classList.toggle("hidden", theme === "light");
      moon.classList.toggle("hidden", theme !== "light");
    }
  }

  function initTheme() {
    const saved = localStorage.getItem("sv_theme");
    applyTheme(saved === "light" || saved === "dark" ? saved : "dark");
    const btn = document.getElementById("themeToggle");
    if (btn) {
      btn.addEventListener("click", () => {
        const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyTheme(next);
      });
    }
  }

  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || I18N["zh-Hant"][key] || key;
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.remove("show"), 2000);
  }

  function applyLang(lang) {
    currentLang = I18N[lang] ? lang : "zh-Hant";
    localStorage.setItem("sv_lang", currentLang);
    document.documentElement.lang = currentLang;

    const sel = document.getElementById("langSelect");
    if (sel) sel.value = currentLang;

    const pageEl = document.querySelector(".doc-page");
    const pageKind = pageEl ? pageEl.getAttribute("data-page") : "";
    if (pageKind === "changelog") document.title = t("clPageTitle");
    else if (pageKind === "feedback") document.title = t("fbPageTitle");
    else if (pageEl) document.title = t("privPageTitle");
    else document.title = t("pageTitle");

    const themeBtn = document.getElementById("themeToggle");
    if (themeBtn) {
      themeBtn.setAttribute("aria-label", t("toggleThemeAria"));
      themeBtn.setAttribute("title", t("toggleThemeAria"));
    }

    const searchInp = document.getElementById("gridSearchInput");
    if (searchInp) searchInp.placeholder = t("searchPlaceholder");

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!key) return;
      const val = t(key);
      if (val !== key) el.textContent = val;
    });

    renderAlbumMockCards();
    renderVersionMeta(activeRelease);
    renderMirrors();
  }

  function exposureFilterCss(extraGrade = false) {
    const b = Math.pow(2, exposureEv * 0.68);
    if (extraGrade) {
      return `brightness(${(b * 1.06).toFixed(3)}) contrast(1.16) saturate(1.24) sepia(0.08)`;
    }
    return `brightness(${b.toFixed(3)})`;
  }

  function applyImageFilters() {
    const imgA = document.getElementById("mockMainImgA");
    const imgB = document.getElementById("mockMainImgB");
    const infoImg = document.getElementById("mockInfoImg");
    const baseF = exposureFilterCss(false);
    if (imgA) imgA.style.filter = baseF;
    if (imgB) imgB.style.filter = baseF;
    if (infoImg) infoImg.style.filter = baseF;
  }

  function updatePhotoTransform() {
    const layer = document.getElementById("photoTransformLayer");
    const frame = document.getElementById("mockPhotoFrame");
    const zBtn = document.getElementById("dockZoomToggle");
    if (!layer) return;
    const z = zoomSpring.x;
    const r = rotSpring.x;
    layer.style.transform = `translate(${panX.toFixed(1)}px, ${panY.toFixed(1)}px) scale(${z.toFixed(3)}) rotate(${r.toFixed(2)}deg)`;
    if (frame) frame.classList.toggle("zoomed", z > 1.03);
    if (zBtn) zBtn.classList.toggle("active", z > 1.03);
  }

  let evPillTimer = null;
  function stepExposureEv(delta, reset = false) {
    exposureEv = reset ? 0 : clamp(exposureEv + delta, -8.0, 8.0);
    applyImageFilters();
    const pill = document.getElementById("evHudPill");
    if (pill) {
      pill.textContent = reset
        ? "Exposure reset: 0.0 EV"
        : `Exposure: ${exposureEv > 0 ? "+" : ""}${exposureEv.toFixed(1)} EV`;
      pill.classList.add("show");
      clearTimeout(evPillTimer);
      evPillTimer = setTimeout(() => pill.classList.remove("show"), 1400);
    }
  }

  function smoothstep01(t) {
    const c = clamp(t, 0, 1);
    return c * c * (3 - 2 * c);
  }

  function showDeckPhoto(idx, instant = false) {
    const clamped = clamp(idx, 0, DECK.length - 1);
    currentDeckIdx = clamped;
    const item = DECK[clamped];

    const imgA = document.getElementById("mockMainImgA");
    const imgB = document.getElementById("mockMainImgB");
    const afterImg = document.getElementById("mockAfterImg");
    const infoImg = document.getElementById("mockInfoImg");
    const fn = document.getElementById("mockFilename");
    const exif = document.getElementById("mockExifPill");
    const live = document.getElementById("mockLiveBadge");
    const dialEl = document.getElementById("focusDialWrap");
    const starBtn = document.getElementById("dockStarBtn");

    if (imgA && imgB) {
      imgA.classList.remove("live-playing");
      imgB.classList.remove("live-playing");
      if (instant) {
        // Commit 7a891d7: 0ms instant cut during Focus-Dial scrub
        imgA.classList.add("instant");
        imgB.classList.add("instant");
        imgA.src = item.src;
        imgA.style.opacity = "1";
        imgB.style.opacity = "0";
        activeLayerIsA = true;
      } else if (dial.lastShownIdx !== clamped) {
        // Velvet cross-fade on single click / arrow navigation
        imgA.classList.remove("instant");
        imgB.classList.remove("instant");
        const nextImg = activeLayerIsA ? imgB : imgA;
        const prevImg = activeLayerIsA ? imgA : imgB;
        nextImg.src = item.src;
        nextImg.style.opacity = "1";
        prevImg.style.opacity = "0";
        activeLayerIsA = !activeLayerIsA;
      }
    }
    if (infoImg) infoImg.src = item.src;

    if (fn) fn.textContent = `— ${item.file}`;
    if (exif) exif.textContent = item.exif;
    if (dialEl) dialEl.setAttribute("aria-valuenow", String(clamped + 1));

    const setTxt = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
    setTxt("mockExifShutter", item.shutter);
    setTxt("mockExifAperture", item.aperture);
    setTxt("mockExifIso", item.iso);
    setTxt("mockExifFocal", item.focal);
    setTxt("mockExifCamera", item.camera);
    if (item.hist) {
      const setD = (id, d) => { const e = document.getElementById(id); if (e) e.setAttribute("d", d); };
      setD("histPathL", item.hist.l);
      setD("histPathR", item.hist.r);
      setD("histPathG", item.hist.g);
      setD("histPathB", item.hist.b);
    }

    if (live) {
      live.textContent = item.tag;
      live.classList.toggle("hidden", !item.live && item.tag !== "RAW");
      live.classList.toggle("raw-badge", !item.live && item.tag === "RAW");
    }
    if (starBtn) {
      starBtn.classList.toggle("saved", !!PHOTOS[item.photoIndex].fav);
    }
    dial.lastShownIdx = clamped;
    applyImageFilters();
  }

  function layoutDialFrame() {
    const pos = dial.scroll.x;
    const gapSplit = clamp(dial.gapSplitP.x, 0, 1);
    const hoverWave = clamp(dial.hoverWaveP.x, 0, 1);
    // Exact math from d3d_renderer_overlay.cpp:1515-1599
    const sideOffset = DIAL_CENTER_W * 0.5 + DIAL_SIDE_GAP + DIAL_NARROW_W * 0.5; // 44px
    const extraGap = (sideOffset - DIAL_STEP) * gapSplit; // 21px * gapSplitP

    // Move continuous lens focus-ring tick marks along bottom edge of capsule
    const ticks = document.getElementById("dialTicks");
    if (ticks) {
      const shiftRaw = -pos * DIAL_STEP + dial.rubberDip;
      const majorPos = ((shiftRaw % DIAL_STEP) + DIAL_STEP) % DIAL_STEP;
      const minorStep = DIAL_STEP * 0.5;
      const minorPos = ((shiftRaw % minorStep) + minorStep) % minorStep;
      ticks.style.backgroundPosition = `${majorPos.toFixed(1)}px calc(100% - 3px), ${minorPos.toFixed(1)}px calc(100% - 3px)`;
    }

    for (let i = 0; i < dial.thumbs.length; i++) {
      const btn = dial.thumbs[i];
      const d = i - pos;
      const absD = Math.abs(d);
      const signD = d >= 0 ? 1 : -1;
      const tx = d * DIAL_STEP + signD * smoothstep01(absD) * extraGap + dial.rubberDip;

      // Raised-cosine center wave (single peak over 2.2 slots)
      const cNorm = clamp(absD / 2.2, 0, 1);
      const centerWave = absD < 2.2 ? 0.5 * (1 + Math.cos(Math.PI * cNorm)) : 0;

      // Cursor hover wave strictly attenuated near center so there is never a double hump
      const mDistNorm = Math.abs(i - dial.hoverPosF) / 3.8;
      const rawCursorWave = hoverWave > 0.005 && mDistNorm < 1
        ? 0.5 * (1 + Math.cos(Math.PI * mDistNorm)) * hoverWave
        : 0;
      const cursorWave = rawCursorWave * (1 - centerWave * 0.85);
      const isCenter = absD < 0.45;

      const w = DIAL_NARROW_W + (DIAL_CENTER_W - DIAL_NARROW_W) * centerWave + 7.0 * cursorWave;
      const h = DIAL_NARROW_H + (DIAL_CENTER_H - DIAL_NARROW_H) * centerWave + 5.0 * cursorWave;
      const liftY = -3.0 * cursorWave;
      const op = clamp(0.46 + 0.54 * centerWave + 0.25 * cursorWave - Math.max(0, absD - 6) * 0.14, 0.08, 1);

      btn.style.width = `${w.toFixed(1)}px`;
      btn.style.height = `${h.toFixed(1)}px`;
      btn.style.opacity = op.toFixed(2);
      btn.style.borderRadius = isCenter ? "6px" : "4px";
      btn.style.borderWidth = isCenter ? "1.8px" : "1px";
      btn.style.borderColor = isCenter ? "#4c8bf5" : "rgba(255, 255, 255, 0.09)";
      btn.style.transform = `translate(-50%, -50%) translate(${tx.toFixed(1)}px, ${liftY.toFixed(1)}px)`;
      btn.style.zIndex = String(Math.round(10 + centerWave * 12 + cursorWave * 6));
    }
  }

  function ensureAnimLoop() {
    if (dial.rafId) return;
    dial.lastTs = performance.now();
    const tick = (now) => {
      const dt = clamp((now - dial.lastTs) / 1000, 0.001, 0.05);
      dial.lastTs = now;
      let active = false;

      const moving = dial.dragging || dial.coasting;
      dial.gapSplitP.target = moving ? 0 : 1;
      active |= dial.gapSplitP.step(dt, 1.0, moving ? 0.11 : 0.20, 0.002, 0.01);

      const allowHover = dial.hovered && !moving;
      dial.hoverWaveP.target = allowHover ? 1 : 0;
      active |= dial.hoverWaveP.step(dt, 1.0, 0.16, 0.002, 0.01);

      if (dial.dragging) {
        dial.coasting = false;
        active = true;
      } else if (dial.coasting) {
        // Real main_decode_media.cpp exponential free-coast momentum
        const decay = Math.exp(-DIAL_DECEL * dt);
        let nextX = dial.scroll.x + dial.scroll.v * dt;
        let nextV = dial.scroll.v * decay;
        const maxIdx = DECK.length - 1;

        if (nextX < 0) {
          dial.rubberDip = clamp(rubberBandOffset(-nextX * DIAL_STEP), -24, 24);
          nextX = 0;
          nextV = 0;
        } else if (nextX > maxIdx) {
          dial.rubberDip = clamp(rubberBandOffset(-(nextX - maxIdx) * DIAL_STEP), -24, 24);
          nextX = maxIdx;
          nextV = 0;
        }

        dial.scroll.x = nextX;
        dial.scroll.v = nextV;

        const nearest = clamp(Math.round(nextX), 0, maxIdx);
        if (nearest !== currentDeckIdx) {
          showDeckPhoto(nearest, true);
        }

        // Magnetic detent snap once coast velocity slows down
        if (Math.abs(nextV) < 1.35) {
          dial.coasting = false;
          dial.scroll.target = nearest;
          dial.scroll.v = clamp(nextV, -2.0, 2.0);
          showDeckPhoto(nearest, false);
        }
        active = true;
      } else {
        active |= dial.scroll.step(dt, 1.0, 0.16, 0.002, 0.01);
      }

      // Rubber-band bounce back
      if (!dial.dragging && Math.abs(dial.rubberDip) > 0.1) {
        dial.rubberDip *= Math.exp(-dt * 16);
        if (Math.abs(dial.rubberDip) <= 0.1) dial.rubberDip = 0;
        else active = true;
      }

      // Zoom & Rotate springs
      if (!zoomSpring.atRest(0.002, 0.005) || !rotSpring.atRest(0.05, 0.1)) {
        active |= zoomSpring.step(dt, 1.0, 0.18, 0.002, 0.005);
        active |= rotSpring.step(dt, 1.0, 0.18, 0.05, 0.1);
        updatePhotoTransform();
      }

      layoutDialFrame();

      if (active) {
        dial.rafId = requestAnimationFrame(tick);
      } else {
        dial.rafId = 0;
      }
    };
    dial.rafId = requestAnimationFrame(tick);
  }

  function navigateDeckTo(idx, instant = false) {
    const target = clamp(idx, 0, DECK.length - 1);
    dial.coasting = false;
    dial.scroll.target = target;
    if (instant) dial.scroll.snap(target);
    showDeckPhoto(target, instant);
    ensureAnimLoop();
  }

  function updateHoverPill(slotIdx) {
    const pill = document.getElementById("dialHoverPill");
    if (!pill) return;
    if (slotIdx < 0 || slotIdx >= DECK.length || dial.dragging || dial.coasting) {
      pill.classList.remove("show");
      return;
    }
    pill.textContent = `${DECK[slotIdx].file} · ${slotIdx + 1}/${DECK.length}`;
    pill.classList.add("show");
  }

  function initFocusDial() {
    const wrap = document.getElementById("focusDialWrap");
    const track = document.getElementById("mockDialTrack");
    if (!wrap || !track) return;

    track.innerHTML = "";
    dial.thumbs = [];
    DECK.forEach((item, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "dial-thumb";
      btn.setAttribute("aria-label", item.file);
      btn.innerHTML = `<img src="${item.thumb}" alt="" loading="lazy">`;
      track.appendChild(btn);
      dial.thumbs.push(btn);
    });

    // Pointer events for 1:1 rigid dragging + 32-sample time-windowed velocity ring
    wrap.addEventListener("pointerdown", (e) => {
      wakeHud();
      dial.dragging = true;
      dial.coasting = false;
      dial.pointerId = e.pointerId;
      dial.dragStartX = e.clientX;
      dial.dragStartScroll = dial.scroll.x;
      dial.movedPx = 0;
      dial.samples = [{ x: e.clientX, t: performance.now() }];
      wrap.classList.add("dragging");
      wrap.setPointerCapture(e.pointerId);
      updateHoverPill(-1);
      ensureAnimLoop();
    });

    wrap.addEventListener("pointermove", (e) => {
      wakeHud();
      const rect = wrap.getBoundingClientRect();
      const relX = e.clientX - (rect.left + rect.width * 0.5);
      dial.hoverPosF = dial.scroll.x + relX / DIAL_STEP;
      const nearSlot = clamp(Math.round(dial.hoverPosF), 0, DECK.length - 1);
      dial.hovered = true;
      dial.hoverSlot = nearSlot;

      if (dial.dragging && e.pointerId === dial.pointerId) {
        const dx = e.clientX - dial.dragStartX;
        dial.movedPx = Math.max(dial.movedPx, Math.abs(dx));
        const raw = dial.dragStartScroll - dx / DIAL_STEP;
        const maxIdx = DECK.length - 1;
        if (raw < 0) {
          dial.scroll.x = 0;
          dial.rubberDip = clamp(rubberBandOffset(-raw * DIAL_STEP), -24, 24);
        } else if (raw > maxIdx) {
          dial.scroll.x = maxIdx;
          dial.rubberDip = clamp(rubberBandOffset(-(raw - maxIdx) * DIAL_STEP), -24, 24);
        } else {
          dial.scroll.x = raw;
          dial.rubberDip = 0;
        }
        const snapped = clamp(Math.round(dial.scroll.x), 0, maxIdx);
        if (snapped !== currentDeckIdx) {
          showDeckPhoto(snapped, true); // 0ms instant scrub preview
        }
        const now = performance.now();
        dial.samples.push({ x: e.clientX, t: now });
        if (dial.samples.length > 32) dial.samples.shift();
        ensureAnimLoop();
      } else {
        updateHoverPill(nearSlot);
        ensureAnimLoop();
      }
    });

    const endDrag = (e) => {
      if (!dial.dragging || e.pointerId !== dial.pointerId) return;
      dial.dragging = false;
      wrap.classList.remove("dragging");
      try { wrap.releasePointerCapture(e.pointerId); } catch (_) {}

      // If it was a short tap/click on a slat, center smoothly to that slat
      if (dial.movedPx < 6) {
        const rect = wrap.getBoundingClientRect();
        const relX = e.clientX - (rect.left + rect.width * 0.5);
        const sideExtra = (DIAL_CENTER_W * 0.5 + DIAL_SIDE_GAP - DIAL_STEP) * dial.gapSplitP.x;
        let bestSlot = currentDeckIdx;
        let bestDist = Infinity;
        for (let i = 0; i < DECK.length; i++) {
          const d = i - dial.scroll.x;
          const partSign = d > 0 ? Math.min(1, d) : (d < 0 ? Math.max(-1, d) : 0);
          const cx = d * DIAL_STEP + partSign * sideExtra;
          const dist = Math.abs(relX - cx);
          if (dist < bestDist) { bestDist = dist; bestSlot = i; }
        }
        navigateDeckTo(bestSlot, false);
        return;
      }

      // Compute velocity over last ~110ms window
      const now = performance.now();
      let oldest = dial.samples[dial.samples.length - 1];
      for (let i = dial.samples.length - 1; i >= 0; i--) {
        if (now - dial.samples[i].t <= 110) oldest = dial.samples[i];
        else break;
      }
      const newest = dial.samples[dial.samples.length - 1];
      const dtSec = Math.max(0.012, (newest.t - oldest.t) / 1000);
      const pxPerSec = (newest.x - oldest.x) / dtSec;
      const idxPerSec = clamp(-pxPerSec / DIAL_STEP, -26, 26);

      if (Math.abs(idxPerSec) > 1.5) {
        dial.scroll.v = idxPerSec;
        dial.coasting = true;
      } else {
        navigateDeckTo(Math.round(dial.scroll.x), false);
      }
      ensureAnimLoop();
    };

    wrap.addEventListener("pointerup", endDrag);
    wrap.addEventListener("pointercancel", endDrag);
    wrap.addEventListener("pointerleave", () => {
      dial.hovered = false;
      dial.hoverSlot = -1;
      updateHoverPill(-1);
      ensureAnimLoop();
    });

    wrap.addEventListener("wheel", (e) => {
      e.preventDefault();
      wakeHud();
      const step = (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) > 0 ? 1 : -1;
      const nextIdx = clamp(currentDeckIdx + step, 0, DECK.length - 1);
      navigateDeckTo(nextIdx, false);
      dial.hoverPosF = nextIdx;
      dial.hoverSlot = nextIdx;
      updateHoverPill(nextIdx);
    }, { passive: false });

    wrap.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") { e.preventDefault(); navigateDeckTo(currentDeckIdx - 1, false); }
      if (e.key === "ArrowRight") { e.preventDefault(); navigateDeckTo(currentDeckIdx + 1, false); }
    });

    layoutDialFrame();
  }

  function wakeHud() {
    const dEl = document.getElementById("focusDialWrap");
    const dockEl = document.getElementById("appDock");
    if (dEl) dEl.classList.remove("hud-hidden");
    if (dockEl) dockEl.classList.remove("hud-hidden");
    clearTimeout(idleTimer);
    if (autoHideEnabled) {
      idleTimer = setTimeout(() => {
        if (!dial.dragging && !dial.hovered) {
          if (dEl) dEl.classList.add("hud-hidden");
          if (dockEl) dockEl.classList.add("hud-hidden");
          updateHoverPill(-1);
        }
      }, 4500);
    }
  }

  function initInteractiveViewer() {
    const frame = document.getElementById("mockPhotoFrame");
    const stage = document.getElementById("appStage");

    if (stage) {
      stage.addEventListener("pointermove", wakeHud);
      stage.addEventListener("pointerdown", wakeHud);
    }

    // Zoom & pan on main photo frame
    if (frame) {
      let panning = false, pStartX = 0, pStartY = 0, startPanX = 0, startPanY = 0;
      frame.addEventListener("dblclick", (e) => {
        if (e.target.closest("#mockLiveBadge")) return;
        zoomTarget = zoomTarget > 1.05 ? 1.0 : 1.85;
        zoomSpring.target = zoomTarget;
        if (zoomTarget === 1.0) { panX = 0; panY = 0; }
        ensureAnimLoop();
      });
      frame.addEventListener("pointerdown", (e) => {
        if (zoomSpring.x <= 1.03 || e.target.closest("#mockLiveBadge")) return;
        panning = true;
        pStartX = e.clientX;
        pStartY = e.clientY;
        startPanX = panX;
        startPanY = panY;
        frame.setPointerCapture(e.pointerId);
      });
      frame.addEventListener("pointermove", (e) => {
        if (!panning) return;
        const maxX = (zoomSpring.x - 1) * frame.clientWidth * 0.48;
        const maxY = (zoomSpring.x - 1) * frame.clientHeight * 0.48;
        panX = clamp(startPanX + (e.clientX - pStartX), -maxX, maxX);
        panY = clamp(startPanY + (e.clientY - pStartY), -maxY, maxY);
        updatePhotoTransform();
      });
      const stopPan = () => { panning = false; };
      frame.addEventListener("pointerup", stopPan);
      frame.addEventListener("pointercancel", stopPan);
    }

    // Live photo micro-animation trigger
    const liveBtn = document.getElementById("mockLiveBadge");
    if (liveBtn) {
      liveBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const curImg = activeLayerIsA ? document.getElementById("mockMainImgA") : document.getElementById("mockMainImgB");
        if (!curImg) return;
        if (DECK[currentDeckIdx].live) {
          curImg.classList.remove("live-playing");
          void curImg.offsetWidth;
          curImg.classList.add("live-playing");
          showToast(t("liveHintToast"));
        }
      });
    }

    // Dock controls
    const bind = (id, fn) => { const el = document.getElementById(id); if (el) el.addEventListener("click", fn); };
    bind("dockPrev", () => navigateDeckTo(currentDeckIdx - 1, false));
    bind("dockNext", () => navigateDeckTo(currentDeckIdx + 1, false));
    bind("dockZoomIn", () => {
      zoomTarget = clamp(zoomTarget + 0.4, 1.0, 2.6);
      zoomSpring.target = zoomTarget;
      ensureAnimLoop();
    });
    bind("dockZoomOut", () => {
      zoomTarget = clamp(zoomTarget - 0.4, 1.0, 2.6);
      zoomSpring.target = zoomTarget;
      if (zoomTarget === 1.0) { panX = 0; panY = 0; }
      ensureAnimLoop();
    });
    bind("dockZoomToggle", () => {
      zoomTarget = zoomTarget > 1.05 ? 1.0 : 1.85;
      zoomSpring.target = zoomTarget;
      if (zoomTarget === 1.0) { panX = 0; panY = 0; }
      ensureAnimLoop();
    });
    bind("dockRotate", () => {
      rotationDeg += 90;
      rotSpring.target = rotationDeg;
      ensureAnimLoop();
    });
    bind("dockGridBtn", () => switchTab("grid"));
    bind("dockFsBtn", () => switchTab("info"));
    bind("dockDelBtn", () => showToast(t("delToast")));
    bind("dockMoreBtn", () => showToast(t("moreToast")));
    bind("dockCopyBtn", async () => {
      try { await navigator.clipboard.writeText(DECK[currentDeckIdx].file); } catch (_) {}
      showToast(t("copiedToast"));
    });
    bind("dockInfoBtn", () => switchTab("info"));
    bind("dockStarBtn", () => {
      const pIdx = DECK[currentDeckIdx].photoIndex;
      PHOTOS[pIdx].fav = !PHOTOS[pIdx].fav;
      const btn = document.getElementById("dockStarBtn");
      if (btn) {
        btn.classList.toggle("saved", PHOTOS[pIdx].fav);
        btn.classList.remove("pop");
        void btn.offsetWidth;
        btn.classList.add("pop");
        setTimeout(() => btn.classList.remove("pop"), 220);
      }
      showToast(PHOTOS[pIdx].fav ? "★ " + DECK[currentDeckIdx].file : DECK[currentDeckIdx].file);
    });

    // Real keyboard exposure controls from src/main.cpp:3584-3602 ([ / ] ±0.5 EV, \ reset)
    document.addEventListener("keydown", (e) => {
      const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : "";
      if (tag === "input" || tag === "textarea" || tag === "select") return;
      if (e.key === "[") stepExposureEv(-0.5, false);
      else if (e.key === "]") stepExposureEv(0.5, false);
      else if (e.key === "\\") stepExposureEv(0, true);
    });
  }

  function switchTab(target) {
    document.querySelectorAll(".preview-tab").forEach((x) => {
      const active = x.getAttribute("data-preview") === target;
      x.classList.toggle("active", active);
      x.setAttribute("aria-selected", active ? "true" : "false");
    });
    document.querySelectorAll(".stage-pane").forEach((p) => {
      p.classList.toggle("active", p.getAttribute("data-pane") === target);
    });
    if (target === "viewer") {
      layoutDialFrame();
      wakeHud();
    }
  }

  let gridCols = 5;

  function renderWallMock() {
    const grid = document.getElementById("mockWallGrid");
    const search = (document.getElementById("gridSearchInput")?.value || "").trim().toLowerCase();
    if (!grid) return;

    grid.style.gridTemplateColumns = `repeat(${gridCols}, 1fr)`;
    const list = PHOTOS.concat(PHOTOS.slice(0, 4)).filter((p) => {
      if (!search) return true;
      return `${p.file} ${p.tag} ${p.camera}`.toLowerCase().includes(search);
    });

    grid.innerHTML = "";
    list.forEach((p, i) => {
      const tile = document.createElement("div");
      tile.className = "wall-tile" + (PHOTOS[DECK[currentDeckIdx].photoIndex].id === p.id && i < 6 ? " selected" : "");
      const tag = p.tag && p.tag !== "JPG" ? `<span class="tile-tag">${p.tag}</span>` : "";
      const pick = p.pick ? `<span class="tile-pick-dot" aria-hidden="true"></span>` : "";
      tile.innerHTML = `<div class="wall-tile-img">
          <img src="${p.thumb}" alt="${p.file}" loading="lazy">
          ${tag}${pick}
        </div>
        <div class="wall-tile-label">${p.file}</div>`;
      tile.addEventListener("click", () => {
        const idx = DECK.findIndex((d) => d.id === p.id);
        switchTab("viewer");
        if (idx >= 0) navigateDeckTo(idx, false);
      });
      grid.appendChild(tile);
    });
  }

  function initGridControls() {
    const inp = document.getElementById("gridSearchInput");
    if (inp) inp.addEventListener("input", renderWallMock);
    document.querySelectorAll(".density-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        gridCols = parseInt(chip.getAttribute("data-cols") || "5", 10);
        document.querySelectorAll(".density-chip").forEach((c) => c.classList.toggle("active", c === chip));
        renderWallMock();
      });
    });
  }

  function renderAlbumMockCards() {
    const wrap = document.getElementById("mockAlbumCards");
    if (!wrap) return;
    const items = [
      { photo: 2, title: t("album1Title"), sub: t("album1Sub") },
      { photo: 3, title: t("album2Title"), sub: t("album2Sub") },
      { photo: 0, title: t("album3Title"), sub: t("album3Sub") }
    ];
    wrap.innerHTML = "";
    items.forEach((it) => {
      const card = document.createElement("div");
      card.className = "album-card";
      card.innerHTML = `<div class="album-cover"><img src="${PHOTOS[it.photo].thumb}" alt="${it.title}" loading="lazy"></div>
        <div class="album-card-body">
          <div class="album-card-title">${it.title}</div>
          <div class="album-card-sub">${it.sub}</div>
        </div>`;
      card.addEventListener("click", () => {
        switchTab("viewer");
        navigateDeckTo(it.photo, false);
      });
      wrap.appendChild(card);
    });
  }

  function initPreviewTabs() {
    document.querySelectorAll(".preview-tab").forEach((tab) => {
      tab.addEventListener("click", () => switchTab(tab.getAttribute("data-preview")));
    });
  }

  let activeRelease = cfg.fallback || {
    version: "5.0.1",
    installer: { name: "SummerView_Setup_5.0.1.exe", sizeMB: "6.2", url: cfg.latestReleaseUrl || "#" },
    portable: { name: "SummerView-5.0.1-win-x64-portable.zip", sizeMB: "5.9", url: cfg.latestReleaseUrl || "#" }
  };

  function renderVersionMeta(rel) {
    if (!rel) return;
    const vText = `v${String(rel.version || "").replace(/^v/i, "")}`;
    const heroVer = document.getElementById("heroVersionText");
    if (heroVer) heroVer.textContent = `GitHub Releases · ${vText}`;

    const dlVer = document.getElementById("dlVersionMeta");
    if (dlVer) dlVer.textContent = `${t("currentVerPrefix")}${vText}`;

    const instMeta = document.getElementById("instFileMeta");
    if (instMeta && rel.installer) {
      instMeta.textContent = rel.installer.sizeMB
        ? `${rel.installer.name} · ${rel.installer.sizeMB} MB`
        : rel.installer.name;
    }

    const portMeta = document.getElementById("portFileMeta");
    if (portMeta && rel.portable) {
      portMeta.textContent = rel.portable.sizeMB
        ? `${rel.portable.name} · ${rel.portable.sizeMB} MB`
        : rel.portable.name;
    }

    ["heroInstallerBtn", "dlInstallerBtn"].forEach((id) => {
      const a = document.getElementById(id);
      if (a && rel.installer && rel.installer.url) a.href = rel.installer.url;
    });
    ["heroPortableBtn", "dlPortableBtn"].forEach((id) => {
      const a = document.getElementById(id);
      if (a && rel.portable && rel.portable.url) a.href = rel.portable.url;
    });
  }

  async function refreshLatestRelease() {
    if (!cfg.autoCheckLatestRelease || !cfg.githubRepo) return;
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 4500);
      const res = await fetch(`https://api.github.com/repos/${cfg.githubRepo}/releases/latest`, {
        signal: ctrl.signal,
        headers: { Accept: "application/vnd.github+json" }
      });
      clearTimeout(timer);
      if (!res.ok) return;
      const data = await res.json();
      if (!data || !Array.isArray(data.assets)) return;

      const exe = data.assets.find((a) => /\.exe$/i.test(a.name) && /setup/i.test(a.name))
               || data.assets.find((a) => /\.exe$/i.test(a.name));
      const zip = data.assets.find((a) => /portable.*\.zip$/i.test(a.name))
               || data.assets.find((a) => /\.zip$/i.test(a.name));

      const next = {
        version: data.tag_name || activeRelease.version,
        installer: exe
          ? {
              name: exe.name,
              sizeMB: (exe.size / (1024 * 1024)).toFixed(1),
              url: exe.browser_download_url
            }
          : activeRelease.installer,
        portable: zip
          ? {
              name: zip.name,
              sizeMB: (zip.size / (1024 * 1024)).toFixed(1),
              url: zip.browser_download_url
            }
          : activeRelease.portable
      };
      activeRelease = next;
      renderVersionMeta(activeRelease);
    } catch (_) {
      // Quietly keep fallback info when offline or rate-limited
    }
  }

  function renderMirrors() {
    const mirrors = Array.isArray(cfg.mirrors)
      ? cfg.mirrors.filter((m) => m && m.name && m.url && /^https?:\/\//i.test(m.url))
      : [];
    const panel = document.getElementById("mirrors");
    const list = document.getElementById("mirrorsList");
    const jump = document.getElementById("heroMirrorJump");

    if (jump) jump.classList.toggle("hidden", mirrors.length === 0);
    if (!panel || !list) return;

    if (mirrors.length === 0) {
      panel.classList.add("hidden");
      return;
    }

    panel.classList.remove("hidden");
    list.innerHTML = "";
    mirrors.forEach((m) => {
      const row = document.createElement("div");
      row.className = "mirror-item";

      const link = document.createElement("a");
      link.className = "btn btn-secondary btn-sm";
      link.href = m.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = m.name;
      row.appendChild(link);

      if (m.note) {
        const note = document.createElement("span");
        note.className = "mirror-note";
        note.textContent = m.note;
        row.appendChild(note);
      }

      if (m.code) {
        const copyBtn = document.createElement("button");
        copyBtn.type = "button";
        copyBtn.className = "btn btn-secondary btn-sm";
        copyBtn.textContent = `${t("copyCode")}: ${m.code}`;
        copyBtn.addEventListener("click", async () => {
          try {
            await navigator.clipboard.writeText(m.code);
          } catch (_) {
            // Clipboard fallback ignored
          }
          showToast(t("copiedCode") + m.code);
        });
        row.appendChild(copyBtn);
      }

      list.appendChild(row);
    });
  }

  function bindConfigLinks() {
    const map = {
      linkAllReleases: cfg.releasesUrl,
      linkChangelog: cfg.changelogUrl,
      linkSecurity: cfg.securityUrl,
      linkIssues: cfg.issuesUrl,
      linkFullChangelog: cfg.changelogUrl,
      fbBugBtn: cfg.bugReportUrl,
      fbFeatBtn: cfg.featureRequestUrl,
      fbListBtn: cfg.issuesUrl,
      footerIssues: cfg.issuesUrl,
      footerManual: cfg.manualUrl,
      privIssuesLink: cfg.issuesUrl
    };
    Object.keys(map).forEach((id) => {
      const el = document.getElementById(id);
      if (el && map[id]) el.href = map[id];
    });

    if (cfg.supportEmail) {
      const fEmail = document.getElementById("footerEmail");
      if (fEmail) {
        fEmail.href = `mailto:${cfg.supportEmail}`;
        fEmail.textContent = cfg.supportEmail;
        fEmail.classList.remove("hidden");
      }
      const pWrap = document.getElementById("privEmailWrap");
      const pLink = document.getElementById("privEmailLink");
      if (pWrap && pLink) {
        pLink.href = `mailto:${cfg.supportEmail}`;
        pLink.textContent = cfg.supportEmail;
        pWrap.classList.remove("hidden");
      }
    }

    const y = document.getElementById("yearNow");
    if (y) y.textContent = String(new Date().getFullYear());
  }

  function initFeedbackHelper() {
    const btn = document.getElementById("fbCopyBtn");
    if (!btn) return;
    btn.addEventListener("click", async () => {
      const type = document.getElementById("fbType")?.value || "Bug";
      const ver = (document.getElementById("fbVer")?.value || "").trim() || "5.5.0";
      const win = (document.getElementById("fbWin")?.value || "").trim() || "Windows";
      const fmt = (document.getElementById("fbFmt")?.value || "").trim();
      const desc = (document.getElementById("fbDesc")?.value || "").trim();
      const msg = document.getElementById("fbFormMsg");

      if (desc.length < 8) {
        if (msg) { msg.textContent = t("fbNeedMore"); msg.className = "fb-msg err"; }
        return;
      }

      const lines = [
        `[${type}] SummerView v${ver} (${win})`,
        fmt ? `Format: ${fmt}` : "",
        `Details: ${desc}`
      ].filter(Boolean);
      const out = lines.join("\n");
      let copied = false;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(out);
          copied = true;
        }
      } catch (_) {}
      if (!copied) {
        try {
          const ta = document.createElement("textarea");
          ta.value = out;
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          copied = document.execCommand("copy");
          ta.remove();
        } catch (_) {}
      }
      if (copied) {
        if (msg) { msg.textContent = t("fbCopied"); msg.className = "fb-msg ok"; }
        showToast(t("fbCopied"));
      } else {
        window.prompt("Copy:", out);
      }
    });
  }

  function init() {
    initTheme();
    bindConfigLinks();
    initFeedbackHelper();
    initFocusDial();
    initInteractiveViewer();
    initGridControls();
    renderWallMock();
    initPreviewTabs();
    showDeckPhoto(0, true);
    renderVersionMeta(activeRelease);

    const sel = document.getElementById("langSelect");
    if (sel) {
      sel.addEventListener("change", (e) => applyLang(e.target.value));
    }

    applyLang(detectLang());
    refreshLatestRelease();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
