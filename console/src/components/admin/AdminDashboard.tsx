'use client';

/**
 * اللوحة: فحص الجلسة، التابات، والشريط العلوي.
 *
 * كل تاب بيعمل تحميل بياناته لوحده لما يتفتح (مش كل حاجة مرة واحدة)، عشان
 * اللوحة تفتح بسرعة وكل تاب يتحمّل بطلبه.
 */
import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { api, ApiError } from '@/lib/api';
import SettingsTab from './SettingsTab';
import GuardrailsTab from './GuardrailsTab';
import KnowledgeTab from './KnowledgeTab';
import LogsTab from './LogsTab';
import LeadsTab from './LeadsTab';
import VisitorsTab from './VisitorsTab';

type TabKey = 'settings' | 'leads' | 'visitors' | 'guardrails' | 'knowledge' | 'logs';

const TABS: { key: TabKey; label: string }[] = [
  { key: 'settings', label: 'الإعدادات' },
  { key: 'leads', label: 'الطلبات' },
  { key: 'visitors', label: 'الزوار' },
  { key: 'guardrails', label: 'الحماية' },
  { key: 'knowledge', label: 'المعرفة' },
  { key: 'logs', label: 'السجل' },
];

export default function AdminDashboard() {
  const router = useRouter();
  const [state, setState] = useState<'checking' | 'in' | 'out'>('checking');
  const [email, setEmail] = useState<string | null>(null);
  const [tab, setTab] = useState<TabKey>('settings');
  const [error, setError] = useState<string | null>(null);

  const checkSession = useCallback(async () => {
    try {
      const session = await api.session();
      if (session.authenticated) {
        setEmail(session.email ?? null);
        setState('in');
      } else {
        setState('out');
        router.replace('/admin/login/');
      }
    } catch (err) {
      setState('out');
      setError(err instanceof ApiError ? err.message : 'مش قادر أتحقق من الجلسة.');
    }
  }, [router]);

  useEffect(() => {
    void checkSession();
  }, [checkSession]);

  const logout = async () => {
    await api.logout().catch(() => null);
    router.replace('/admin/login/');
  };

  if (state === 'checking') {
    return (
      <div className="admin-shell">
        <div className="admin-main">
          <div className="card section">بنتحقق من الجلسة…</div>
        </div>
      </div>
    );
  }

  if (state === 'out') {
    return (
      <div className="admin-shell">
        <div className="admin-main">
          <div className="card section">
            <h2>محتاج تسجيل دخول</h2>
            <p className="section-sub">{error ?? 'الجلسة انتهت.'}</p>
            <a className="btn" href="/admin/login/">تسجيل الدخول</a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-shell">
      <div className="admin-top">
        <div className="admin-top-inner">
          <div className="admin-brand">
            لوحة تحكم الوكيل <span>· EYB Tech</span>
          </div>
          <div className="admin-actions">
            <a className="btn btn-ghost btn-sm" href="/" target="_blank" rel="noreferrer">
              الصفحة العامة ↗
            </a>
            <span className="badge badge-ok" title={email ?? ''}>
              {email ?? 'أدمن'}
            </span>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => void logout()}>
              خروج
            </button>
          </div>
        </div>
      </div>

      <div className="tabs">
        <div className="tabs-inner" role="tablist" aria-label="أقسام اللوحة">
          {TABS.map((item) => (
            <button
              key={item.key}
              type="button"
              role="tab"
              className="tab"
              aria-selected={tab === item.key}
              onClick={() => setTab(item.key)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <main className="admin-main">
        {tab === 'settings' && <SettingsTab />}
        {tab === 'leads' && <LeadsTab />}
        {tab === 'visitors' && <VisitorsTab />}
        {tab === 'guardrails' && <GuardrailsTab />}
        {tab === 'knowledge' && <KnowledgeTab />}
        {tab === 'logs' && <LogsTab />}
      </main>
    </div>
  );
}
