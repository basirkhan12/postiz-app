'use client';

import { useVariables } from '@gitroom/react/helpers/variable.context';
import { useT } from '@gitroom/react/translation/get.transation.service.client';

// Always-visible Terms, Privacy and (AGPL-3.0) source code links
export const LegalLinksComponent = () => {
  const { sourceCodeUrl } = useVariables();
  const t = useT();
  return (
    <div className="flex flex-col items-center gap-[4px] text-[10px] leading-[12px] text-textItemBlur text-center">
      <a className="hover:text-newTextColor" href="/terms" target="_blank">
        {t('terms', 'Terms')}
      </a>
      <a className="hover:text-newTextColor" href="/privacy" target="_blank">
        {t('privacy', 'Privacy')}
      </a>
      {!!sourceCodeUrl && (
        <a
          className="hover:text-newTextColor"
          href={sourceCodeUrl}
          target="_blank"
          rel="noreferrer"
        >
          {t('source_code', 'Source code')}
        </a>
      )}
    </div>
  );
};
