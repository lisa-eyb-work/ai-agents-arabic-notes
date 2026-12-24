'use client';

/**
 * تاب الطلبات — كل lead اتجمع من الشات.
 *
 * اللي بيبان: الاسم ووسيلة التواصل والخدمة والتوقيت والفئة، والحالة.
 * الحالة بتتغير من هنا (جديد → اتكلمنا → كسبنا/خسرنا)، والحذف متاح لأن
 * صاحب البيانات ليه حق يطلب مسحها.
 */
import { useCallback, useEffect, useState } from 'react';
import { api, ApiError, type Lead } from '@/lib/api';
import { formatDate, formatNumber } from '@/lib/format';

const STATUS_LABELS: Record<string, string> = {
  draft: 'لسه فورم',
  submitted: 'جديد',
  contacted: 'اتكلمنا',
  won: 'كسبنا',
  lost: 'خسرنا',
};

const SERVICE_LABELS: Record<string, string> = {
  web: 'تطبيقات ويب',
  ai: 'ذكاء اصطناعي',
  consulting: 'استشارات',
  unsure: 'مش متأكد',
};

const TIMELINE_LABELS: Record<string, string> = {
  now: 'فورًا',
  quarter: 'خلال ٣ شهور',
  later: 'بعد كده',
  unsure: 'غير محدد',
};

const BAND_LABELS: Record<string, string> = {
  small: 'محدودة',
  medium: 'متوسطة',
  large: 'أكبر',
  unsure: 'غير واضح',
};

export default function LeadsTab() {
  const [leads, setLeads] = useState<Lead[] | null>(null);
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [error, setError] = useState<string | null>(null);
  const [openId, setOpenId] = useState<number | null>(null);
  const [detail, setDetail] = useState<{ lead: Lead; messages: { role: string; content: string; created_at: string }[] } | null>(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    try {
      const data = await api.getLeads();
      setLeads(data.leads);
      const map: Record<string, number> = {};
      for (const row of data.counts) map[row.status] = row.n;
      setCounts(map);
      setError(null);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'مش قادر أحمّل الطلبات.');
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const open = async (id: number) => {
    if (openId === id) {
      setOpenId(null);
      setDetail(null);
      return;
    }
    setOpenId(id);
    setDetail(null);
    try {
      setDetail(await api.getLeadDetail(id));
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'مش قادر أحمّل الطلب.');
    }
  };

  const setStatus = async (id: number, status: string) => {
    setBusy(true);
    try {
      await api.setLeadStatus(id, status);
      await load();
      if (openId === id) setDetail(await api.getLeadDetail(id));
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'مش قادر أغيّر الحالة.');
    } finally {
      setBusy(false);
    }
  };

  const remove = async (id: number) => {
    setBusy(true);
    try {
      await api.deleteLead(id);
      setOpenId(null);
      setDetail(null);
      await load();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'مش قادر أمسح الطلب.');
    } finally {
      setBusy(false);
    }
  };

  const submitted = leads?.filter((lead) => lead.status !== 'draft') ?? [];

  return (
    <>
      {error && <div className="notice notice-danger" style={{ marginBottom: 14 }}>{error}</div>}

      <div className="stat-grid" style={{ marginBottom: 18 }}>
        <div className="stat">
          <div className="stat-label">طلبات كاملة</div>
          <div className="stat-value">{formatNumber(submitted.length)}</div>
          <div className="stat-label">بيانات + موافقة</div>
        </div>
        <div className="stat">
          <div className="stat-label">جديد</div>
          <div className="stat-value">{formatNumber(counts.submitted ?? 0)}</div>
          <div className="stat-label">لسه ما اتكلمناش</div>
        </div>
        <div className="stat">
          <div className="stat-label">طلب تواصل بدون بيانات</div>
          <div className="stat-value">{formatNumber(counts.draft ?? 0)}</div>
          <div className="stat-label">الفورم اتفتح وما اتحفظش</div>
        </div>
        <div className="stat">
          <div className="stat-label">كسبنا</div>
          <div className="stat-value">{formatNumber(counts.won ?? 0)}</div>
          <div className="stat-label">اتقفلت بنجاح</div>
        </div>
      </div>

      <section className="card section">
        <h2>الطلبات</h2>
        <p className="section-sub">
          كل صف = محادثة وصلت لمرحلة «طلب تواصل». اللي بياناته كاملة بيظهر بوسيلة تواصل؛ اللي وقف عند
          الفورم بيبان كـ«لسه فورم» — وده رقم مفيد: بيقولك كام زائر طلب التواصل وما كمّلش.
        </p>

        {leads && leads.length === 0 && <div className="notice">مفيش طلبات لسه.</div>}

        <div className="log-list">
          {(leads ?? []).map((lead) => (
            <div key={lead.id}>
              <button type="button" className="log-row" onClick={() => void open(lead.id)}>
                <div className="log-preview">
                  <div className="truncate">
                    {lead.name ? `${lead.name}${lead.company ? ' — ' + lead.company : ''}` : 'بدون بيانات تواصل'}
                    {lead.contact ? ` · ${lead.contact}` : ''}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-faint)' }}>
                    {SERVICE_LABELS[lead.service ?? 'unsure'] ?? '—'} ·{' '}
                    {lead.requested_at ? formatDate(lead.requested_at) : '—'}
                  </div>
                </div>
                <span className={`badge ${lead.score >= 70 ? 'badge-ok' : lead.score >= 40 ? 'badge-warn' : ''}`}>
                  {formatNumber(lead.score)} / 100
                </span>
                <span className={`badge ${lead.status === 'submitted' ? 'badge-ok' : ''}`}>
                  {STATUS_LABELS[lead.status] ?? lead.status}
                </span>
              </button>

              {openId === lead.id && (
                <div style={{ margin: '10px 0 4px', padding: '12px 4px' }}>
                  {!detail && <div className="notice">بيتحمّل…</div>}
                  {detail && (
                    <>
                      <div className="turn" style={{ marginBottom: 10 }}>
                        <div className="turn-head">
                          <span className="badge">بيانات الطلب</span>
                          <span>{detail.lead.contact_kind === 'phone' ? 'موبايل' : 'إيميل'}</span>
                        </div>
                        <div className="turn-body">
                          {`الاسم: ${detail.lead.name ?? '—'}
التواصل: ${detail.lead.contact ?? '—'}
الشركة: ${detail.lead.company ?? '—'}
الخدمة: ${SERVICE_LABELS[detail.lead.service ?? 'unsure'] ?? '—'}
التوقيت: ${TIMELINE_LABELS[detail.lead.timeline ?? 'unsure'] ?? '—'}
الميزانية: ${BAND_LABELS[detail.lead.budget_band ?? 'unsure'] ?? '—'}
المشكلة: ${detail.lead.problem ?? '—'}
الموافقة: ${detail.lead.summary ? 'اتحفظت' : '—'}`}
                        </div>
                        {detail.lead.summary && (
                          <div className="turn-body" style={{ color: 'var(--brand-strong)' }}>
                            {detail.lead.summary}
                          </div>
                        )}
                      </div>

                      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
                        {['submitted', 'contacted', 'won', 'lost'].map((status) => (
                          <button
                            key={status}
                            type="button"
                            className={`btn btn-sm ${detail.lead.status === status ? '' : 'btn-ghost'}`}
                            disabled={busy}
                            onClick={() => void setStatus(detail.lead.id, status)}
                          >
                            {STATUS_LABELS[status]}
                          </button>
                        ))}
                        <button
                          type="button"
                          className="btn btn-sm btn-danger"
                          disabled={busy}
                          onClick={() => void remove(detail.lead.id)}
                        >
                          حذف الطلب
                        </button>
                      </div>

                      <div className="transcript">
                        {detail.messages.map((message, index) => (
                          <div key={index} className={`turn ${message.role === 'user' ? 'turn-user' : ''}`}>
                            <div className="turn-head">
                              <span className="badge">{message.role === 'user' ? 'الزائر' : 'الوكيل'}</span>
                              <span>{formatDate(message.created_at)}</span>
                            </div>
                            <div className="turn-body">{message.content}</div>
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
