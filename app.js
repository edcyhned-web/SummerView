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
      navPrivacy: "隱私權",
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
      previewCaption: "介面示意（點上方分頁切換視角；單圖模式下點底部小縮圖可切換照片）",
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
      accShortcuts: "常用快捷鍵速查（記這幾個就很夠用）",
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
      fgMoreDesc: "PSD / PSB、HDR / EXR、DDS、ZIP / CBZ 漫畫壓縮包、PDF 檢視，並可讀取 SD WebUI / ComfyUI 繪圖參數。",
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
      priv4Body: "本網站不使用追蹤 Cookie 或第三方廣告分析腳本。你的語言偏好與深淺色主題僅儲存在瀏覽器的 localStorage 中。當你點擊下載按鈕時，會直接前往 GitHub Releases 或你選擇的備用網盤服務，該等外部服務將適用其各自的隱私權政策。",
      priv5Title: "聯絡與問題回報",
      priv5Body: "若對本隱私權政策或軟體安全性有任何疑問，歡迎前往官方 GitHub Issues 回報："
    },
    "zh-Hans": {
      pageTitle: "SummerView — 轻快、安静的 Windows 看图软件",
      privPageTitle: "隐私政策 — SummerView",
      navFeatures: "怎么好用",
      navHowTo: "快速上手",
      navDownload: "下载",
      navPrivacy: "隐私政策",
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
      previewCaption: "界面示意（点上方标签切换视角；单图模式下点底部小缩略图可切换照片）",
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
      accShortcuts: "常用快捷键速查（记这几个就很够用）",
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
      fgMoreDesc: "PSD / PSB、HDR / EXR、DDS、ZIP / CBZ 漫画压缩包、PDF 查看，并可读取 SD WebUI / ComfyUI 绘图参数。",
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
      priv4Body: "本网站不使用追踪 Cookie 或第三方广告分析脚本。你的语言偏好与深浅色主题仅保存在浏览器的 localStorage 中。当你点击下载按钮时，会直接前往 GitHub Releases 或你选择的备用网盘服务，这些外部服务适用其各自的隐私政策。",
      priv5Title: "联系与问题反馈",
      priv5Body: "若对本隐私政策或软件安全性有任何疑问，欢迎前往官方 GitHub Issues 反馈："
    },
    "en": {
      pageTitle: "SummerView — Fast, Quiet Photo Viewer for Windows",
      privPageTitle: "Privacy Policy — SummerView",
      navFeatures: "Features",
      navHowTo: "Quick Start",
      navDownload: "Download",
      navPrivacy: "Privacy",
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
      previewCaption: "Interactive UI mockup (switch tabs above, or click thumbnails along the bottom dial)",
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
      accShortcuts: "Handy keyboard shortcuts",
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
      fgMoreDesc: "PSD / PSB, HDR / EXR, DDS, ZIP / CBZ comic archives, PDF viewing, and SD WebUI / ComfyUI prompt metadata.",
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
      priv4Body: "This site uses no tracking cookies or third-party analytics. Language and theme preferences are stored only in your browser's localStorage. Download links take you to GitHub Releases or selected mirror hosts, which have their own privacy policies.",
      priv5Title: "Contact & Issues",
      priv5Body: "If you have privacy or security questions, please reach out via GitHub Issues:"
    },
    "ja": {
      pageTitle: "SummerView — 軽快で静かな Windows 画像ビューアー",
      privPageTitle: "プライバシーポリシー — SummerView",
      navFeatures: "使いやすさ",
      navHowTo: "はじめ方",
      navDownload: "ダウンロード",
      navPrivacy: "プライバシー",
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
      previewCaption: "画面イメージ（上のタブや下のサムネイルをクリックして切り替えられます）",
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
      fgMoreDesc: "PSD / PSB、HDR / EXR、DDS、ZIP / CBZ コミック圧縮、PDF 閲覧、SD WebUI / ComfyUI 生成情報表示に対応。",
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
      priv4Body: "追跡 Cookie や外部アクセス解析は使用していません。言語とテーマ設定のみブラウザの localStorage に保存されます。ダウンロード先は GitHub Releases または選択した外部ミラーとなり、各サービスのポリシーが適用されます。",
      priv5Title: "お問い合わせ",
      priv5Body: "プライバシーや安全性に関するご質問は GitHub Issues よりお知らせください："
    }
  };

  // Minimalist scenic SVG artworks for the interactive preview (zero external requests, zero privacy leak)
  const SCENES = [
    {
      file: "Sunset_Harbor.heic",
      exif: "1/250s · f/1.8 · ISO 64",
      shutter: "1/250 s", aperture: "f/1.8", iso: "64", focal: "23 mm",
      live: true,
      tag: "LIVE",
      svg: `<defs>
        <linearGradient id="s0sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#2c3e66"/><stop offset="45%" stop-color="#7a6489"/>
          <stop offset="76%" stop-color="#e59a7b"/><stop offset="100%" stop-color="#f7c98b"/>
        </linearGradient>
        <linearGradient id="s0sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#d89077"/><stop offset="45%" stop-color="#3a4c70"/><stop offset="100%" stop-color="#192234"/>
        </linearGradient>
      </defs>
      <rect width="800" height="290" fill="url(#s0sky)"/>
      <circle cx="520" cy="222" r="54" fill="#ffe0a6" opacity="0.92"/>
      <path d="M0 245 Q130 205 260 236 T520 232 T800 220 L800 292 L0 292 Z" fill="#4c4a66" opacity="0.72"/>
      <path d="M0 265 Q180 238 350 260 T690 250 L800 262 L800 292 L0 292 Z" fill="#2c334a"/>
      <rect y="288" width="800" height="162" fill="url(#s0sea)"/>
      <ellipse cx="520" cy="306" rx="95" ry="6" fill="#ffd9a0" opacity="0.55"/>
      <ellipse cx="520" cy="326" rx="68" ry="4" fill="#ffd9a0" opacity="0.35"/>
      <ellipse cx="520" cy="350" rx="46" ry="3" fill="#ffd9a0" opacity="0.22"/>`
    },
    {
      file: "Misty_Pine.arw",
      exif: "1/125s · f/4.0 · ISO 200",
      shutter: "1/125 s", aperture: "f/4.0", iso: "200", focal: "50 mm",
      live: false,
      tag: "RAW",
      svg: `<defs>
        <linearGradient id="s1sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#7c98ad"/><stop offset="55%" stop-color="#bfd0d8"/><stop offset="100%" stop-color="#e5ecea"/>
        </linearGradient>
      </defs>
      <rect width="800" height="450" fill="url(#s1sky)"/>
      <path d="M0 235 L160 155 L320 215 L490 128 L665 210 L800 165 L800 450 L0 450 Z" fill="#708b91" opacity="0.65"/>
      <path d="M0 285 Q200 245 380 290 T800 255 L800 450 L0 450 Z" fill="#d9e4e2" opacity="0.5"/>
      <path d="M0 320 L145 255 L290 315 L470 240 L630 305 L800 250 L800 450 L0 450 Z" fill="#3b5a52"/>
      <path d="M0 375 L220 330 L430 380 L650 320 L800 355 L800 450 L0 450 Z" fill="#1f3530"/>`
    },
    {
      file: "Coast_Beacon.jpg",
      exif: "1/500s · f/2.8 · ISO 100",
      shutter: "1/500 s", aperture: "f/2.8", iso: "100", focal: "35 mm",
      live: true,
      tag: "LIVE",
      svg: `<defs>
        <linearGradient id="s2sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1f4f7a"/><stop offset="55%" stop-color="#4e89b8"/><stop offset="100%" stop-color="#c9dfec"/>
        </linearGradient>
      </defs>
      <rect width="800" height="295" fill="url(#s2sky)"/>
      <circle cx="190" cy="115" r="36" fill="#fff6e0" opacity="0.85"/>
      <rect y="295" width="800" height="155" fill="#1a4e73"/>
      <path d="M0 320 Q180 308 360 322 T720 316 L800 320 L800 450 L0 450 Z" fill="#133a57" opacity="0.65"/>
      <path d="M470 300 Q590 250 710 278 L800 295 L800 450 L440 450 Z" fill="#2b3d38"/>
      <rect x="596" y="180" width="26" height="98" fill="#f3f5f8"/>
      <rect x="596" y="205" width="26" height="20" fill="#c94b4b"/>
      <rect x="596" y="242" width="26" height="18" fill="#c94b4b"/>
      <polygon points="592,180 626,180 609,158" fill="#c94b4b"/>
      <rect x="601" y="169" width="16" height="11" fill="#ffe48f"/>`
    },
    {
      file: "Alpine_Blue.cr3",
      exif: "1/400s · f/5.6 · ISO 100",
      shutter: "1/400 s", aperture: "f/5.6", iso: "100", focal: "70 mm",
      live: false,
      tag: "RAW",
      svg: `<defs>
        <linearGradient id="s3sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#17243d"/><stop offset="60%" stop-color="#355586"/><stop offset="100%" stop-color="#8bb1d8"/>
        </linearGradient>
      </defs>
      <rect width="800" height="450" fill="url(#s3sky)"/>
      <polygon points="0,335 190,150 365,285 515,115 690,260 800,195 800,450 0,450" fill="#243554"/>
      <polygon points="515,115 470,185 515,172 560,192" fill="#e6effa" opacity="0.9"/>
      <polygon points="190,150 155,205 194,195 228,210" fill="#dbe7f5" opacity="0.82"/>
      <rect y="330" width="800" height="120" fill="#182740"/>
      <path d="M0 365 Q240 342 460 368 T800 356" stroke="#7aa4d4" stroke-width="2" fill="none" opacity="0.35"/>`
    },
    {
      file: "Warm_Corner.jpg",
      exif: "1/60s · f/2.0 · ISO 400",
      shutter: "1/60 s", aperture: "f/2.0", iso: "400", focal: "28 mm",
      live: false,
      tag: "JPG",
      svg: `<defs>
        <linearGradient id="s4sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#2c2438"/><stop offset="58%" stop-color="#6b4450"/><stop offset="100%" stop-color="#d88f64"/>
        </linearGradient>
      </defs>
      <rect width="800" height="450" fill="url(#s4sky)"/>
      <rect x="0" y="130" width="210" height="320" fill="#25202e"/>
      <rect x="250" y="190" width="160" height="260" fill="#322839"/>
      <rect x="590" y="140" width="210" height="310" fill="#241e2c"/>
      <rect x="46" y="210" width="44" height="58" rx="4" fill="#f7c47a" opacity="0.88"/>
      <rect x="116" y="210" width="44" height="58" rx="4" fill="#f7c47a" opacity="0.5"/>
      <rect x="642" y="220" width="52" height="72" rx="4" fill="#f7be72" opacity="0.82"/>
      <rect y="355" width="800" height="95" fill="#1a1622"/>
      <ellipse cx="470" cy="395" rx="180" ry="20" fill="#e6a16d" opacity="0.18"/>`
    }
  ];

  let currentLang = "zh-Hant";
  let currentScene = 0;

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
    showToast._timer = setTimeout(() => el.classList.remove("show"), 2200);
  }

  function applyLang(lang) {
    currentLang = I18N[lang] ? lang : "zh-Hant";
    localStorage.setItem("sv_lang", currentLang);
    document.documentElement.lang = currentLang;

    const sel = document.getElementById("langSelect");
    if (sel) sel.value = currentLang;

    const isPrivacy = document.querySelector(".doc-page") !== null;
    document.title = isPrivacy ? t("privPageTitle") : t("pageTitle");

    const themeBtn = document.getElementById("themeToggle");
    if (themeBtn) {
      themeBtn.setAttribute("aria-label", t("toggleThemeAria"));
      themeBtn.setAttribute("title", t("toggleThemeAria"));
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key) el.textContent = t(key);
    });

    renderAlbumMockCards();
    renderVersionMeta(activeRelease);
    renderMirrors();
  }

  function setScene(idx) {
    currentScene = (idx + SCENES.length) % SCENES.length;
    const sc = SCENES[currentScene];
    const mainSvg = document.getElementById("mockMainSvg");
    const infoSvg = document.getElementById("mockInfoSvg");
    const fn = document.getElementById("mockFilename");
    const exif = document.getElementById("mockExifPill");
    const live = document.getElementById("mockLiveBadge");

    if (mainSvg) mainSvg.innerHTML = sc.svg;
    if (infoSvg) infoSvg.innerHTML = sc.svg;
    if (fn) fn.textContent = "— " + sc.file;
    if (exif) exif.textContent = sc.exif;
    const eSh = document.getElementById("mockExifShutter");
    const eAp = document.getElementById("mockExifAperture");
    const eIso = document.getElementById("mockExifIso");
    const eFo = document.getElementById("mockExifFocal");
    if (eSh) eSh.textContent = sc.shutter;
    if (eAp) eAp.textContent = sc.aperture;
    if (eIso) eIso.textContent = sc.iso;
    if (eFo) eFo.textContent = sc.focal;
    if (live) {
      live.textContent = sc.tag;
      live.classList.toggle("hidden", !sc.live && sc.tag === "JPG");
      live.classList.toggle("raw-badge", !sc.live && sc.tag === "RAW");
    }

    const track = document.getElementById("mockDialTrack");
    if (track) {
      const centerSlot = 5;
      const offsetPx = (centerSlot - currentDialSlot) * 23;
      track.style.transform = `translateX(${offsetPx}px)`;
    }

    document.querySelectorAll("#mockDialTrack .dial-thumb").forEach((btn) => {
      const bSlot = Number(btn.getAttribute("data-slot"));
      btn.classList.toggle("active", bSlot === currentDialSlot);
    });
  }

  // Authentic v5.4 Focus-Dial strip: 11 slats (5 left + center active 44x44 + 5 right)
  const DIAL_ORDER = [3, 4, 1, 2, 3, 0, 1, 2, 3, 4, 2];
  let currentDialSlot = 5;

  function renderDialThumbs() {
    const track = document.getElementById("mockDialTrack");
    if (!track) return;
    track.innerHTML = "";
    DIAL_ORDER.forEach((sceneIdx, slotIdx) => {
      const sc = SCENES[sceneIdx];
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "dial-thumb" + (slotIdx === currentDialSlot ? " active" : "");
      btn.setAttribute("data-slot", String(slotIdx));
      btn.setAttribute("data-scene", String(sceneIdx));
      btn.setAttribute("aria-label", sc.file);
      btn.innerHTML = `<svg class="scene-svg" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${sc.svg}</svg>`;
      btn.addEventListener("click", () => {
        currentDialSlot = slotIdx;
        setScene(sceneIdx);
      });
      track.appendChild(btn);
    });
    currentScene = DIAL_ORDER[currentDialSlot];
  }

  function renderWallMock() {
    const grid = document.getElementById("mockWallGrid");
    if (!grid) return;
    const order = [0, 1, 2, 3, 4, 2, 0, 1];
    grid.innerHTML = order
      .map((sIdx, i) => {
        const sc = SCENES[sIdx];
        const cls = i === 1 ? "wall-tile selected" : "wall-tile";
        const tag = sc.tag && sc.tag !== "JPG" ? `<span class="tile-tag">${sc.tag}</span>` : "";
        const pick = (i === 0 || i === 1 || i === 5) ? `<span class="tile-pick-dot" aria-hidden="true"></span>` : "";
        return `<div class="${cls}">
          <div class="wall-tile-img">
            <svg class="scene-svg" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${sc.svg}</svg>
            ${tag}${pick}
          </div>
          <div class="wall-tile-label">${sc.file}</div>
        </div>`;
      })
      .join("");
  }

  function renderAlbumMockCards() {
    const wrap = document.getElementById("mockAlbumCards");
    if (!wrap) return;
    const items = [
      { scene: 2, title: t("album1Title"), sub: t("album1Sub") },
      { scene: 3, title: t("album2Title"), sub: t("album2Sub") },
      { scene: 0, title: t("album3Title"), sub: t("album3Sub") }
    ];
    wrap.innerHTML = items
      .map(
        (it) => `<div class="album-card">
          <div class="album-cover"><svg class="scene-svg" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${SCENES[it.scene].svg}</svg></div>
          <div class="album-card-body">
            <div class="album-card-title">${it.title}</div>
            <div class="album-card-sub">${it.sub}</div>
          </div>
        </div>`
      )
      .join("");
  }

  function initPreviewTabs() {
    const tabs = document.querySelectorAll(".preview-tab");
    const panes = document.querySelectorAll(".stage-pane");
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.getAttribute("data-preview");
        tabs.forEach((x) => {
          const active = x === tab;
          x.classList.toggle("active", active);
          x.setAttribute("aria-selected", active ? "true" : "false");
        });
        panes.forEach((p) => {
          p.classList.toggle("active", p.getAttribute("data-pane") === target);
        });
      });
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

  function init() {
    initTheme();
    bindConfigLinks();
    renderDialThumbs();
    renderWallMock();
    initPreviewTabs();
    setScene(currentScene);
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
