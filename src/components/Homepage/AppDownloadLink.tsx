import type { ReactNode } from 'react';
import { ArrowRightOutlined } from '@ant-design/icons';
import appLogo from '../../assets/app_logo.png';

const PLAY_STORE = 'https://play.google.com/store/apps/details?id=com.bestofluck.engineersataktu';

type Props = { placement: string; children?: ReactNode; variant?: 'primary' | 'secondary' | 'light'; className?: string };
export default function AppDownloadLink({ placement, children = 'Get the app', variant = 'primary', className = '' }: Props) {
  return <a href={PLAY_STORE} target="_blank" rel="noopener noreferrer"
    data-analytics="app_download_click" data-placement={placement}
    className={`eaa-app-cta eaa-button ${variant === 'primary' ? '' : 'secondary'} ${variant === 'light' ? 'eaa-app-cta-light' : ''} ${className}`}>
    <img src={appLogo} alt="" width={28} height={28} className="eaa-app-cta-logo" />
    <span className="eaa-app-cta-text">{children}</span>
    <ArrowRightOutlined className="eaa-app-cta-arrow" aria-hidden="true" />
  </a>;
}
