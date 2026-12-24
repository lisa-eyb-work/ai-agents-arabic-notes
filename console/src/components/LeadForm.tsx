'use client';

/**
 * فورم الطلب — بيظهر لما الزائر نفسه يطلب التواصل.
 *
 * ليه فورم مش أسئلة في الشات: بيانات التواصل (موبايل/إيميل) محتاجة تحقق
 * (شكل صحيح) وموافقة صريحة قبل الحفظ. الفورم بتعمل الاتنين، والموافقة
 * بتتحفظ مع الطلب.
 *
 * الحقول المؤهلة (الخدمة، التوقيت، الفئة) بتتفتح مليانة من اللي الموديل
 * فهمه في الحوار، والزائر يقدر يعدّلها.
 */
import { useState } from 'react';
import { api, ApiError } from '@/lib/api';

type Props = {
  conversationId: string;
  draft?: {
    service?: string | null;
    problem?: string | null;
    timeline?: string | null;
    budgetBand?: string | null;
    company?: string | null;
  } | null;
  onSaved: (result: { summary: string; whatsappUrl: string }) => void;
};

const SERVICES = [
  ['web', 'تطبيقات ويب وأنظمة داخلية'],
  ['ai', 'ذكاء اصطناعي داخل المنتج'],
  ['consulting', 'استشارات تقنية'],
  ['unsure', 'مش متأكد — محتاج رأيكم'],
];

const TIMELINES = [
  ['now', 'عايز أبدأ فورًا'],
  ['quarter', 'خلال التلات شهور الجاية'],
  ['later', 'بعد كده'],
  ['unsure', 'لسه مش محدد'],
];

const BANDS = [
  ['small', 'ميزانية محدودة'],
  ['medium', 'ميزانية متوسطة'],
  ['large', 'ميزانية أكبر'],
  ['unsure', 'لسه مش واضح'],
];

export default function LeadForm({ conversationId, draft, onSaved }: Props) {
  const [form, setForm] = useState({
    name: '',
    contact: '',
    company: draft?.company ?? '',
    service: draft?.service ?? 'unsure',
    problem: draft?.problem ?? '',
    timeline: draft?.timeline ?? 'unsure',
    budgetBand: draft?.budgetBand ?? 'unsure',
  });
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const set = (key: keyof typeof form) => (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [key]: event.target.value }));

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const result = await api.saveLead({ conversationId, ...form, consent });
      onSaved(result);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'مش قادر أحفظ البيانات. جرّب تاني.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <form className="card lead-form" onSubmit={submit}>
      <div className="lead-head">
        <strong>خلينا نكمل — بياناتك للفريق</strong>
        <span>الفريق هيبعتلك عرض مكتوب. مش هياخد دقيقة.</span>
      </div>

      <div className="grid-2">
        <div className="field">
          <label htmlFor="lead-name">الاسم *</label>
          <input id="lead-name" className="input" value={form.name} onChange={set('name')} maxLength={80} required />
        </div>
        <div className="field">
          <label htmlFor="lead-contact">موبايل أو إيميل *</label>
          <input
            id="lead-contact"
            className="input"
            value={form.contact}
            onChange={set('contact')}
            dir="ltr"
            placeholder="01xxxxxxxxx أو name@company.com"
            required
          />
        </div>
      </div>

      <div className="field">
        <label htmlFor="lead-company">الشركة (اختياري)</label>
        <input id="lead-company" className="input" value={form.company} onChange={set('company')} maxLength={120} />
      </div>

      <div className="grid-2">
        <div className="field">
          <label htmlFor="lead-service">الخدمة</label>
          <select id="lead-service" className="select" value={form.service} onChange={set('service')}>
            {SERVICES.map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="lead-timeline">التوقيت</label>
          <select id="lead-timeline" className="select" value={form.timeline} onChange={set('timeline')}>
            {TIMELINES.map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="field">
        <label htmlFor="lead-band">فئة الميزانية</label>
        <select id="lead-band" className="select" value={form.budgetBand} onChange={set('budgetBand')}>
          {BANDS.map(([value, label]) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
        <span className="hint">فئة عامة بس — الرقم النهائي بييجي في العرض المكتوب بعد فهم النطاق.</span>
      </div>

      <div className="field">
        <label htmlFor="lead-problem">المشكلة في سطر (اختياري)</label>
        <textarea
          id="lead-problem"
          className="textarea"
          value={form.problem}
          onChange={set('problem')}
          maxLength={400}
          style={{ minHeight: 70 }}
        />
      </div>

      <label className="consent-row">
        <input type="checkbox" checked={consent} onChange={(event) => setConsent(event.target.checked)} />
        <span>
          موافق إن بياناتك تتخزن عند EYB Tech <strong>لغرض التواصل معايا بخصوص الطلب ده بس</strong>، وممكن
          أطلب مسحها في أي وقت على <a href="mailto:info@eybtech.com">info@eybtech.com</a>.
        </span>
      </label>

      {error && <div className="notice notice-danger" style={{ marginTop: 10 }}>{error}</div>}

      <button className="btn" type="submit" disabled={busy || !consent} style={{ marginTop: 12, width: '100%' }}>
        {busy ? 'بيحفظ…' : 'حفظ البيانات وكمّل على واتساب'}
      </button>
    </form>
  );
}
