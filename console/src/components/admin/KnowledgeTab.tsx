'use client';

/**
 * تاب المعرفة — مصدرين وترتيب واضح:
 *
 *   ١) النسخة الحيّة من الموقع (زرار «حدّث المعرفة»): بتسحب llms.txt
 *      وصفحات الموقع بـ?format=txt وتتحفظ في D1. دي اللي الوكيل بيستخدمها
 *      لو موجودة.
 *   ٢) ملفات knowledge/ في الريبو: النسخة المراجَعة اللي بتتحوّل لسياق
 *      الوكيل وقت البيلد، وبتشتغل لما مفيش نسخة حيّة.
 *
 * اللوحة بتعرض الاتنين، عشان اللي بيتكلم مع العميل يبقى واضح من فين.
 */
import { useEffect, useState } from 'react';
import { api, ApiError, type KnowledgeFile } from '@/lib/api';
import { formatDate, formatNumber } from '@/lib/format';

type LivePage = { url: string; title: string; bytes: number; fetchedAt: string };

export default function KnowledgeTab() {
  const [files, setFiles] = useState<KnowledgeFile[] | null>(null);
  const [enabled, setEnabled] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [live, setLive] = useState<{ pages: LivePage[]; fetchedAt: string | null }>({ pages: [], fetchedAt: null });
  const [syncBusy, setSyncBusy] = useState(false);
  const [syncError, setSyncError] = useState<string | null>(null);
  const [syncResult, setSyncResult] = useState<{ pages: { url: string; title: string; bytes: number }[]; failures: { url: string }[] } | null>(null);

  useEffect(() => {
    void (async () => {
      try {
        const data = await api.getKnowledge();
        setFiles(data.files);
        setEnabled(data.enabled);
      } catch (err) {
        setError(err instanceof ApiError ? err.message : 'مش قادر أحمّل المعرفة.');
      }
      try {
        setLive(await api.getLiveKnowledge());
      } catch {
        // النسخة الحيّة اختيارية — لو مفيش، ملفات الريبو هي المصدر
      }
    })();
  }, []);

  const sync = async () => {
    setSyncBusy(true);
    setSyncError(null);
    setSyncResult(null);
    try {
      const result = await api.syncKnowledge();
      setSyncResult(result);
      setLive(await api.getLiveKnowledge());
    } catch (err) {
      setSyncError(err instanceof ApiError ? err.message : 'السحب فشل.');
    } finally {
      setSyncBusy(false);
    }
  };

  if (error) return <div className="card section">{error}</div>;
  if (!files) return <div className="card section">بيتحمّل…</div>;

  const totalChars = files.reduce((sum, file) => sum + file.chars, 0);

  return (
    <>
      {/* ------------------------ النسخة الحيّة من الموقع ------------------------ */}
      <section className="card section">
        <h2>المعرفة من الموقع (النسخة الحيّة)</h2>
        <p className="section-sub">
          بتسحب <code>eybtech.com/llms.txt</code> وبعدها صفحات الموقع بـ<code>?format=txt</code>.
          قراءة بس: مفيش أي كتابة أو توكن على موقع الشركة.
        </p>

        <div className="notice" style={{ marginBottom: 14 }}>
          {live.pages.length
            ? `النسخة الحيّة شغالة: ${formatNumber(live.pages.length)} صفحة، آخر سحب ${formatDate(live.fetchedAt)} — وهي المصدر اللي الوكيل بيستخدمه دلوقتي.`
            : 'مفيش نسخة حيّة لسه. الوكيل بيشتغل بملفات knowledge/ في الريبو لحد أول سحب.'}
        </div>

        <button type="button" className="btn" onClick={() => void sync()} disabled={syncBusy}>
          {syncBusy ? 'بيسحب…' : 'حدّث المعرفة'}
        </button>

        {syncError && (
          <div className="notice notice-danger" style={{ marginTop: 14 }}>
            {syncError} — الوكيل بيكمل بآخر نسخة محفوظة زي ما هي.
          </div>
        )}

        {syncResult && (
          <div className="notice notice-ok" style={{ marginTop: 14 }}>
            اتسحبت {formatNumber(syncResult.pages.length)} صفحة
            {syncResult.failures.length > 0 && ` · ${formatNumber(syncResult.failures.length)} صفحة فشلت`}.
          </div>
        )}

        {live.pages.length > 0 && (
          <table className="table" style={{ marginTop: 14 }}>
            <thead>
              <tr>
                <th>الصفحة</th>
                <th>الحجم</th>
                <th>آخر سحب</th>
              </tr>
            </thead>
            <tbody>
              {live.pages.map((page) => (
                <tr key={page.url}>
                  <td>
                    <a href={page.url} target="_blank" rel="noreferrer">
                      {page.title || page.url}
                    </a>
                  </td>
                  <td>{formatNumber(page.bytes)} بايت</td>
                  <td>{formatDate(page.fetchedAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      {/* --------------------------- ملفات الريبو --------------------------- */}
      <section className="card section">
        <h2>ملفات المعرفة في الريبو (النسخة المراجَعة)</h2>
        <p className="section-sub">
          {formatNumber(files.length)} ملف · {formatNumber(totalChars)} حرف · المصدر: مجلد{' '}
          <code>knowledge/</code>. بتشتغل لما مفيش نسخة حيّة، وبتتحدّث بالأمر{' '}
          <code>npm run sync:knowledge</code>.
        </p>

        {!enabled && (
          <div className="notice notice-warn" style={{ marginBottom: 14 }}>
            المعرفة مقفولة من الإعدادات — الوكيل بيشتغل بالتعليمات بس من غير معلومات الشركة.
          </div>
        )}

        {files.map((file) => (
          <details className="knowledge-file" key={file.slug}>
            <summary>
              <span>{file.title}</span>
              <span className="badge">{formatNumber(file.chars)} حرف</span>
            </summary>
            <div className="knowledge-body">{file.body}</div>
            {file.source && (
              <div className="knowledge-body" style={{ borderTop: 'none', paddingTop: 0 }}>
                <a href={file.source} target="_blank" rel="noreferrer">
                  {file.source} ↗
                </a>
              </div>
            )}
          </details>
        ))}
      </section>
    </>
  );
}
