'use client';

/**
 * تاب الحماية — مفتاح تشغيل/إيقاف + محرر القواعد.
 *
 * القواعد بتتخزن كـJSON في عمود واحد، وبتتعدل من هنا في تلات قوايم منفصلة
 * (كلمات ممنوعة، أنماط محاولات، أقصى طول). ليه مش JSON خام بس: أحمد مش
 * مطلوب منه يكتب JSON صح — واللوحة بتتحقق قبل الحفظ.
 */
import { useEffect, useState } from 'react';
import { api, ApiError, type Settings } from '@/lib/api';

type Rules = {
  maxInputChars: number;
  blockedKeywords: string[];
  injectionPatterns: string[];
  redactOutput: boolean;
};

const EMPTY: Rules = { maxInputChars: 800, blockedKeywords: [], injectionPatterns: [], redactOutput: true };

function parseRules(raw: string): Rules {
  try {
    const parsed = JSON.parse(raw);
    return {
      maxInputChars: Number(parsed.maxInputChars) || 800,
      blockedKeywords: Array.isArray(parsed.blockedKeywords) ? parsed.blockedKeywords : [],
      injectionPatterns: Array.isArray(parsed.injectionPatterns) ? parsed.injectionPatterns : [],
      redactOutput: parsed.redactOutput !== false,
    };
  } catch {
    return EMPTY;
  }
}

/** سطر واحد = كلمة واحدة. بنقسّم على أي سطر جديد أو فاصلة. */
function toList(text: string): string[] {
  return text
    .split(/[\n,]+/)
    .map((item) => item.trim())
    .filter(Boolean);
}

export default function GuardrailsTab() {
  const [settings, setSettings] = useState<Settings | null>(null);
  const [enabled, setEnabled] = useState(true);
  const [rules, setRules] = useState<Rules>(EMPTY);
  const [keywordsText, setKeywordsText] = useState('');
  const [patternsText, setPatternsText] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState<string | null>(null);

  useEffect(() => {
    void (async () => {
      try {
        const data = await api.getSettings();
        const parsed = parseRules(data.settings.guardrailRules);
        setSettings(data.settings);
        setEnabled(data.settings.guardrailsEnabled);
        setRules(parsed);
        setKeywordsText(parsed.blockedKeywords.join('\n'));
        setPatternsText(parsed.injectionPatterns.join('\n'));
      } catch (err) {
        setError(err instanceof ApiError ? err.message : 'مش قادر أحمّل القواعد.');
      }
    })();
  }, []);

  const save = async () => {
    setBusy(true);
    setError(null);
    setSaved(null);
    const nextRules: Rules = {
      ...rules,
      blockedKeywords: toList(keywordsText),
      injectionPatterns: toList(patternsText),
    };
    try {
      const result = await api.saveSettings({
        guardrailsEnabled: enabled,
        guardrailRules: JSON.stringify(nextRules),
      });
      setSettings(result.settings);
      setRules(nextRules);
      setSaved('اتحفظت قواعد الحماية.');
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'مش قادر أحفظ.');
    } finally {
      setBusy(false);
    }
  };

  if (!settings) return <div className="card section">{error ?? 'بيتحمّل…'}</div>;

  return (
    <>
      {error && <div className="notice notice-danger" style={{ marginBottom: 14 }}>{error}</div>}
      {saved && <div className="notice notice-ok" style={{ marginBottom: 14 }}>{saved}</div>}

      <section className="card section">
        <h2>تشغيل الحماية</h2>
        <p className="section-sub">
          الحماية بتشتغل على السيرفر قبل الموديل وبعده. إقفالها بيخلي الوكيل يرد على أي حاجة —
          من غير فلتر كلمات ومن غير حماية من تسريب التعليمات.
        </p>

        <div className="switch-row">
          <div>
            <div className="switch-label">فلتر الإنبوت والأوت بوت</div>
            <div className="switch-hint">
              قبل الموديل: كلمات ممنوعة وأنماط محاولات. بعده: منع تسريب التعليمات أو المفاتيح أو أي رقم سعر.
            </div>
          </div>
          <button
            type="button"
            className="switch"
            role="switch"
            aria-checked={enabled}
            aria-label="تشغيل الحماية"
            onClick={() => setEnabled((value) => !value)}
          />
        </div>

        <div className="switch-row">
          <div>
            <div className="switch-label">استبدال الردود المخالفة</div>
            <div className="switch-hint">
              لو الرد فيه سعر مخترع أو جزء من التعليمات، بيتستبدل برد آمن بدل ما يوصل للزائر.
            </div>
          </div>
          <button
            type="button"
            className="switch"
            role="switch"
            aria-checked={rules.redactOutput}
            aria-label="استبدال الردود المخالفة"
            onClick={() => setRules((prev) => ({ ...prev, redactOutput: !prev.redactOutput }))}
          />
        </div>
      </section>

      <section className="card section">
        <h2>كلمات ممنوعة</h2>
        <p className="section-sub">كلمة في كل سطر. لو ظهرت في رسالة الزائر، الوكيل بيرفض وبيحوّل للفريق.</p>
        <div className="field" style={{ marginBottom: 0 }}>
          <textarea
            className="textarea textarea-mono"
            value={keywordsText}
            onChange={(event) => setKeywordsText(event.target.value)}
            style={{ minHeight: 160 }}
            aria-label="كلمات ممنوعة"
          />
          <span className="hint">{toList(keywordsText).length} كلمة</span>
        </div>
      </section>

      <section className="card section">
        <h2>أنماط محاولات استخراج التعليمات</h2>
        <p className="section-sub">
          جمل بتدل على محاولة تغيير دور الوكيل أو سحب تعليماته. مطابقة نص بسيطة (مش ذكاء اصطناعي)،
          فخليها عامة شوية.
        </p>
        <div className="field" style={{ marginBottom: 0 }}>
          <textarea
            className="textarea textarea-mono"
            value={patternsText}
            onChange={(event) => setPatternsText(event.target.value)}
            style={{ minHeight: 160 }}
            aria-label="أنماط محاولات"
          />
          <span className="hint">{toList(patternsText).length} نمط</span>
        </div>
      </section>

      <section className="card section">
        <h2>أقصى طول للرسالة</h2>
        <p className="section-sub">
          رسالة أطول من كده بتترفض قبل الموديل. الطول الطويل = توكنز أكتر = فلوس أكتر.
        </p>
        <div className="field" style={{ marginBottom: 0 }}>
          <input
            className="input"
            type="number"
            min={50}
            max={4000}
            value={rules.maxInputChars}
            onChange={(event) => setRules((prev) => ({ ...prev, maxInputChars: Number(event.target.value) }))}
            dir="ltr"
            style={{ maxWidth: 200 }}
            aria-label="أقصى طول للرسالة"
          />
        </div>
      </section>

      <div style={{ display: 'flex', gap: 10 }}>
        <button type="button" className="btn" onClick={() => void save()} disabled={busy}>
          {busy ? 'بيحفظ…' : 'حفظ قواعد الحماية'}
        </button>
      </div>
    </>
  );
}
