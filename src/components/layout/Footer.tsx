import Image from 'next/image';
import { footer } from '@/data/content';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          {/* Brand */}
          <div>
            <div className="footer-brand">
              <Image
                src="/images/logo-icon-white-bgremoved.png"
                alt="Tequorra"
                width={200}
                height={200}
                style={{ height: '120px', width: 'auto' }}
              />
            </div>
            <p className="footer-tag">{footer.tagline}</p>
          </div>

          {/* Contact */}
          <div className="footer-contact">
            {footer.contact.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="footer-bottom">
          <span>{footer.legal}</span>
          <a href="/privacy">{footer.privacy}</a>
        </div>
      </div>
    </footer>
  );
}
