import { useRef, useState } from 'react';
import { Button } from '@fluentui/react-components';
import { ChevronDown20Regular, ChevronUp20Regular } from '@fluentui/react-icons';
import type { Lang } from '../data';

type UserShowcaseProps = { title: string; subtitle: string; tournaments: string[]; lang: Lang };
export function UserShowcase({ title, subtitle, tournaments, lang }: UserShowcaseProps) {
  const section = useRef<HTMLElement>(null);
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? tournaments : tournaments.slice(0, 8);
  const labels = { zh: ['查看全部赛事', '收起'], en: ['View all tournaments', 'Show less'], ja: ['すべての大会を見る', '折りたたむ'] }[lang];
  return <section ref={section} className="users-section" aria-labelledby="users-title">
    <h2 className="section-title" id="users-title">{title}</h2>
    <p className="users-subtitle">{subtitle}</p>
    <div className="user-track" id="tournament-list">{visible.map((name, index) => <div key={index} dangerouslySetInnerHTML={{ __html: name }} />)}</div>
    {tournaments.length > 8 && <div className="users-toggle"><Button appearance="subtle" icon={expanded ? <ChevronUp20Regular /> : <ChevronDown20Regular />} iconPosition="after" aria-expanded={expanded} aria-controls="tournament-list" onClick={() => {
      setExpanded(value => !value);
      if (expanded) requestAnimationFrame(() => section.current?.scrollIntoView({ block: 'start', behavior: 'instant' }));
    }}>{labels[expanded ? 1 : 0]}</Button></div>}
  </section>;
}
