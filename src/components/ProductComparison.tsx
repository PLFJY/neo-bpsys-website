import { addCollection, Icon } from "@iconify/react";
import type { Lang } from "../data";
import { comparisonConfig, comparisonCopy, comparisonRows, type ComparisonCell, type ComparisonRow } from "../features/comparison";
import "../features/comparison.css";
import comparisonIcons from "../features/comparison-icons.json";

// Register the two existing Font Awesome icons locally to avoid network-dependent gaps.
addCollection(comparisonIcons);

function CellValue({ value, lang }: { value: ComparisonCell; lang: Lang }) {
  const hasIcon = value.status === "supported" || value.status === "limited";
  const label = value.text[lang];
  const iconOnly = hasIcon && !label;
  return (
    <span className={`comparison-value comparison-value-${value.status}`}>
      {hasIcon && <Icon icon={value.status === "supported" ? "fa6-solid:check" : "fa6-solid:xmark"} aria-hidden={!iconOnly} role={iconOnly ? "img" : undefined} aria-label={iconOnly ? comparisonCopy.supported[lang] : undefined} />}
      {label && <span>{label}</span>}
    </span>
  );
}

function DataRow({ row, lang }: { row: ComparisonRow; lang: Lang }) {
  return (
    <tr>
      <th scope="row">{row.label[lang]}</th>
      <td className="comparison-product"><CellValue value={row.product} lang={lang} /></td>
      <td><CellValue value={row.commercial} lang={lang} /></td>
    </tr>
  );
}

export function ProductComparison({ lang }: { lang: Lang }) {
  const copy = comparisonCopy;
  const [firstRow, ...remainingRows] = comparisonRows;
  return (
    <section className="feature-section comparison-section" aria-labelledby="comparison-title">
      <h2 className="feature-heading" id="comparison-title">{copy.title[lang]}</h2>
      <div data-scroll-scene="comparison">
        <div className="comparison-content" data-scroll-part="table">
          <div className="comparison-scroll" role="region" aria-label={copy.scrollLabel[lang]} tabIndex={0}>
            <table className="comparison-table">
              <caption className="comparison-caption">{copy.title[lang]}</caption>
              <colgroup><col className="comparison-label-column" /><col /><col /></colgroup>
              <thead>
                <tr>
                  <th scope="col">{copy.item[lang]}</th>
                  <th scope="col" className="comparison-product">{comparisonConfig.productName}</th>
                  <th scope="col">{copy.commercial[lang]}</th>
                </tr>
              </thead>
              <tbody>
                <DataRow row={firstRow} lang={lang} />
                <tr className="comparison-price-row">
                  <th scope="row">{copy.fee[lang]}</th>
                  <td className="comparison-product">
                    <span className="comparison-value comparison-value-supported">
                      <Icon icon="fa6-solid:check" aria-hidden="true" />
                      <strong className="comparison-price">{copy.free[lang]}</strong>
                    </span>
                  </td>
                  <td>
                    <span className="comparison-price-value">
                      <span><strong className="comparison-price">¥{comparisonConfig.commercialMonthlyCny}</strong> <span className="comparison-price-period">{copy.monthly[lang]}</span></span>
                      <span className="comparison-price-plan">{copy.proEdition[lang].replace("{plan}", comparisonConfig.commercialPlan)}</span>
                    </span>
                  </td>
                </tr>
                {remainingRows.map((row) => <DataRow key={row.id} row={row} lang={lang} />)}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <p className="comparison-closing">{copy.closing[lang]}</p>
    </section>
  );
}
