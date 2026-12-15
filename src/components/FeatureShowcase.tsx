import { useState } from "react";
import type { Lang } from "../data";
import "./FeatureShowcase.css";

const features = [
  { image: "designer.webp", path: "advanced/v3-designer", icon: "01" },
  { image: "smart-bp.webp", path: "smart-bp", icon: "02" },
  { image: "score.webp", path: "score-system", icon: "03" },
  { image: "plugins.webp", path: "advanced/plugin-system", icon: "04" },
] as const;

type FeatureCopy = { title: string; description: string; tags: string[] };
type ShowcaseCopy = { heading: string; intro: string; download: string; guide: string; screenshot: string; items: FeatureCopy[] };
const copy: Record<Lang, ShowcaseCopy> = {
  zh: {
    heading: "让每一场比赛，都有自己的直播风格。",
    intro: "为第五人格民间赛事打造的直播展示工具。从前台设计到对局导播，让创意与比赛数据紧密相连。",
    download: "前往下载", guide: "查看使用教程", screenshot: "软件实机截图",
    items: [
      { title: "v3 前台设计器", description: "在独立画布中自由编辑直播布局，将控件绑定到实时比赛数据，并为画面添加动画。", tags: ["可视化编辑", "数据绑定", "动画"] },
      { title: "智慧 BP", description: "通过 OCR 识别游戏画面，辅助同步角色禁选、对局引导及赛后数据，减少重复录入。智慧 BP 模块需单独安装。", tags: ["OCR 识别", "角色 BP", "赛后数据"] },
      { title: "比分系统", description: "记录每个半场的结果，按对局进度自动计算比分，并同步到直播前台的各类比分窗口。", tags: ["标准对局", "自动计分", "前台同步"] },
      { title: "插件生态", description: "在应用内浏览插件市场，扩展后台页面、前台窗口及设计器控件，打造适合赛事的工作流。", tags: ["插件市场", "自定义控件", "扩展窗口"] },
    ],
  },
  en: {
    heading: "Give every tournament its own broadcast identity.",
    intro: "Built for community Identity V tournaments. Connect creative broadcast layouts with live match data, from design to production.",
    download: "Get the app", guide: "Read the guide", screenshot: "Application screenshot",
    items: [
      { title: "v3 Layout Designer", description: "Edit broadcast layouts on a dedicated canvas, bind controls to live match data, and add animations to your scenes.", tags: ["Visual editing", "Data binding", "Animation"] },
      { title: "Smart BP", description: "Use OCR to assist with character picks and bans, match guidance, and post-match statistics. Smart BP is installed as a separate module.", tags: ["OCR", "Character BP", "Match statistics"] },
      { title: "Score System", description: "Record each half's result, calculate scores as the match progresses, and synchronize the broadcast score displays.", tags: ["Standard matches", "Automatic scoring", "Live displays"] },
      { title: "Plugin Ecosystem", description: "Browse the in-app marketplace to extend management pages, broadcast windows, and designer controls for your workflow.", tags: ["Plugin marketplace", "Custom controls", "Extra windows"] },
    ],
  },
  ja: {
    heading: "すべての大会に、独自の配信スタイルを。",
    intro: "第五人格のコミュニティ大会向け配信ツール。画面デザインから試合進行まで、配信レイアウトと試合データをつなぎます。",
    download: "ダウンロードへ", guide: "使い方を見る", screenshot: "アプリの実際の画面",
    items: [
      { title: "v3 レイアウトデザイナー", description: "専用キャンバスで配信画面を編集し、試合データとのバインディングやアニメーションを設定できます。", tags: ["ビジュアル編集", "データバインディング", "アニメーション"] },
      { title: "Smart BP", description: "OCR でゲーム画面を認識し、キャラクターの BAN・ピック、試合進行、試合後データの入力を支援します。別途モジュールのインストールが必要です。", tags: ["OCR 認識", "キャラクター BP", "試合後データ"] },
      { title: "スコアシステム", description: "各ハーフの結果を記録し、試合進行に応じてスコアを自動計算して配信画面に反映します。", tags: ["標準対戦", "自動集計", "画面同期"] },
      { title: "プラグイン", description: "アプリ内のマーケットから、管理ページや配信ウィンドウ、デザイナーのコントロールを拡張できます。", tags: ["マーケット", "カスタムコントロール", "追加ウィンドウ"] },
    ],
  },
};

export function FeatureShowcase({ lang }: { lang: Lang }) {
  const [active, setActive] = useState(0);
  const t = copy[lang];
  const feature = features[active];
  const item = t.items[active];
  const docs = "https://docs.bpsys.plfjy.top/" + (lang === "zh" ? "" : lang + "/") + "user-guide/";
  return (
    <section className="feature-showcase" aria-labelledby="feature-heading">
      <header className="feature-intro">
        <p className="feature-product">neo-bpsys-wpf</p>
        <h2 id="feature-heading">{t.heading}</h2>
        <p>{t.intro}</p>
        <a className="feature-download" href="#download-center">{t.download} <span aria-hidden="true">↓</span></a>
      </header>
      <div className="feature-tabs" role="group" aria-label={t.screenshot}>
        {features.map((f, i) => (
          <button key={f.image} type="button" aria-pressed={active === i} onClick={() => setActive(i)}>
            <span aria-hidden="true">{f.icon}</span>{t.items[i].title}
          </button>
        ))}
      </div>
      <article className="feature-panel" key={feature.image}>
        <div className="feature-detail">
          <h3>{item.title}</h3>
          <p>{item.description}</p>
          <ul>{item.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
          <a href={docs + feature.path + ".html"}>{t.guide} <span aria-hidden="true">↗</span></a>
        </div>
        <figure className="feature-figure">
          <img src={import.meta.env.BASE_URL + "features/" + feature.image} alt={item.title + " — " + t.screenshot} decoding="async" />
          <figcaption>{t.screenshot}</figcaption>
        </figure>
      </article>
    </section>
  );
}
