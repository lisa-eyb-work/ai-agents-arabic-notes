'use client';

/**
 * تاب الزوار — ملف واحد لكل زائر فيه محادثاته وطلباته.
 *
 * الفايدة: نفس الزائر بيفتح الشات كذا مرة؛ هنا بيتجمعوا في مكان واحد،
 * فتقدر تشوف إن حد رجع تاني وسأل مرتين قبل ما يطلب — وده مؤشر نية شراء.
 */
import { useEffect, useState } from 'react';
import { api, ApiError } from '@/lib/api';
import { formatDate, formatNumber, relativeTime } from '@/lib/format';

type VisitorRow = {
  id: string;
  first_seen: string;
  last_seen: string;
  sessions: number;
  conversations: number;
  country: string | null;
  city: string | null;
  referrer: string | null;
  leads_count: number;
  best_score: number | null;
};

type VisitorDetail = {
  visitor: VisitorRow & { ip_hash: string };
  conversations: { id: string; created_at: string; last_seen_at: string; message_count: number; country: string | null; referrer: string | null }[];
  leads: { id: number; status: string; name: string | null; contact: string | null; service: string | null; score: number; summary: string | null }[];
};

/** مصدر الزيارة بشكل مقروء. */
function sourceLabel(referrer: string | null): string {
  if (!referrer) return 'مباشر';
  try {
    const host = new URL(referrer).hostname.replace('www.', '');
    if (host.includes('linkedin')) return 'لينكدإن';
    if (host.includes('google')) return 'جوجل';
    if (host.includes('facebook')) return 'فيسبوك';
    if (host.includes('eybtech')) return 'داخل الموقع';
    return host;
  } catch {
    return 'غير معروف';
  }
}

export default function VisitorsTab() {
  const [rows, setRows] = useState<VisitorRow[] | null>(null);
  const [totals, setTotals] = useState<{ visitors: number; conversations: number; leads: number } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);
  const [detail, setDetail] = useState<VisitorDetail | null>(null);

  useEffect(() => {
    void (async () => {
      try {
        const data = await api.getVisitors();
        setRows(data.visitors);
        setTotals(data.totals);
      } catch (err) {
        setError(err instanceof ApiError ? err.message : 'مش قادر أحمّل الزوار.');
      }
    })();
  }, []);

  const open = async (id: string) => {
    if (openId === id) {
      setOpenId(null);
      setDetail(null);
      return;
    }
    setOpenId(id);
    setDetail(null);
    try {
      setDetail(await api.getVisitor(id));
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'مش قادر أحمّل الملف.');
    }
  };

  return (
    <>
      {error && <div className="notice notice-danger" style={{ marginBottom: 14 }}>{error}</div>}

      {totals && (
        <div className="stat-grid" style={{ marginBottom: 18 }}>
          <div className="stat">
            <div className="stat-label">زوار</div>
            <div className="stat-value">{formatNumber(totals.visitors)}</div>
            <div className="stat-label">أجهزة مختلفة</div>
          </div>
          <div className="stat">
            <div className="stat-label">محادثات</div>
            <div className="stat-value">{formatNumber(totals.conversations)}</div>
            <div className="stat-label">كل المحادثات</div>
          </div>
          <div className="stat">
            <div className="stat-label">طلبات كاملة</div>
            <div className="stat-value">{formatNumber(totals.leads)}</div>
            <div className="stat-label">بيانات + موافقة</div>
          </div>
          <div className="stat">
            <div className="stat-label">تحويل</div>
            <div className="stat-value">
              {totals.conversations ? `${Math.round((totals.leads / totals.conversations) * 100)}%` : '—'}
            </div>
            <div className="stat-label">طلب لكل محادثة</div>
          </div>
        </div>
      )}

      <section className="card section">
        <h2>الزوار</h2>
        <p className="section-sub">
          الزائر بيتعرف بمعرّف عشوائي في كوكي على جهازه. الـIP مخزّن مشفّر، ومفيش عنوان خام.
        </p>

        {rows && rows.length === 0 && <div className="notice">مفيش زوار مسجلين لسه.</div>}

        <div className="log-list">
          {(rows ?? []).map((row) => (
            <div key={row.id}>
              <button type="button" className="log-row" onClick={() => void open(row.id)}>
                <div className="log-preview">
                  <div>
                    {row.city || row.country || 'موقع غير معروف'} · {sourceLabel(row.referrer)}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-faint)' }}>
                    {formatNumber(row.sessions)} زيارة · {formatNumber(row.conversations)} محادثة · آخر نشاط{' '}
                    {relativeTime(row.last_seen)}
                  </div>
                </div>
                {row.leads_count > 0 && (
                  <span className="badge badge-ok">{formatNumber(row.leads_count)} طلب</span>
                )}
                {row.best_score ? <span className="badge">{formatNumber(row.best_score)}/100</span> : null}
              </button>

              {openId === row.id && (
                <div style={{ margin: '10px 0 4px', padding: '12px 4px' }}>
                  {!detail && <div className="notice">بيتحمّل…</div>}
                  {detail && (
                    <>
                      <div className="turn" style={{ marginBottom: 10 }}>
                        <div className="turn-head">
                          <span className="badge">ملف الزائر</span>
                          <span>أول زيارة {formatDate(detail.visitor.first_seen)}</span>
                        </div>
                        <div className="turn-body">
                          {`الدولة: ${detail.visitor.country ?? '—'} · المدينة: ${detail.visitor.city ?? '—'}
المصدر: ${sourceLabel(detail.visitor.referrer)}
الزيارات: ${detail.visitor.sessions} · المحادثات: ${detail.visitor.conversations}
بصمة IP: ${detail.visitor.ip_hash}`}
                        </div>
                      </div>

                      <div className="turn-head" style={{ margin: '12px 0 6px' }}>
                        <span className="badge">المحادثات</span>
                      </div>
                      {detail.conversations.map((conversation) => (
                        <div key={conversation.id} className="turn" style={{ marginBottom: 8 }}>
                          <div className="turn-head">
                            <span>{formatNumber(conversation.message_count)} رسالة</span>
                            <span>{formatDate(conversation.last_seen_at)}</span>
                          </div>
                          <div className="turn-body" style={{ direction: 'ltr', textAlign: 'left', fontSize: '0.78rem' }}>
                            {conversation.id}
                          </div>
                        </div>
                      ))}

                      {detail.leads.length > 0 && (
                        <>
                          <div className="turn-head" style={{ margin: '12px 0 6px' }}>
                            <span className="badge">الطلبات</span>
                          </div>
                          {detail.leads.map((lead) => (
                            <div key={lead.id} className="turn" style={{ marginBottom: 8 }}>
                              <div className="turn-head">
                                <span>{lead.name ?? 'بدون اسم'}</span>
                                <span>{lead.contact ?? '—'}</span>
                                <span className="badge">{formatNumber(lead.score)}/100</span>
                              </div>
                              <div className="turn-body">{lead.summary ?? '—'}</div>
                            </div>
                          ))}
                        </>
                      )}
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
