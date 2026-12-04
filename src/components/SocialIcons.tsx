import { memo } from 'react';
import { useTranslation } from 'react-i18next';
import { FaInstagram, FaFacebook, FaLinkedin } from 'react-icons/fa';
import { SOCIAL_MEDIA } from '@/constants';
import '@/components/SocialIcons.css';

const SocialIcons = memo(() => {
  const { t } = useTranslation();
  const newTab = t('aria.newTab');

  return (
    <nav className="social-icons" aria-label={t('social.label')}>
      <a href={SOCIAL_MEDIA.instagram} target="_blank" rel="noopener noreferrer">
        <FaInstagram aria-hidden="true" />
        <span className="sr-only">{t('social.instagram')} ({newTab})</span>
      </a>
      <a href={SOCIAL_MEDIA.facebook} target="_blank" rel="noopener noreferrer">
        <FaFacebook aria-hidden="true" />
        <span className="sr-only">{t('social.facebook')} ({newTab})</span>
      </a>
      <a href={SOCIAL_MEDIA.linkedin} target="_blank" rel="noopener noreferrer">
        <FaLinkedin aria-hidden="true" />
        <span className="sr-only">{t('social.linkedin')} ({newTab})</span>
      </a>
    </nav>
  );
});

SocialIcons.displayName = 'SocialIcons';

export default SocialIcons;
