import { Link } from 'react-router-dom';
import { ArrowRightOutlined, FileTextOutlined, GoogleOutlined } from '@ant-design/icons';
import landingImage from '../../assets/Group 30.png';

export default function FirstComponent() {
  return <section className="eaa-hero" data-section="hero">
    <div className="eaa-container eaa-hero-grid">
      <div className="eaa-hero-copy">
        <div className="eaa-kicker"><span className="eaa-status-dot"/> BUILT FOR AKTU STUDENTS</div>
        <h1>Make engineering<br className="hidden lg:block"/> <em>your advantage.</em></h1>
        <p>University notices made readable. Academic resources made accessible. Career opportunities made easier to discover.</p>
        <div className="eaa-hero-actions">
          <Link to="/notices" className="eaa-button"><FileTextOutlined/> Explore AKTU notices <ArrowRightOutlined/></Link>
          <a href="https://play.google.com/store/apps/details?id=com.bestofluck.engineersataktu" target="_blank" rel="noopener noreferrer" className="eaa-button secondary"><GoogleOutlined/> Get the Android app</a>
        </div>
        <p className="eaa-hero-proof">Independent student platform <span>·</span> Since 2021</p>
      </div>
      <div className="eaa-hero-art">
        <div className="eaa-art-grid" aria-hidden="true"/>
        <div className="eaa-art-caption"><span>01 / THE EAA APP</span><span>STUDY · CONNECT · GROW</span></div>
        <img src={landingImage} alt="Engineers at AKTU app showing academic resources and university updates" fetchPriority="high"/>
        <div className="eaa-art-note"><span className="eaa-status-dot"/> One platform. Your entire journey.</div>
      </div>
    </div>
  </section>;
}
