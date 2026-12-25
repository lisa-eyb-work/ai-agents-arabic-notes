'use client';

/**
 * تاب الإعدادات — كل حاجة بتتحكم في شكل الوكيل وسلوكه.
 *
 * قرار التصميم: الحفظ يدوي (زرار «حفظ التعديلات»)، مش حفظ تلقائي مع كل حرف.
 * السبب: الـsystem prompt هو أهم حاجة في الوكيل، وأي حرف بيتغير بيأثر على
 * كل محادثة. زرار واضح + مؤشر «في تعديلات مش محفوظة» أأمن من حفظ صامت.
 */
import { useEffect, useMemo, useState } from 'react';
import { api, ApiError, type Settings } from '@/lib/api';
import { formatNumber } from '@/lib/format';

type ProviderPreset = { label: string; baseUrl: string; model: string };

export default function SettingsTab() {
  const [original, setOriginal] = useState<Settings | null>(null);
  const [form, setForm] = useState<Settings | null>(null);
  const [providers, setProviders] = useState<Record<string, ProviderPreset>>({});
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [stats, setStats] = useState<Awaited<ReturnType<typeof api.getStats>> | null>(null);

  useEffect(() => {
    void (async () => {
      try {
        const [data, statsData] = await Promise.all([api.getSettings(), api.getStats()]);
        setOriginal(data.settings);
        setForm(data.settings);
        setProviders(data.providers || {});
        setStats(statsData);
      } catch (err) {
        setError(err instanceof ApiError ? err.message : 'مش قادر أحمّل الإعدادات.');
      }
    })();
  }, []);

  const dirty = useMemo(() => {
    if (!original || !form) return false;
    return (Object.keys(form) as (keyof Settings)[]).some((key) => form[key] !== original[key]);
  }, [original, form]);

  const set = <K extends keyof Settings>(key: K, value: Settings[K]) => {
    setForm((prev) => (prev ? { ...prev, [key]: value } : prev));
    setSaved(null);
  };

  /** اختيار مزوّد جاهز بيملا الـbase_url والموديل الافتراضيين — وكلهم قابلين للتعديل. */
  const applyPreset = (name: string) => {
    const preset = providers[name];
    setForm((prev) =>
      prev
        ? {
            ...prev,
            provider: name,
            baseUrl: preset?.baseUrl || prev.baseUrl,
            model: preset?.model || prev.model,
          }
        : prev
    );
    setSaved(null);
  };

  const save = async () => {
    if (!form || !original) return;
    setBusy(true);
    setError(null);
    setSaved(null);

    // بنبعت الحقول اللي اتغيرت بس — أقل بيانات، وكل تعديل بيتسجل بأسماء
    // الحقول في admin_audit
    const patch: Partial<Settings> = {};
    for (const key of Object.keys(form) as (keyof Settings)[]) {
      if (form[key] !== original[key]) (patch as any)[key] = form[key];
    }

    try {
      const result = await api.saveSettings(patch);
      setOriginal(result.settings);
      setForm(result.settings);
      setSaved(`اتحفظ ${formatNumber(result.changed.length)} حقل.`);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'مش قادر أحفظ.');
    } finally {
      setBusy(false);
    }
  };

  if (!form) {
    return <div className="card section">{error ?? 'بيتحمّل…'}</div>;
  }

  return (
    <>
      {stats && (
        <div className="stat-grid" style={{ marginBottom: 18 }}>
          <div className="stat">
            <div className="stat-label">رسائل النهاردة</div>
            <div className="stat-value">{formatNumber(stats.today.messages)}</div>
          </div>
          <div className="stat">
            <div className="stat-label">محادثات (إجمالي)</div>
            <div className="stat-value">{formatNumber(stats.totals.conversations)}</div>
          </div>
          <div className="stat">
            <div className="stat-label">اترفض بالحماية</div>
            <div className="stat-value">{formatNumber(stats.today.blocked)}</div>
          </div>
          <div className="stat">
            <div className="stat-label">توكنز النهاردة</div>
            <div className="stat-value">{formatNumber(stats.today.tokens)}</div>
          </div>
        </div>
      )}


      {/* قمع التحويل — A/B بيتحسم بأرقام مش بإحساس */}
      {stats && stats.funnel && stats.funnel.length > 0 && (
        <div className="card section" style={{ marginBottom: 16 }}>
          <h3 style={{ marginTop: 0 }}>قمع التحويل (اختبار الافتتاحية)</h3>
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>النسخة</th>
                  <th>محادثات</th>
                  <th>اتكلموا</th>
                  <th>طلبوا تواصل</th>
                  <th>ليدز</th>
                  <th>نسبة التحويل</th>
                </tr>
              </thead>
              <tbody>
                {stats.funnel.map((row) => (
                  <tr key={row.variant}>
                    <td>{row.variant === 'b' ? 'ب' : 'أ'}</td>
                    <td>{formatNumber(row.conversations)}</td>
                    <td>{formatNumber(row.talked)}</td>
                    <td>{formatNumber(row.contactRequests)}</td>
                    <td>{formatNumber(row.leads)}</td>
                    <td>{row.rate}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="hint" style={{ marginBottom: 0 }}>
            النسبة = طلبوا تواصل ÷ اللي اتكلموا فعلًا. النسخة (ب) بتظهر للزوار الجدد بس لما السطر التاني مليان.
          </p>
        </div>
      )}

      {error && <div className="notice notice-danger" style={{ marginBottom: 14 }}>{error}</div>}
      {saved && <div className="notice notice-ok" style={{ marginBottom: 14 }}>{saved}</div>}
      {form.provider === 'mock' && (
        <div className="notice notice-warn" style={{ marginBottom: 14 }}>
          وضع الديمو شغال: الردود ثابتة من غير أي موديل، عشان الصفحة العامة ما تطلعش خطأ قبل ما
          مفتاح المزوّد يتضبط. أول ما تحط المفتاح، اختار المزوّد (Groq مثلاً) من تحت واحفظ.
        </div>
      )}

      {stats && !stats.provider.keyConfigured && form.provider !== 'mock' && (
        <div className="notice notice-warn" style={{ marginBottom: 14 }}>
          مفتاح المزوّد ({stats.provider.keyEnv}) مش مضبوط على السيرفر. الوكيل هيرفض يرد لحد ما
          تحطه في متغيرات بيئة Cloudflare.
        </div>
      )}

      {/* ---------------------------- شكل الوكيل ---------------------------- */}
      <section className="card section">
        <h2>شكل الوكيل</h2>
        <p className="section-sub">الاسم ورسالة الترحيب اللي بيشوفها الزائر في الصفحة العامة.</p>

        <div className="grid-2">
          <div className="field">
            <label htmlFor="agentName">اسم الوكيل</label>
            <input
              id="agentName"
              className="input"
              value={form.agentName}
              onChange={(event) => set('agentName', event.target.value)}
              maxLength={80}
            />
          </div>
          <div className="field">
            <label htmlFor="dailyMessageLimit">حد الرسايل اليومي لكل IP</label>
            <input
              id="dailyMessageLimit"
              className="input"
              type="number"
              min={1}
              max={1000}
              value={form.dailyMessageLimit}
              onChange={(event) => set('dailyMessageLimit', Number(event.target.value))}
              dir="ltr"
            />
            <span className="hint">حماية المفتاح: الزائر الواحد ما يعديش الرقم ده في اليوم (UTC).</span>
          </div>
        </div>

        <div className="field">
          <label htmlFor="welcomeMessage">رسالة الترحيب</label>
          <textarea
            id="welcomeMessage"
            className="textarea"
            value={form.welcomeMessage}
            onChange={(event) => set('welcomeMessage', event.target.value)}
            maxLength={600}
            style={{ minHeight: 80 }}
          />
        </div>

        <div className="field">
          <label htmlFor="welcomeMessageB">رسالة الترحيب — النسخة (ب) لاختبار A/B</label>
          <textarea
            id="welcomeMessageB"
            className="textarea"
            value={form.welcomeMessageB ?? ''}
            onChange={(event) => set('welcomeMessageB', event.target.value)}
            maxLength={600}
            placeholder="سيبها فاضية لو مش عايز تشغّل الاختبار"
            style={{ minHeight: 80 }}
          />
          <span className="hint">الزائر الجديد بياخد نسخة واحدة ويثبت عليها. نص الزوار هيشوفوا السطر ده.</span>
        </div>

        <div className="field" style={{ marginBottom: 0 }}>
          <label htmlFor="globalDailyLimit">سقف الموقع كله في اليوم (0 = مفتوح)</label>
          <input
            id="globalDailyLimit"
            className="input"
            type="number"
            min={0}
            value={form.globalDailyLimit}
            onChange={(event) => set('globalDailyLimit', Number(event.target.value))}
            dir="ltr"
            style={{ maxWidth: 220 }}
          />
          <span className="hint">
            الحماية التانية: لو حد لف على عناوين IP كتير، السقف ده بيوقف الموقع كله قبل ما المفتاح يخلص.
          </span>
        </div>
      </section>

      {/* --------------------------- المزوّد والموديل --------------------------- */}
      <section className="card section">
        <h2>المزوّد والموديل</h2>
        <p className="section-sub">
          المفتاح نفسه مش هنا — القاعدة فيها <strong>اسم</strong> متغير البيئة بس، والقيمة على السيرفر.
        </p>

        <div className="grid-2">
          <div className="field">
            <label htmlFor="provider">المزوّد</label>
            <select
              id="provider"
              className="select"
              value={form.provider}
              onChange={(event) => applyPreset(event.target.value)}
            >
              {Object.entries(providers).map(([key, preset]) => (
                <option key={key} value={key}>
                  {preset.label}
                </option>
              ))}
              {!providers[form.provider] && <option value={form.provider}>{form.provider}</option>}
            </select>
          </div>
          <div className="field">
            <label htmlFor="model">الموديل</label>
            <input
              id="model"
              className="input"
              value={form.model}
              onChange={(event) => set('model', event.target.value)}
              dir="ltr"
            />
          </div>
        </div>

        <div className="grid-2">
          <div className="field">
            <label htmlFor="baseUrl">Base URL</label>
            <input
              id="baseUrl"
              className="input"
              value={form.baseUrl}
              onChange={(event) => set('baseUrl', event.target.value)}
              dir="ltr"
            />
            <span className="hint">لازم يبقى API متوافق مع OpenAI: بيضيف عليه /chat/completions.</span>
          </div>
          <div className="field">
            <label htmlFor="apiKeyEnv">اسم متغير المفتاح</label>
            <input
              id="apiKeyEnv"
              className="input"
              value={form.apiKeyEnv}
              onChange={(event) => set('apiKeyEnv', event.target.value.toUpperCase())}
              dir="ltr"
            />
            <span className="hint">اسم المتغير على السيرفر، مش المفتاح. افتراضيًا AI_API_KEY.</span>
          </div>
        </div>

        <div className="grid-3" style={{ marginBottom: 0 }}>
          <div className="field">
            <label htmlFor="temperature">Temperature</label>
            <input
              id="temperature"
              className="input"
              type="number"
              step="0.1"
              min={0}
              max={2}
              value={form.temperature}
              onChange={(event) => set('temperature', Number(event.target.value))}
              dir="ltr"
            />
          </div>
          <div className="field">
            <label htmlFor="maxOutputTokens">أقصى توكنز للرد</label>
            <input
              id="maxOutputTokens"
              className="input"
              type="number"
              min={64}
              max={4096}
              value={form.maxOutputTokens}
              onChange={(event) => set('maxOutputTokens', Number(event.target.value))}
              dir="ltr"
            />
          </div>
          <div className="field">
            <label htmlFor="historyTurns">عدد الردود السابقة في السياق</label>
            <input
              id="historyTurns"
              className="input"
              type="number"
              min={0}
              max={20}
              value={form.historyTurns}
              onChange={(event) => set('historyTurns', Number(event.target.value))}
              dir="ltr"
            />
          </div>
        </div>
      </section>

      {/* ---------------------------- التعليمات ---------------------------- */}
      <section className="card section">
        <h2>تعليمات الوكيل (System prompt)</h2>
        <p className="section-sub">
          ده أهم حاجة في اللوحة. بيتحط قبل كل محادثة، وفوقه بلوك المعرفة وقواعد السعر.
        </p>
        <div className="field" style={{ marginBottom: 0 }}>
          <textarea
            className="textarea textarea-mono"
            value={form.systemPrompt}
            onChange={(event) => set('systemPrompt', event.target.value)}
            maxLength={8000}
            style={{ minHeight: 320, direction: 'rtl', textAlign: 'right' }}
            aria-label="تعليمات الوكيل"
          />
          <span className="hint">{formatNumber(form.systemPrompt.length)} / 8000 حرف</span>
        </div>
      </section>

      {/* ------------------------------ الحفظ ------------------------------ */}
      <div
        style={{
          position: 'sticky',
          bottom: 16,
          display: 'flex',
          gap: 10,
          alignItems: 'center',
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius)',
          padding: '12px 16px',
          boxShadow: 'var(--shadow)',
        }}
      >
        <button type="button" className="btn" onClick={() => void save()} disabled={busy || !dirty}>
          {busy ? 'بيحفظ…' : 'حفظ التعديلات'}
        </button>
        <button
          type="button"
          className="btn btn-ghost"
          onClick={() => {
            setForm(original);
            setSaved(null);
          }}
          disabled={!dirty || busy}
        >
          تراجع
        </button>
        <span style={{ marginInlineStart: 'auto', fontSize: '0.8rem', color: 'var(--text-faint)' }}>
          {dirty ? 'في تعديلات مش محفوظة' : `آخر حفظ: ${form.updatedBy ?? '—'}`}
        </span>
      </div>
    </>
  );
}
