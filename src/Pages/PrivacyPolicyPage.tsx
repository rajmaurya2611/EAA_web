import HeaderComponent from '../components/Homepage/header';
import Footer from '../components/Homepage/footer';
import { useSeo } from '../lib/useSeo';
import { analyticsEnabled, getConsent, setConsent, resetConsent } from '../lib/analytics';
import { useEffect, useState } from 'react';
import { Button } from 'antd';

export default function PrivacyPolicy() {
  const [preference, setPreference] = useState(getConsent);
  useEffect(() => {
    const sync = () => setPreference(getConsent());
    window.addEventListener('eaa:consent', sync);
    return () => window.removeEventListener('eaa:consent', sync);
  }, []);
  useEffect(() => {
    if (window.location.hash === '#website-analytics') document.getElementById('website-analytics')?.scrollIntoView();
  }, []);
  useSeo({ title: 'Privacy Policy | Engineers at AKTU', description: 'Privacy policy for the Engineers at AKTU app and website.', path: '/privacypolicy' });
  return <div className="eaa-site"><HeaderComponent/><main className="eaa-privacy-content space-y-10">
              {/* Privacy Policy */}
              <section id="privacy-policy" className="scroll-mt-8">
                <h1 className="text-3xl font-bold mb-2">
                  Privacy Policy
                </h1>
                <p className="text-gray-600 mb-6">
                  App policy updated: 28 June 2025
                </p>
                <p className="leading-relaxed mb-6">
                  R Cube Digital Studios built the Engineers at AKTU app as a
                  Free application. This Service is provided by R Cube Digital
                  Studios at no cost and is intended for use as is. If you
                  disagree with this policy in whole or in part, you may
                  uninstall or stop using the application at any time.
                </p>
              </section>

              {/* Owner & Data Controller */}
              <section id="owner-and-data-controller" className="scroll-mt-8">
                <h2 className="text-2xl font-bold mb-2">
                  Owner & Data Controller
                </h2>
                <ul className="list-disc pl-5 leading-relaxed mb-6">
                  <li>R Cube Digital Studios</li>
                  <li>connect2rcubedigitalstudio@gmail.com</li>
                  <li>engineersataktu@gmail.com</li>
                </ul>
              </section>

              {/* What Information Do We Collect? */}
              <section
                id="what-information-do-we-collect"
                className="scroll-mt-8"
              >
                <h2 className="text-2xl font-bold mb-2">
                  What Information Do We Collect?
                </h2>
                <ul className="list-disc pl-5 leading-relaxed mb-6">
                  <li>Name</li>
                  <li>College Name</li>
                  <li>Academic Year</li>
                  <li>Branch</li>
                  <li>Email address</li>
                  <li>Profile photo (optional, encrypted)</li>
                </ul>
                <p className="leading-relaxed mb-6">
                  No location or biometric data is collected. Some data is
                  stored locally via SharedPreferences or Room Database.
                </p>
              </section>

              {/* Media Access */}
              <section id="media-access" className="scroll-mt-8">
                <h2 className="text-2xl font-bold mb-2">Media Access</h2>
                <p className="leading-relaxed mb-6">
                  Used only for profile photo upload, stored securely in
                  encrypted form.
                </p>
              </section>

              {/* Non-Personal Information */}
              <section
                id="non-personal-information"
                className="scroll-mt-8"
              >
                <h2 className="text-2xl font-bold mb-2">
                  Non-Personal Information
                </h2>
                <p className="leading-relaxed mb-6">
                  No device model or OS data is collected directly. However,
                  Firebase and ad networks may collect such data automatically.
                </p>
              </section>

              {/* Data Usage */}
              <section id="data-usage" className="scroll-mt-8">
                <h2 className="text-2xl font-bold mb-2">Data Usage</h2>
                <ul className="list-disc pl-5 leading-relaxed mb-6">
                  <li>Improve performance</li>
                  <li>Bug tracking via Firebase</li>
                  <li>App analytics</li>
                  <li>Notification personalization</li>
                  <li>Optional promotional emails</li>
                </ul>
              </section>

              {/* Data Storage */}
              <section id="data-storage" className="scroll-mt-8">
                <h2 className="text-2xl font-bold mb-2">Data Storage</h2>
                <p className="leading-relaxed mb-6">
                  Data is stored online in encrypted form via Firebase. Some
                  settings/preferences are saved locally.
                </p>
              </section>

              {/* Third-Party Services */}
              <section id="third-party-services" className="scroll-mt-8">
                <h2 className="text-2xl font-bold mb-2">
                  Third-Party Services
                </h2>
                <p className="leading-relaxed mb-6">
                  The app uses:
                </p>
                <ul className="list-disc pl-5 leading-relaxed mb-6">
                  <li>Firebase</li>
                  <li>AdMob</li>
                  <li>YouTube, Instagram, LinkedIn, Google Drive (external links)</li>
                </ul>
                <p className="leading-relaxed mb-6">
                  Each third-party provider has its own privacy policy.
                </p>
              </section>

              {/* User Rights & Control */}
              <section id="user-rights-and-control" className="scroll-mt-8">
                <h2 className="text-2xl font-bold mb-2">
                  User Rights & Control
                </h2>
                <p className="leading-relaxed mb-6">
                  Users can view data within the app. To delete data, contact:
                  engineersataktu@gmail.com. Requests are handled within 14
                  working days.
                </p>
              </section>

              {/* Security */}
              <section id="security" className="scroll-mt-8">
                <h2 className="text-2xl font-bold mb-2">Security</h2>
                <p className="leading-relaxed mb-6">
                  Data is encrypted and access is restricted. While we strive to
                  protect your data, no method is 100% secure.
                </p>
              </section>

              {/* Children’s Privacy */}
              <section id="childrens-privacy" className="scroll-mt-8">
                <h2 className="text-2xl font-bold mb-2">
                  Children’s Privacy
                </h2>
                <p className="leading-relaxed mb-6">
                  The app is not intended for children under 13. We do not
                  knowingly collect data from children.
                </p>
              </section>

              {/* Policy Updates */}
              <section id="policy-updates" className="scroll-mt-8">
                <h2 className="text-2xl font-bold mb-2">Policy Updates</h2>
                <p className="leading-relaxed mb-6">
                  Changes will be announced via email, in-app notifications, and
                  at{" "}
                  <a
                    href="https://www.engineersataktu.in"
                    className="text-blue-600 hover:underline"
                  >
                    www.engineersataktu.in
                  </a>
                  .
                </p>
              </section>

              {/* Contact Us */}
              <section id="contact-us" className="scroll-mt-8">
                <h2 className="text-2xl font-bold mb-2">Contact Us</h2>
                <ul className="list-disc pl-5 leading-relaxed">
                  <li>connect2rcubedigitalstudio@gmail.com</li>
                  <li>engineersataktu@gmail.com</li>
                </ul>
              </section>


              <section id="website-analytics">
                <h2 className="text-2xl font-bold mb-2">Website analytics preferences</h2>
                <p>Our website uses Vercel Web Analytics and limited cookieless Google Analytics 4 measurement by default to understand visits, engagement and feature usage. These services may process browser, device, approximate location and interaction data. Google Analytics storage is disabled unless you explicitly enable analytics cookies below. We do not intentionally send raw search text, contact details or full query strings to GA4. Advertising storage and personalization are disabled. You can opt out of both analytics services below; website features remain available.</p>
                <p className="mt-3"><a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google Privacy Policy</a> · <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">Vercel Privacy Policy</a></p>
                {analyticsEnabled && <div className="eaa-privacy-controls">
                  <p role="status"><strong>Current preference:</strong> {preference === 'denied' ? 'Analytics disabled' : preference === 'granted' ? 'Analytics with cookies' : 'Cookieless measurement'}</p>
                  <div className="eaa-privacy-actions">
                    <Button type="primary" disabled={preference === 'granted'} onClick={() => setConsent('granted')}>Enable analytics cookies</Button>
                    <Button disabled={preference === 'denied'} onClick={() => { setConsent('denied'); window.location.reload(); }}>Disable analytics</Button>
                    <Button disabled={preference === null} onClick={() => { resetConsent(); window.location.reload(); }}>Use cookieless measurement</Button>
                  </div>
                </div>}
              </section>
</main><Footer/></div>;
}
