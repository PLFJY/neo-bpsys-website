import { Button, FluentProvider, MessageBar, MessageBarBody, Tooltip } from '@fluentui/react-components';
import { ArrowDownload20Regular, Link20Regular } from '@fluentui/react-icons';
import { darkTheme, lightTheme } from '../design/theme';
import type { Copy } from '../data';
export type DownloadInfo = { github: string; proxy1: string; proxy2: string; proxy3: string };
type DownloadCenterProps = { heroCopy: Copy['hero']; isZh: boolean; isWindows: boolean; versionText: string; githubDisabled: boolean; downloadLinks: DownloadInfo; resolvedTheme: "light" | "dark" };
export function DownloadCenter({ heroCopy, isZh, isWindows, versionText, githubDisabled, downloadLinks, resolvedTheme }: DownloadCenterProps) {
  const disabled = !isWindows || githubDisabled;
  const reason = !isWindows ? heroCopy.unsupportedTitle : githubDisabled ? heroCopy.githubDisabledTitle : heroCopy.downloadNow;
  return (
    <FluentProvider applyStylesToPortals={false} theme={resolvedTheme === "light" ? lightTheme : darkTheme} className="hero" role="region" aria-labelledby="product-name">
      <div className="hero-bg" aria-hidden="true" />
      <div className="hero-content">
        <img src="/icon.png" alt="" width="104" height="104" className="software-icon" />
        <h1 className="software-name" id="product-name">neo-bpsys-wpf</h1>
        <p className="software-desc">{heroCopy.desc1}<br />{heroCopy.desc2}</p>
        <div className="system-requirements"><span>{heroCopy.requirements}</span><span>{heroCopy.requirementsWindows}</span></div>
        <Tooltip content={reason} relationship="description">
          <Button as="a" href={disabled ? undefined : isZh ? downloadLinks.proxy1 : downloadLinks.github} appearance="primary" size="large" icon={<ArrowDownload20Regular />} disabledFocusable={disabled} className="download-primary">{disabled ? (!isWindows ? heroCopy.unsupported : heroCopy.githubDisabledTitle) : heroCopy.downloadNow}</Button>
        </Tooltip>
        <p className="download-version" aria-live="polite">{versionText}</p>
        {!isWindows && <p className="download-disabled-tip">{heroCopy.unsupportedTitle}</p>}
        {isZh && isWindows && <div className="backup-download-btn">
          <Button as="a" href={downloadLinks.proxy2} appearance="subtle" icon={<Link20Regular />}>{heroCopy.backup1}</Button>
          <Button as="a" href={downloadLinks.proxy3} appearance="subtle" icon={<Link20Regular />}>{heroCopy.backup2}</Button>
          <Button as="a" href={githubDisabled ? undefined : downloadLinks.github} disabledFocusable={githubDisabled} appearance="subtle" icon={<Link20Regular />}>{heroCopy.githubFallback}</Button>
        </div>}
        {githubDisabled && <MessageBar intent="warning" className="download-message"><MessageBarBody>{heroCopy.disabledTip}</MessageBarBody></MessageBar>}
      </div>
    </FluentProvider>
  );
}
