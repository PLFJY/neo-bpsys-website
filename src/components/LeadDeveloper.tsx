import { Home20Regular, Document20Regular } from "@fluentui/react-icons";
import { Icon } from "@iconify/react";
import type { Copy } from "../data";

type LeadDeveloperProps = {
  title: string;
  authorName: string;
  authorRole: string;
  authorDesc: string;
  authorLinks: Copy["authorLinks"];
};

export function LeadDeveloper({
  title,
  authorName,
  authorRole,
  authorDesc,
  authorLinks,
}: LeadDeveloperProps) {
  return (
    <section className="author-section">
      <h2 className="section-title">{title}</h2>
      <div className="author-card">
        <div className="author-header">
          <img src="/plfjy.png" alt={authorName} className="author-avatar" />
          <h3 className="author-name">{authorName}</h3>
          <p className="author-title">{authorRole}</p>
        </div>

        <p>{authorDesc}</p>

        <div className="author-links">
          <a target="_blank" rel="noreferrer" href="https://plfjy.top/" className="author-link">
            <Home20Regular />
            {authorLinks.home}
          </a>
          <a target="_blank" rel="noreferrer" href="https://blog.plfjy.top/" className="author-link">
            <Document20Regular />
            {authorLinks.blog}
          </a>
          <a target="_blank" rel="noreferrer" href="https://space.bilibili.com/453909624/" className="author-link">
            <Icon icon="fa6-brands:bilibili" />
            {authorLinks.bilibili}
          </a>
          <a target="_blank" rel="noreferrer" href="https://github.com/PLFJY/" className="author-link">
            <Icon icon="fa6-brands:github" />
            {authorLinks.github}
          </a>
        </div>
      </div>
    </section>
  );
}
