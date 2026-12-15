import type { Lang } from "../data";

type Localized = Record<Lang, string>;
type CellStatus = "supported" | "limited" | "neutral" | "unknown";
export type ComparisonCell = { text: Localized; status: CellStatus };
export type ComparisonRow = {
  id: string;
  label: Localized;
  product: ComparisonCell;
  commercial: ComparisonCell;
};
const text = (zh: string, en: string, ja: string): Localized => ({ zh, en, ja });
const cell = (status: CellStatus, zh: string, en: string, ja: string): ComparisonCell => ({
  status, text: text(zh, en, ja),
});

// Values supplied by the project owner. Keep commercial terms here so future
// price/feature updates do not require editing the rendering component.
export const comparisonConfig = {
  productName: "neo-bpsys-wpf",
  commercialMonthlyCny: 179,
  commercialPlan: "PRO",
  maintenanceYears: 5,
  tournamentCount: 100,
};

export const comparisonCopy = {
  title: text("为什么选择我们？", "Why choose neo-bpsys-wpf?", "neo-bpsys-wpf を選ぶ理由"),
  item: text("对比项目", "Comparison", "比較項目"),
  commercial: text("其他商业方案", "Other commercial solutions", "他の商用サービス"),
  free: text("完全免费", "Free", "完全無料"),
  monthly: text("/ 月", "/ month", "/ 月"),
  proEdition: text("{plan} 版", "{plan} plan", "{plan} プラン"),
  fee: text("使用费用", "Cost", "利用料金"),
  supported: text("支持", "Supported", "対応"),
  scrollLabel: text("产品功能对比表", "Product comparison table", "製品比較表"),
  closing: text("专业，不应成为付费特权。", "Professional tools shouldn’t be a paid privilege.", "プロの機能を、有料の特権にしない。"),
};

const unpublished = () => cell("limited", "未公开相关功能", "No published feature information", "該当機能の公開情報なし");

export const comparisonRows: ComparisonRow[] = [
  {
    id: "basic-overlays", label: text("基础直播画面", "Basic broadcast overlays", "基本の配信画面"),
    product: cell("supported", "", "", ""),
    commercial: cell("supported", "", "", ""),
  },
  {
    id: "source", label: text("开源", "Source code", "ソースコード"),
    product: cell("supported", "完整源代码公开", "Full source code available", "ソースコードを全面公開"),
    commercial: cell("limited", "闭源", "Closed source", "非公開"),
  },
  {
    id: "framework", label: text("应用框架", "Application framework", "アプリケーション基盤"),
    product: cell("neutral", "WPF 原生桌面应用", "Native WPF desktop application", "WPF ネイティブデスクトップアプリ"),
    commercial: cell("neutral", "Electron 网页封装", "Electron web wrapper", "Electron による Web アプリのラップ"),
  },
  {
    id: "maintenance", label: text("持续维护时间", "Maintenance history", "継続開発の実績"),
    product: cell("neutral", `${comparisonConfig.maintenanceYears} 年以上，历经多代产品迭代`, `${comparisonConfig.maintenanceYears}+ years across multiple product generations`, `${comparisonConfig.maintenanceYears} 年以上、複数世代にわたり改良`),
    commercial: cell("neutral", "进入第五人格市场不足一年", "Less than a year in the Identity V market", "第五人格向けの提供開始から 1 年未満"),
  },
  {
    id: "users", label: text("用户规模", "Tournament adoption", "利用実績"),
    product: cell("neutral", `${comparisonConfig.tournamentCount}+ 赛事使用`, `Used by ${comparisonConfig.tournamentCount}+ tournaments`, `${comparisonConfig.tournamentCount} 以上の大会で利用`),
    commercial: cell("unknown", "暂无公开数据", "No public figures", "公開データなし"),
  },
    {
    id: "watermark", label: text("平台水印", "Platform watermark", "プラットフォームの透かし"),
    product: cell("supported", "无平台水印", "No platform watermark", "プラットフォームの透かしなし"),
    commercial: cell("limited", "付费去除", "Paid removal", "削除は有料"),
  },
  {
    id: "customization", label: text("UI 自定义", "UI customization", "UI カスタマイズ"),
    product: cell("supported", "自由编辑控件、布局、字体及数据绑定", "Freely edit controls, layouts, fonts and data bindings", "コントロール、レイアウト、フォント、データバインドを自由に編集"),
    commercial: cell("limited", "付费解锁背景与配色", "Paid access to backgrounds and colors", "背景・配色の変更は有料"),
  },
  {
    id: "designer", label: text("可视化 UI 设计器", "Visual UI designer", "ビジュアル UI デザイナー"),
    product: cell("supported", "完整的独立设计器", "Full standalone designer", "独立したフル機能のデザイナー"),
    commercial: unpublished(),
  },
  {
    id: "animation", label: text("动画编辑器", "Animation editor", "アニメーションエディター"),
    product: cell("supported", "节点式动画编排", "Node-based animation authoring", "ノードによるアニメーション編集"),
    commercial: unpublished(),
  },
  {
    id: "windows", label: text("自定义前台窗口", "Custom overlay windows", "配信用ウィンドウの作成"),
    product: cell("supported", "自由创建赛事展示窗口", "Create custom tournament overlay windows", "大会の配信用ウィンドウを自由に作成"),
    commercial: unpublished(),
  },
  {
    id: "binding", label: text("动态数据绑定", "Dynamic data binding", "動的データバインド"),
    product: cell("supported", "支持比赛数据与控件自由绑定", "Bind match data freely to controls", "試合データをコントロールに自由にバインド"),
    commercial: unpublished(),
  },
  {
    id: "packages", label: text("布局导入与导出", "Layout import and export", "レイアウトの入出力"),
    product: cell("supported", "完整 BPUI 布局包", "Complete BPUI layout packages", "完全な BPUI レイアウトパッケージ"),
    commercial: unpublished(),
  },
  {
    id: "rooms", label: text("赛事房间限制", "Tournament room limits", "大会ルームの制限"),
    product: cell("supported", "本地管理，无订阅配额", "Managed locally, no subscription quotas", "ローカル管理、サブスクリプションによる上限なし"),
    commercial: cell("limited", "按付费等级限制", "Limited by subscription tier", "有料プランごとに上限あり"),
  },
  {
    id: "automatic-bp", label: text("自动 BP", "Automatic BP", "自動 BP"),
    product: cell("supported", "免费提供", "Included for free", "無料で利用可能"),
    commercial: cell("limited", "仅付费版提供", "Paid plans only", "有料プランのみ"),
  },
  {
    id: "api", label: text("开放接口", "Open API", "公開 API"),
    product: cell("supported", "免费开放 Plugin SDK", "Free access to the Plugin SDK", "Plugin SDK を無料で公開"),
    commercial: cell("limited", `${comparisonConfig.commercialPlan} 版及以上`, `${comparisonConfig.commercialPlan} plan or above`, `${comparisonConfig.commercialPlan} プラン以上`),
  },
  {
    id: "extensions", label: text("第三方功能扩展", "Third-party extensions", "外部機能による拡張"),
    product: cell("supported", "支持自定义页面、控件、窗口、服务及数据源", "Custom pages, controls, windows, services and data sources", "ページ、コントロール、ウィンドウ、サービス、データソースを拡張"),
    commercial: unpublished(),
  },
  {
    id: "sustainability", label: text("可持续性", "Long-term control", "継続利用と管理"),
    product: cell("supported", "本地运行，代码开源，可自行修改、构建与部署", "Runs locally with open source code you can modify, build and deploy", "ローカル動作。ソースを自分で変更・ビルド・デプロイ可能"),
    commercial: cell("limited", "依赖商业平台持续运营", "Depends on continued platform operation", "商用プラットフォームの運営継続に依存"),
  },
];
