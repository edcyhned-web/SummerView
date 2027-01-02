/*
 * SummerView 官網集中設定檔
 * ------------------------------------------------------------
 * 1. 下載來源預設使用 GitHub Releases（若連得到 GitHub API，
 *    會自動抓取 latest 版本；連不到時自動退回下方的 fallback）。
 * 2. 若想給國內用戶增加網盤備用下載，只要在 mirrors 陣列中
 *    取消註解或新增項目並填入真實連結與提取碼即可。
 *    未填入任何有效連結前，網頁不會顯示空的網盤區塊。
 */

window.SUMMERVIEW_CONFIG = {
  brand: "SummerView",
  githubRepo: "edcyhned-web/SummerView",
  releasesUrl: "https://github.com/edcyhned-web/SummerView/releases",
  latestReleaseUrl: "https://github.com/edcyhned-web/SummerView/releases/latest",
  issuesUrl: "https://github.com/edcyhned-web/SummerView/issues",
  bugReportUrl: "https://github.com/edcyhned-web/SummerView/issues/new?template=bug_report.yml",
  featureRequestUrl: "https://github.com/edcyhned-web/SummerView/issues/new?template=feature_request.yml",
  manualUrl: "https://github.com/edcyhned-web/SummerView/blob/main/USER_MANUAL.md",
  securityUrl: "https://github.com/edcyhned-web/SummerView/blob/main/SECURITY.md",
  changelogUrl: "https://github.com/edcyhned-web/SummerView/blob/main/CHANGELOG.md",
  supportEmail: "", // 選填：例如 "support@example.com"，留空則只顯示 GitHub Issues

  // 設為 true 會嘗試向 GitHub 公開 API 查詢最新發佈版本（無 Cookie、不追蹤）
  // 查詢失敗或離線時會自動使用下方 fallback 資訊
  autoCheckLatestRelease: true,

  // 保底版本資訊（與目前 GitHub 線上實際最新 Release 保持一致，避免 404）
  fallback: {
    version: "5.5.0",
    date: "2027-01-02",
    installer: {
      name: "SummerView_Setup_5.5.0.exe",
      sizeMB: "6.6",
      url: "https://github.com/edcyhned-web/SummerView/releases/download/v5.5.0/SummerView_Setup_5.5.0.exe"
    },
    portable: {
      name: "SummerView-5.5.0-win-x64-portable.zip",
      sizeMB: "6.4",
      url: "https://github.com/edcyhned-web/SummerView/releases/download/v5.5.0/SummerView-5.5.0-win-x64-portable.zip"
    }
  },

  // 國內備用網盤鏡像（填入真實連結後會自動出現在下載區與首屏提示）
  // 範例：
  // {
  //   name: "123雲盤",
  //   url: "https://www.123pan.com/s/xxxxxx",
  //   code: "abcd",       // 選填：提取碼，留空則不顯示複製提取碼按鈕
  //   note: "免登錄高速"   // 選填：簡短備註
  // },
  // {
  //   name: "夸克網盤",
  //   url: "https://pan.quark.cn/s/xxxxxx",
  //   code: "",
  //   note: ""
  // }
  mirrors: [
    {
      name: "123云盘",
      url: "https://1843597812.share.123pan.cn/123pan/OTC7Td-3mhnA",
      code: "",
      note: "国内备用"
    }
  ]
};
