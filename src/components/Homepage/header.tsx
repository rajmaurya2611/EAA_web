import { Link, NavLink } from 'react-router-dom';
import EAALogo from '../../assets/app_logo.png';

export default function HeaderComponent() {
  return <header className="eaa-header">
    <div className="eaa-nav-shell">
      <Link to="/" className="eaa-brand" aria-label="Engineers at AKTU home">
        <img src={EAALogo} alt="" width={40} height={40}/>
        <span>Engineers<span className="eaa-brand-accent"> at AKTU</span><small>THE STUDENT COMPANION</small></span>
      </Link>
      <nav aria-label="Primary navigation" className="eaa-nav">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/notices">Notices</NavLink>
        <a className="eaa-nav-resources" href="/#features">Resources</a>
        <a className="eaa-button eaa-nav-download" href="https://play.google.com/store/apps/details?id=com.bestofluck.engineersataktu" target="_blank" rel="noopener noreferrer">Get the app <span aria-hidden="true">↗</span></a>
      </nav>
    </div>
  </header>;
}
