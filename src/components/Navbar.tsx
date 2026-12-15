import { Icon } from '@iconify/react';
import { Button, Menu, MenuTrigger, MenuPopover, MenuList, MenuItemRadio } from '@fluentui/react-components';
import { BookOpen20Regular, LocalLanguage20Regular, WeatherSunny20Regular, WeatherMoon20Regular, Desktop20Regular, ChevronDown16Regular } from '@fluentui/react-icons';
import type { Copy, Lang } from '../data';
import type { ThemeMode } from '../design/theme';

type NavbarProps = {
  subtitle: string; navCopy: Copy['nav']; communityLink: string; communityIcon: string;
  lang: Lang; langItems: { value: Lang; label: string }[]; currentLangLabel: string;
  themeMode: ThemeMode; onSelectLang: (lang: Lang) => void; onSelectTheme: (theme: ThemeMode) => void;
};
export function Navbar({ subtitle, navCopy, communityLink, communityIcon, lang, langItems, currentLangLabel, themeMode, onSelectLang, onSelectTheme }: NavbarProps) {
  const labels = lang === 'zh' ? { language: '语言', theme: '主题', light: '浅色', dark: '深色', system: '跟随系统' } : lang === 'ja' ? { language: '言語', theme: 'テーマ', light: 'ライト', dark: 'ダーク', system: 'システム' } : { language: 'Language', theme: 'Theme', light: 'Light', dark: 'Dark', system: 'System' };
  const themeIcons = { light: <WeatherSunny20Regular />, dark: <WeatherMoon20Regular />, system: <Desktop20Regular /> };
  return (
    <nav className="navbar" aria-label={subtitle}>
      <a className="nav-logo" href="#main"><img src="/icon.png" width="32" height="32" alt="" /><span>{subtitle}</span></a>
      <div className="nav-links">
        <Button as="a" href="https://github.com/PLFJY/neo-bpsys-wpf/" target="_blank" rel="noreferrer" appearance="subtle" icon={<Icon icon="fa6-brands:github" />} aria-label={navCopy.github}><span className="nav-label">{navCopy.github}</span></Button>
        <Button as="a" href="https://docs.bpsys.plfjy.top/" target="_blank" rel="noreferrer" appearance="subtle" icon={<BookOpen20Regular />} aria-label={navCopy.docs}><span className="nav-label">{navCopy.docs}</span></Button>
        <Button as="a" href={communityLink} target="_blank" rel="noreferrer" appearance="subtle" icon={<Icon icon={communityIcon} />} aria-label={navCopy.community}><span className="nav-label">{navCopy.community}</span></Button>
        <Menu checkedValues={{ language: [lang] }} onCheckedValueChange={(_, data) => onSelectLang(data.checkedItems[0] as Lang)}>
          <MenuTrigger disableButtonEnhancement><Button appearance="subtle" icon={<LocalLanguage20Regular />} aria-label={labels.language}>{currentLangLabel}<ChevronDown16Regular /></Button></MenuTrigger>
          <MenuPopover><MenuList>{langItems.map(item => <MenuItemRadio key={item.value} name="language" value={item.value}>{item.label}</MenuItemRadio>)}</MenuList></MenuPopover>
        </Menu>
        <Menu checkedValues={{ theme: [themeMode] }} onCheckedValueChange={(_, data) => onSelectTheme(data.checkedItems[0] as ThemeMode)}>
          <MenuTrigger disableButtonEnhancement><Button appearance="subtle" icon={themeIcons[themeMode]} aria-label={labels.theme}><span className="theme-label">{labels[themeMode]}</span><ChevronDown16Regular /></Button></MenuTrigger>
          <MenuPopover><MenuList>{(['light', 'dark', 'system'] as const).map(mode => <MenuItemRadio key={mode} name="theme" value={mode} icon={themeIcons[mode]}>{labels[mode]}</MenuItemRadio>)}</MenuList></MenuPopover>
        </Menu>
      </div>
    </nav>
  );
}
