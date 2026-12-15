import type { Lang } from "../data";

type FeatureCopy = {
  broadcastTitle: string;
  windows: string[];
  previewLabel: string;
  previews: [string, string];
  designerTitle: string;
  designerAlt: string;
  animationTitle: string;
  animationDescription: string;
  animationAlt: string;
  showcaseTitle: string;
  showcaseAlt: [string, string];
  authorPlaceholder: string;
  workflowTitle: string;
  workflow: [
    { title: string; description: string },
    { title: string; description: string },
    { title: string; description: string; note: string },
  ];
  integrationTitle: string;
  pluginsTitle: string;
  pluginsDescription: string;
  webTitle: string;
  webDescription: string;
};

export const featureCopy: Record<Lang, FeatureCopy> = {
  zh: {
    broadcastTitle: "覆盖赛事直播的各类画面",
    windows: ["角色 BP", "地图 BP", "过场画面", "游戏内比分", "场间比分统计", "BP 概览", "赛后数据"],
    previewLabel: "选择前台画面",
    previews: ["角色 BP", "过场画面"],
    designerTitle: "自由设计赛事直播画面",
    designerAlt: "UI Designer：左侧控件列表、中央画布与右侧属性面板",
    animationTitle: "为画面编排动画",
    animationDescription: "用节点连接动画与触发条件，设置属性变化、延迟和并行播放，并在编辑器中预览效果。",
    animationAlt: "动画编辑器的节点画布、属性面板与效果预览",
    showcaseTitle: "赛事社区作品",
    showcaseAlt: ["社区设计的角色 BP 画面", "社区设计的赛事直播画面"],
    authorPlaceholder: "作者待补充",
    workflowTitle: "简化导播流程",
    workflow: [
      { title: "引导式 BP", description: "按赛事规则逐步完成选禁操作，自动切换操作页面、调整倒计时并高亮当前操作区。" },
      { title: "自动比分计算", description: "录入每个半场的对局结果，自动计算比分，并随对局进度同步更新前台展示。" },
      { title: "智慧 BP", description: "识别游戏画面中的角色选禁信息，同步对局引导；也可识别并填写赛后数据。", note: "需安装智慧 BP 模块及 OCR 模型，识别结果仍需人工核对。" },
    ],
    integrationTitle: "扩展与集成",
    pluginsTitle: "插件接口",
    pluginsDescription: "通过开放接口接入第三方功能，扩展后台页面、前台窗口、设计器控件与动画触发事件。",
    webTitle: "Web 流渲染",
    webDescription: "将前台布局与比赛数据输出至 OBS 浏览器源，与 WPF 窗口输出并行使用。目前为实验性功能。",
  },
  en: {
    broadcastTitle: "Overlays for every stage of the match",
    windows: ["Character BP", "Map BP", "Intermission", "In-game scores", "Score summary", "BP overview", "Post-game statistics"],
    previewLabel: "Choose an overlay",
    previews: ["Character BP", "Intermission"],
    designerTitle: "Design your broadcast overlays",
    designerAlt: "UI Designer with a control list, central canvas and property panel",
    animationTitle: "Build animations with nodes",
    animationDescription: "Connect animations and triggers, adjust properties, add delays or parallel actions, and preview the result in the editor.",
    animationAlt: "Animation editor showing connected nodes, properties and a preview",
    showcaseTitle: "Community designs",
    showcaseAlt: ["A community-designed character BP overlay", "A community-designed broadcast overlay"],
    authorPlaceholder: "Author to be added",
    workflowTitle: "Streamline broadcast operation",
    workflow: [
      { title: "Guided BP", description: "Follow the tournament rules step by step. The operator interface opens the relevant page, adjusts the countdown and highlights the next action." },
      { title: "Automatic scoring", description: "Enter each half’s result to calculate scores automatically and keep overlays in sync with the current game progress." },
      { title: "SmartBP", description: "Recognize character bans and picks from the game window and sync the guided workflow. Import post-game statistics through image recognition, too.", note: "Requires the SmartBP module and an OCR model. Check recognition results before using them." },
    ],
    integrationTitle: "Extensions and integrations",
    pluginsTitle: "Plugin API",
    pluginsDescription: "Connect third-party tools and add operator pages, overlay windows, designer controls and animation triggers through the plugin API.",
    webTitle: "Web rendering",
    webDescription: "Render overlay layouts and match data in an OBS browser source alongside WPF window output. Currently experimental.",
  },
  ja: {
    broadcastTitle: "大会配信の各シーンに対応",
    windows: ["キャラクター BP", "マップ BP", "インターミッション", "ゲーム内スコア", "スコア集計", "BP 概要", "試合後の統計データ"],
    previewLabel: "配信画面を選択",
    previews: ["キャラクター BP", "インターミッション"],
    designerTitle: "配信画面を自由にデザイン",
    designerAlt: "UI Designer：コントロール一覧、中央キャンバス、プロパティパネル",
    animationTitle: "ノードでアニメーションを編集",
    animationDescription: "アニメーションとトリガーをノードで接続。プロパティの変化、遅延、並列実行を設定し、その場でプレビューできます。",
    animationAlt: "ノード、プロパティ、プレビューを表示したアニメーションエディター",
    showcaseTitle: "コミュニティの制作例",
    showcaseAlt: ["コミュニティ制作のキャラクター BP 画面", "コミュニティ制作の大会配信画面"],
    authorPlaceholder: "作者名は後日掲載",
    workflowTitle: "配信操作をもっとスムーズに",
    workflow: [
      { title: "ガイド付き BP", description: "大会ルールに沿って BAN/PICK を進行。操作ページの切り替え、カウントダウンの調整、操作箇所の強調表示を自動で行います。" },
      { title: "スコア自動計算", description: "各ハーフの結果を入力するとスコアを自動計算。ゲームの進行に合わせて配信画面に反映します。" },
      { title: "智慧 BP（SmartBP）", description: "ゲーム画面から BAN/PICK を認識し、ガイドの進行を同期。試合後の統計データも認識して入力できます。", note: "SmartBP モジュールと OCR モデルの導入が必要です。認識結果は手動で確認してください。" },
    ],
    integrationTitle: "拡張と連携",
    pluginsTitle: "プラグイン API",
    pluginsDescription: "公開 API で外部ツールと連携。操作ページ、配信用ウィンドウ、デザイナーのコントロールやアニメーショントリガーを追加できます。",
    webTitle: "Web レンダリング",
    webDescription: "配信レイアウトと試合データを OBS のブラウザソースに出力。WPF ウィンドウ出力と併用できます。現在は実験的な機能です。",
  },
};

// Replace these values when author credits are available. Shared by all locales.
export const showcaseWorks = [
  { image: "showcase-1", author: "ACS 档案馆秘闻 矢量工作室灯泡、林枫制作"},
  { image: "showcase-2", author: "IGAL 赛事" },
] as const;

export const featureAsset = (lang: Lang, name: string) => `/assets/features/${lang}/${name}.webp`;

// Measured from the contiguous gray canvas in designer-align.png (1680 × 1002).
// All three locales share this rectangle. The alignment image is never shipped.
export const designerCanvas = {
  x: 287 / 1680,
  y: 248 / 1002,
  width: 1006 / 1680,
  height: 566 / 1002,
};
