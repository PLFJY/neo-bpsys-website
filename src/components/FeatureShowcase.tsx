import { useEffect, useState, type CSSProperties } from "react";
import type { Lang } from "../data";
import { designerCanvas, featureAsset, featureCopy, showcaseWorks } from "../features/copy";
import { useDesignerMotion, useFeatureScroll, useStaticScene } from "../features/motion";
import "../features/features.css";
import { ProductComparison } from "./ProductComparison";

const previewFiles = ["frontend-bp", "fronted-cutscene"] as const;

function useSceneAssets(lang: Lang) {
  const [readyLang, setReadyLang] = useState(lang);
  useEffect(() => {
    let active = true;
    const links = [...previewFiles, "designer-final"].map((name) => {
      const link = document.createElement("link");
      link.rel = "preload";
      link.as = "image";
      link.href = featureAsset(lang, name);
      document.head.append(link);
      return link;
    });
    // Decode all three before changing locale; the current scene stays intact.
    Promise.all(links.map(async ({ href }) => {
      const image = new Image();
      image.src = href;
      await image.decode();
    })).then(() => {
      if (active) setReadyLang(lang);
    }).catch(() => {
      // Keep the last complete scene if a locale asset cannot be loaded.
    });
    return () => {
      active = false;
      links.forEach((link) => link.remove());
    };
  }, [lang]);
  return readyLang;
}

function PreviewImages({ lang, selected }: { lang: Lang; selected: number }) {
  return (
    <div className="broadcast-images">
      {previewFiles.map((file, index) => (
        <img
          key={file}
          className={index === selected ? "is-selected" : ""}
          src={featureAsset(lang, file)}
          width={1440}
          height={810}
          alt={featureCopy[lang].previews[index]}
          aria-hidden={index !== selected}
          decoding="async"
          draggable={false}
        />
      ))}
    </div>
  );
}

function BroadcastDesigner({ lang }: { lang: Lang }) {
  const copy = featureCopy[lang];
  const [selected, setSelected] = useState(0);
  const isStatic = useStaticScene();
  const refs = useDesignerMotion(isStatic);
  const sceneLang = useSceneAssets(lang);
  const canvasStyle = {
    left: `${designerCanvas.x * 100}%`,
    top: `${designerCanvas.y * 100}%`,
    width: `${designerCanvas.width * 100}%`,
    height: `${designerCanvas.height * 100}%`,
  } satisfies CSSProperties;

  return (
    <section className={`broadcast-scene${isStatic ? " is-static" : ""}`} ref={refs.scene} aria-label={copy.previewLabel}>
      <div className="broadcast-stage" ref={refs.stage}>
        <div className="scene-inner">
          <div className="broadcast-intro" ref={refs.intro}>
            <h2 className="feature-heading scene-heading">{copy.broadcastTitle}</h2>
            <div className="broadcast-layout">
              <div className="broadcast-preview-column">
                <div className="broadcast-start" ref={refs.start}>
                  {isStatic && <PreviewImages lang={sceneLang} selected={selected} />}
                </div>
                <div className="broadcast-selector" role="group" aria-label={copy.previewLabel}>
                  {copy.previews.map((label, index) => (
                    <button
                      key={index}
                      type="button"
                      aria-pressed={selected === index}
                      onClick={() => setSelected(index)}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
              <ul className="broadcast-windows">
                {copy.windows.map((name) => <li key={name}>{name}</li>)}
              </ul>
            </div>
          </div>
          <h2 className="feature-heading designer-heading" ref={refs.title}>{copy.designerTitle}</h2>
          <div className="designer-visual" ref={refs.designer}>
            <img
              className="designer-image"
              src={featureAsset(sceneLang, "designer-final")}
              width={1680}
              height={1002}
              alt={copy.designerAlt}
              decoding="async"
              draggable={false}
            />
            <div className="designer-canvas" style={canvasStyle} ref={refs.target}>
              {isStatic && <PreviewImages lang={sceneLang} selected={selected} />}
            </div>
          </div>
        </div>
        {!isStatic && (
          <div className="broadcast-layer" ref={refs.layer}>
            <PreviewImages lang={sceneLang} selected={selected} />
          </div>
        )}
      </div>
    </section>
  );
}

function Screenshot({ lang, name, alt }: { lang: Lang; name: string; alt: string }) {
  return <img className="feature-screenshot" src={featureAsset(lang, name)} width={1680} height={1002} alt={alt} loading="lazy" decoding="async" />;
}

function IntegrationIcon({ type }: { type: "plugin" | "web" }) {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {type === "plugin" ? (
        <><path d="M9 3v4M15 3v4M6 7h12v4a6 6 0 0 1-6 6v4M6 11h12" /></>
      ) : (
        <><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M8 21h8M12 17v4M9 8l-2 2 2 2M15 8l2 2-2 2" /></>
      )}
    </svg>
  );
}

export function FeatureShowcase({ lang }: { lang: Lang }) {
  const copy = featureCopy[lang];
  const root = useFeatureScroll();
  return (
    <div className="feature-showcase" ref={root}>
      <BroadcastDesigner lang={lang} />

      <section className="feature-section animation-section" aria-labelledby="animation-title">
        <div className="feature-section-heading">
          <h2 className="feature-heading" id="animation-title">{copy.animationTitle}</h2>
          <p>{copy.animationDescription}</p>
        </div>
        <div className="editor-scroll-frame" data-scroll-scene="editor">
          <div className="editor-scroll-image" data-scroll-part="image">
            <Screenshot lang={lang} name="animation-editor" alt={copy.animationAlt} />
          </div>
        </div>
      </section>

      <section className="feature-section community-section" aria-labelledby="community-design-title">
        <h2 className="feature-heading" id="community-design-title">{copy.showcaseTitle}</h2>
        <div data-scroll-scene="community">
          <div className="community-designs" data-scroll-part="work">
            {showcaseWorks.map((work, index) => (
              <figure key={work.image}>
                <img src={`/assets/features/shared/${work.image}.webp`} width={1440} height={810} alt={copy.showcaseAlt[index]} loading="lazy" decoding="async" />
                <figcaption>{work.author || copy.authorPlaceholder}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="feature-section workflow-section" aria-labelledby="workflow-title">
        <h2 className="feature-heading" id="workflow-title">{copy.workflowTitle}</h2>
        {copy.workflow.map((item, index) => (
          <article className={`workflow-row workflow-row-${index + 1}`} key={index} data-scroll-scene="workflow" data-scroll-index={index}>
            <div className="workflow-copy">
              <div data-scroll-part="copy">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                {"note" in item && <p className="workflow-note">{item.note}</p>}
              </div>
            </div>
            <div className="workflow-image">
              <div data-scroll-part="image">
                <Screenshot lang={lang} name={["guided-bp", "score-system", "smart-bp"][index]} alt={item.title} />
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="feature-section integration-section" aria-labelledby="integration-title">
        <h2 className="feature-heading" id="integration-title">{copy.integrationTitle}</h2>
        <div className="feature-integrations">
          <article>
            <IntegrationIcon type="plugin" />
            <div><h3>{copy.pluginsTitle}</h3><p>{copy.pluginsDescription}</p></div>
          </article>
          <article>
            <IntegrationIcon type="web" />
            <div><h3>{copy.webTitle}</h3><p>{copy.webDescription}</p></div>
          </article>
        </div>
      </section>
      <ProductComparison lang={lang} />
    </div>
  );
}
