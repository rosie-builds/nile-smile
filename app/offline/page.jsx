'use client';

import Link from 'next/link';
import { useLang } from '../../lib/providers';
import { Icon } from '../../components/ui';

export default function OfflinePage() {
  const { t } = useLang();
  return (
    <main id="main" className="offline">
      <div className="offline-in">
        <span className="badge">
          <Icon.Clock style={{ width: 24, height: 24 }} />
        </span>
        <h1 className="h2">{t.offline.title}</h1>
        <p className="lead">{t.offline.body}</p>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
          <button type="button" className="btn" onClick={() => window.location.reload()}>
            {t.offline.retry}
          </button>
          <Link href="/" className="btn btn--ghost">
            {t.offline.home}
          </Link>
        </div>
      </div>
    </main>
  );
}
