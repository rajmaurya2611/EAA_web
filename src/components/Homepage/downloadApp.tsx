import { Row, Col } from 'antd';
import AppDownloadLink from './AppDownloadLink';
import appLogo from '../../assets/app_logo.png';
import appPreview from '../../assets/Group.png';
import qrCode from '../../assets/image 4 qr.png';
import playBadge from '../../assets/google-play-black.svg';

export default function DownloadApp() {
  return <section data-section="download" className="eaa-download-section">
    <div className="eaa-container eaa-download-shell">
      <Row gutter={[40, 32]} align="middle">
        <Col xs={24} md={12}>
          <div className="eaa-download-copy">
            <img src={appLogo} alt="Engineers at AKTU app logo" className="eaa-download-logo" width={64} height={64} loading="lazy" />
            <div className="eaa-kicker">YOUR CAMPUS, IN YOUR POCKET</div>
            <h2>Take your engineering journey with you.</h2>
            <p>Access university updates, academic resources and student community features from the Engineers at AKTU Android app.</p>
            <AppDownloadLink placement="download_section">Download on Google Play</AppDownloadLink>
            <div className="eaa-download-qr"><img src={qrCode} width={88} height={88} loading="lazy" alt="QR code for Engineers at AKTU on Google Play"/><div><strong>Scan to download</strong><p>Open your phone camera.</p><img src={playBadge} alt="Available on Google Play" width={118} loading="lazy"/></div></div>
          </div>
        </Col>
        <Col xs={24} md={12}><div className="eaa-download-art"><img src={appPreview} alt="Engineers at AKTU app preview" loading="lazy"/></div></Col>
      </Row>
    </div>
  </section>;
}
