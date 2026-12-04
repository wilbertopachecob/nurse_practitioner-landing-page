import { memo, MouseEvent } from 'react';
import { useTranslation } from 'react-i18next';
import BrandLogo from '@/components/BrandLogo';
import { CONTACT, SECTIONS } from '@/constants';
import { scrollToSection } from '@/utils/scroll';

const Footer = memo(() => {
  const { t } = useTranslation();

  const goTo = (event: MouseEvent<HTMLAnchorElement>, id: string): void => {
    event.preventDefault();
    scrollToSection(id);
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col footer-col-brand">
            <BrandLogo variant="footer" />
            <p>{t('footer.blurb')}</p>
          </div>
          <div className="footer-col">
            <h4>{t('footer.explore')}</h4>
            <ul>
              <li>
                <a href={`#${SECTIONS.about}`} onClick={(event) => goTo(event, SECTIONS.about)}>{t('nav.about')}</a>
              </li>
              <li>
                <a href={`#${SECTIONS.approach}`} onClick={(event) => goTo(event, SECTIONS.approach)}>{t('nav.approach')}</a>
              </li>
              <li>
                <a href={`#${SECTIONS.services}`} onClick={(event) => goTo(event, SECTIONS.services)}>{t('nav.services')}</a>
              </li>
              <li>
                <a href={`#${SECTIONS.credentials}`} onClick={(event) => goTo(event, SECTIONS.credentials)}>{t('nav.credentials')}</a>
              </li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>{t('footer.contact')}</h4>
            <ul>
              <li>
                <a href={CONTACT.phone.tel}>
                  <span className="sr-only">{t('aria.call')} </span>
                  {CONTACT.phone.display}
                </a>
              </li>
              <li>
                <a href={CONTACT.email.mailto}>
                  <span className="sr-only">{t('aria.emailAction')} </span>
                  {CONTACT.email.address}
                </a>
              </li>
              <li>
                <a href={CONTACT.drue.website.url} target="_blank" rel="noopener noreferrer">
                  {CONTACT.drue.website.display}
                  <span className="sr-only"> ({t('aria.newTab')})</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p className="footer-copyright">{t('footer.copyright')}</p>
        </div>
      </div>
    </footer>
  );
});

Footer.displayName = 'Footer';

export default Footer;
