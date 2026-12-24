'use client';

/**
 * تاب السجل — المحادثات اللي حصلت، وكل رسالة فيها.
 *
 * اللي بيتخزن: نص الرسايل، وحالة الحماية، والموديل، والتوكنز، وزمن الرد.
 * اللي مش بيتخزن: الـIP الخام (بيتخزن مشفّر)، وأي بيانات من المتصفح.
 *
 * المسح: محتاج تأكيد بكلمة مكتوبة، ومش بيتمسح حاجة غير لما تكتبها.
 */
import { useCallback, useEffect, useState } from 'react';
import { api, ApiError, type ConversationRow, type MessageRow, type Stats } from '@/lib/api';
import { formatDate, formatNumber, relativeTime } from '@/lib/format';

export default function LogsTab() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [rows, setRows] = useState<ConversationRow[] | null>(null);
  const [total, setTotal] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);
  const [messages, setMessages] = useState<MessageRow[] | null>(null);
  const [confirmText, setConfirmText] = useState('');
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    setError(null);
    try {
      const [statsData, logsData] = await Promise.all([api.getStats(), api.getLogs(50, 0)]);
      setStats(statsData);
      setRows(logsData.conversations);
      setTotal(logsData.total);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'مش قادر أحمّل السجل.');
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const open = async (id: string) => {
    if (openId === id) {
      setOpenId(null);
      setMessages(null);
      return;
    }
    setOpenId(id);
    setMessages(null);
    try {
      const data = await api.getConversation(id);
      setMessages(data.messages);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'مش قادر أحمّل المحادثة.');
    }
  };

  const clear = async () => {
    if (confirmText.trim() !== 'امسح') return;
    setBusy(true);
    try {
      await api.clearLogs();
      setConfirmText('');
      setOpenId(null);
      setMessages(null);
      await load();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'مش قادر أمسح السجل.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      {error && <div className="notice notice-danger" style={{ marginBottom: 14 }}>{error}</div>}

      {stats && (
        <div className="stat-grid" style={{ marginBottom: 18 }}>
          <div className="stat">
            <div className="stat-label">إجمالي المحادثات</div>
            <div className="stat-value">{formatNumber(stats.totals.conversations)}</div>
            <div className="stat-label">كل المحادثات من البداية</div>
          </div>
          <div className="stat">
            <div className="stat-label">رسايل النهاردة</div>
            <div className="stat-value">{formatNumber(stats.today.messages)}</div>
            <div className="stat-label">زائر + وكيل</div>
          </div>
          <div className="stat">
            <div className="stat-label">رسايل الزوار النهاردة</div>
            <div className="stat-value">{formatNumber(stats.today.userMessages)}</div>
            <div className="stat-label">اللي اتحسبت على الحد</div>
          </div>
          <div className="stat">
            <div className="stat-label">اترفض بالحماية النهاردة</div>
            <div className="stat-value">{formatNumber(stats.today.blocked)}</div>
            <div className="stat-label">إنبوت أو أوت بوت</div>
          </div>
        </div>
      )}

      <section className="card section">
        <h2>المحادثات</h2>
        <p className="section-sub">
          آخر {formatNumber(rows?.length ?? 0)} محادثة من إجمالي {formatNumber(total)}. اضغط على محادثة
          تشوف الرسايل كلها.
        </p>

        {rows && rows.length === 0 && (
          <div className="notice">مفيش محادثات لسه. جرّب الشات من الصفحة العامة.</div>
        )}

        <div className="log-list">
          {(rows ?? []).map((row) => (
            <div key={row.id}>
              <button type="button" className="log-row" onClick={() => void open(row.id)}>
                <div className="log-preview">
                  <div className="truncate">{row.last_message || '(بدون رسالة)'}</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-faint)' }}>
                    {formatNumber(row.message_count)} رسالة · {relativeTime(row.last_seen_at)}
                    {row.country ? ` · ${row.country}` : ''}
                  </div>
                </div>
                {row.blocked_count > 0 && (
                  <span className="badge badge-warn">{formatNumber(row.blocked_count)} محجوب</span>
                )}
                <span className="badge">{openId === row.id ? 'إغلاق' : 'فتح'}</span>
              </button>

              {openId === row.id && (
                <div style={{ margin: '10px 0 4px', padding: '12px 4px' }}>
                  <div className="turn-head" style={{ marginBottom: 8 }}>
                    بدأت {formatDate(row.created_at)} · آخر نشاط {formatDate(row.last_seen_at)} ·{' '}
                    {formatNumber(row.tokens)} توكن
                  </div>
                  {!messages && <div className="notice">بيتحمّل…</div>}
                  <div className="transcript">
                    {(messages ?? []).map((message) => (
                      <div
                        key={message.id}
                        className={`turn ${message.role === 'user' ? 'turn-user' : ''}`}
                      >
                        <div className="turn-head">
                          <span className="badge">
                            {message.role === 'user' ? 'الزائر' : 'الوكيل'}
                          </span>
                          <span>{formatDate(message.created_at)}</span>
                          {message.model && <span>{message.model}</span>}
                          {message.latency_ms != null && <span>{message.latency_ms}ms</span>}
                          {message.blocked === 1 && (
                            <span className="badge badge-warn">
                              محجوب: {message.blocked_reason || '—'}
                            </span>
                          )}
                        </div>
                        <div className="turn-body">{message.content}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="card section">
        <h2>مسح السجل</h2>
        <p className="section-sub">
          بيمسح كل المحادثات والرسايل نهائيًا. اكتب <strong>امسح</strong> في الخانة عشان يشتغل.
        </p>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <input
            className="input"
            style={{ maxWidth: 200 }}
            value={confirmText}
            onChange={(event) => setConfirmText(event.target.value)}
            placeholder="امسح"
            aria-label="تأكيد المسح"
          />
          <button
            type="button"
            className="btn btn-danger"
            disabled={confirmText.trim() !== 'امسح' || busy}
            onClick={() => void clear()}
          >
            {busy ? 'بيمسح…' : 'امسح السجل'}
          </button>
        </div>
      </section>
    </>
  );
}
