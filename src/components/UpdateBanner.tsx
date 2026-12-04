import { useEffect, useState } from 'react';
import { Download, X } from 'lucide-react';
import type { Language } from '../types/index.ts';
import {
  checkForAndroidUpdate,
  type AndroidUpdateInfo,
} from '../services/updater.ts';

interface UpdateBannerProps {
  lang: Language;
}

export function UpdateBanner({ lang }: UpdateBannerProps) {
  const [update, setUpdate] = useState<AndroidUpdateInfo | null>(null);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    let active = true;
    void checkForAndroidUpdate().then((info) => {
      if (active && info) {
        setUpdate(info);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  if (!update || dismissed) return null;

  const isEs = lang === 'es';
  const title = isEs
    ? `Nueva actualización v${update.latestVersion} disponible`
    : `New update v${update.latestVersion} available`;
  const subtitle = isEs
    ? `Versión actual: v${update.currentVersion}`
    : `Current version: v${update.currentVersion}`;
  const btnText = isEs ? 'Descargar APK' : 'Download APK';

  return (
    <div className="w-full max-w-4xl mx-auto px-3 sm:px-4 pt-3">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-sky-500/40 bg-sky-500/10 dark:bg-sky-950/60 px-4 py-3 text-sm">
        <div className="min-w-0 flex-1">
          <p className="font-semibold text-sky-900 dark:text-sky-200">{title}</p>
          <p className="text-xs text-sky-700 dark:text-sky-300/80">{subtitle}</p>
        </div>
        <div className="flex items-center gap-2">
          <a
            href={update.downloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-semibold px-3 py-1.5 text-xs transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            {btnText}
          </a>
          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label={isEs ? 'Cerrar aviso' : 'Dismiss'}
            className="rounded-lg p-1.5 text-sky-700 dark:text-sky-300 hover:bg-sky-500/20 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
