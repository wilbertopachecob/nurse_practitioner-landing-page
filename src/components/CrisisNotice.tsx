import { ReactNode } from 'react';
import { Trans, useTranslation } from 'react-i18next';
import { FaExclamationTriangle } from 'react-icons/fa';

const CrisisLink = ({ href, hint, children }: { href: string; hint: string; children?: ReactNode }) => (
  <a href={href}>
    {children}
    <span className="sr-only"> ({hint})</span>
  </a>
);

const CrisisNotice: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="container crisis-notice-wrap">
      <aside className="crisis-notice" role="note" aria-label={t('crisis.title')}>
        <span className="crisis-ico" aria-hidden="true">
          <FaExclamationTriangle />
        </span>
        <div className="crisis-body">
          <b>{t('crisis.title')}</b>
          <p>
            <Trans
              i18nKey="crisis.body"
              components={{
                emergency: <CrisisLink href="tel:911" hint={t('aria.emergency')} />,
                lifeline: <CrisisLink href="tel:988" hint={t('aria.lifeline')} />,
              }}
            />
          </p>
        </div>
      </aside>
    </div>
  );
};

export default CrisisNotice;
