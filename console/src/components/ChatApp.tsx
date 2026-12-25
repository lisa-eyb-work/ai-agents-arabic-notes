'use client';

import { parseBlocks } from '@/lib/markdown';
import type { Block, Inline } from '@/lib/markdown';

/**
 * الشات العام — المكوّن الوحيد في الصفحة الرئيسية.
 *
 * قرارات مهمة هنا:
 *   ١) معرّف المحادثة بيتخزن في sessionStorage مش localStorage: لما الزائر
 *      يقفل التاب، المحادثة تخلص. ده أنضف للديمو ومش بيخلي حد يرجّع محادثة
 *      قديمة بعد أيام.
 *   ٢) لو الرد رجع blocked، بيتعرض كرسالة عادية في المحادثة — مش خطأ أحمر.
 *      السبب: الزائر شاف رد، فالسجل لازم يطابق اللي شافه.
 *   ٣) لما الحد يخلص، الخانة بتتقفل وبتظهر رسالة فيها الإيميل والموبايل.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { api, ApiError, type PublicConfig, type Handoff } from '@/lib/api';
import LeadForm from '@/components/LeadForm';

type Turn = { id: string; role: 'user' | 'assistant'; text: string; blocked?: boolean };

const CONVERSATION_KEY = 'eyb_chat_conversation';


/**
 * رسم رد الوكيل من غير أي HTML خام.
 *
 * المحلّل (src/lib/markdown.js) بيرجّع بلوكات بيانات، وهنا بنحوّلها لعناصر
 * React. يعني أي <script> في الرد بيتعرض نص عادي، مش بيتنفّذ.
 * اللينكات بتفتح في تاب جديد وrel="noopener noreferrer" عشان الصفحة
 * اللي بتفتح ما تقدرش تلعب في تاب الشات.
 */
function renderInlines(nodes: Inline[], keyPrefix: string) {
  return nodes.map((node, i) => {
    const key = `${keyPrefix}-${i}`;
    if (node.type === 'strong') return <strong key={key}>{node.text}</strong>;
    if (node.type === 'code') return <code key={key}>{node.text}</code>;
    if (node.type === 'link') {
      return (
        <a key={key} href={node.href} target="_blank" rel="noopener noreferrer">
          {node.text}
        </a>
      );
    }
    return <span key={key}>{node.text}</span>;
  });
}

function renderMessage(text: string) {
  return parseBlocks(text).map((block, i) => {
    if (block.type === 'h') {
      const Tag = (block.level <= 2 ? 'h3' : 'h4') as 'h3' | 'h4';
      return <Tag key={i} className="md-h">{renderInlines(block.inlines, `h${i}`)}</Tag>;
    }
    if (block.type === 'ul' || block.type === 'ol') {
      const Tag = block.type === 'ul' ? 'ul' : 'ol';
      return (
        <Tag key={i} className="md-list">
          {block.items.map((item, j) => (
            <li key={j}>{renderInlines(item, `l${i}-${j}`)}</li>
          ))}
        </Tag>
      );
    }
    return <p key={i} className="md-p">{renderInlines(block.inlines, `p${i}`)}</p>;
  });
}

export default function ChatApp() {
  const [config, setConfig] = useState<PublicConfig | null>(null);
  const [configError, setConfigError] = useState<string | null>(null);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [draft, setDraft] = useState('');
  const [sending, setSending] = useState(false);
  const [remaining, setRemaining] = useState<number | null>(null);
  const [blockedReason, setBlockedReason] = useState<string | null>(null);
  const [limitReached, setLimitReached] = useState<string | null>(null);
  // مرحلة البيع: الفورم بيفتح لما الزائر يطلب التواصل بنفسه
  const [leadStage, setLeadStage] = useState(false);
  const [leadDraft, setLeadDraft] = useState<any>(null);
  const [leadSaved, setLeadSaved] = useState<{ summary: string; whatsappUrl: string } | null>(null);
  // كارت تواصل فوري: بيظهر لما الزائر يطلب التواصل، أو لما المزوّد يفشل
  const [handoff, setHandoff] = useState<Handoff | null>(null);
  const [copied, setCopied] = useState(false);

  const bodyRef = useRef<HTMLDivElement>(null);

  /* ------------------------- تحميل الإعدادات ------------------------- */
  useEffect(() => {
    let alive = true;
    api
      .getConfig()
      .then((data) => {
        if (!alive) return;
        setConfig(data);
        setRemaining(data.remaining);
        // رسالة الترحيب بتظهر كأول رد من الوكيل — مش فقاعة منفصلة فوق الشات
        setTurns([
          { id: 'welcome', role: 'assistant', text: data.welcomeMessage },
        ]);

        /**
         * لينك محفوظ؟ لو الزائر رجع بـ?c=<token> بنسترجع محادثته.
         * ده مسار الرجوع اللي أحمد اختاره: لينك بس، من غير إيميل ولا تسجيل.
         */
        const token = new URLSearchParams(window.location.search).get('c');
        if (token) {
          api
            .resume(token)
            .then((resumed) => {
              if (!alive) return;
              sessionStorage.setItem(CONVERSATION_KEY, resumed.conversationId);
              setTurns(
                resumed.messages.map((m, index) => ({
                  id: `r-${index}`,
                  role: m.role,
                  text: m.text,
                }))
              );
            })
            .catch(() => null);
        }

        // لو الزائر سبق وحفظ بياناته، زر واتساب بيرجع يظهر بدل الفورم
        const saved = sessionStorage.getItem(CONVERSATION_KEY);
        if (saved) {
          api
            .getLead(saved)
            .then((result) => {
              if (result.lead) setLeadSaved({ summary: result.lead.summary, whatsappUrl: result.lead.whatsappUrl });
            })
            .catch(() => null);
        }
      })
      .catch((error) => {
        if (alive) setConfigError(error instanceof ApiError ? error.message : 'مش قادر أحمّل الصفحة.');
      });
    return () => {
      alive = false;
    };
  }, []);

  /* -------------------------- تمرير لآخر رسالة -------------------------- */
  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: 'smooth' });
  }, [turns, sending]);

  /* ----------------------------- الإرسال ----------------------------- */
  const send = useCallback(async () => {
    const text = draft.trim();
    if (!text || sending || limitReached) return;

    const conversationId = sessionStorage.getItem(CONVERSATION_KEY);
    setTurns((prev) => [...prev, { id: `u-${Date.now()}`, role: 'user', text }]);
    setDraft('');
    setSending(true);
    setBlockedReason(null);

    try {
      const reply = await api.sendMessage(text, conversationId);
      sessionStorage.setItem(CONVERSATION_KEY, reply.conversationId);
      setTurns((prev) => [
        ...prev,
        { id: `a-${Date.now()}`, role: 'assistant', text: reply.reply, blocked: reply.blocked },
      ]);
      setRemaining(reply.remaining);
      if (reply.stage === 'contact_requested') {
        setLeadStage(true);
        setHandoff(reply.handoff ?? null);
      }
      if (reply.blocked) setBlockedReason('رد الوكيل اتحوّل لصيغة آمنة بواسطة الحماية.');
      if (reply.remaining <= 0) {
        setLimitReached('وصلت لحد رسايل النهاردة. تقدر تكمل بكرة، أو تكلمنا على info@eybtech.com أو 01150466277.');
      }
    } catch (error) {
      const err = error instanceof ApiError ? error : null;
      if (err?.code === 'daily_limit' || err?.code === 'global_limit') {
        setRemaining(0);
        setLimitReached(err.message);
      } else if (err?.code === 'conversation_full') {
        sessionStorage.removeItem(CONVERSATION_KEY);
        setLimitReached('المحادثة دي وصلت آخرها. اضغط «محادثة جديدة» عشان نكمل.');
      } else {
        // فشل المزوّد: بنعرض الرسالة + كارت تواصل بملخص من كلام الزائر.
        // لحظة الفشل دي أسخن لحظة في الفانل، ومش منطقي نضيّعها.
        setTurns((prev) => [
          ...prev,
          {
            id: `e-${Date.now()}`,
            role: 'assistant',
            text: err?.message || 'حصل خطأ. جرّب تاني.',
            blocked: true,
          },
        ]);
        if (err?.payload?.handoff) {
          setHandoff(err.payload.handoff);
          setLeadStage(true);
        }
      }
    } finally {
      setSending(false);
    }
  }, [draft, sending, limitReached]);

  const reset = () => {
    sessionStorage.removeItem(CONVERSATION_KEY);
    setLimitReached(null);
    setLeadStage(false);
    setHandoff(null);
    setLeadDraft(null);
    setLeadSaved(null);
    setTurns(config ? [{ id: 'welcome', role: 'assistant', text: config.welcomeMessage }] : []);
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    // Enter يبعت، Shift+Enter سطر جديد — نفس سلوك الشاتات المعروفة
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      void send();
    }
  };

  /* ------------------------------ العرض ------------------------------ */
  if (configError) {
    return (
      <div className="chat-shell">
        <div className="card chat-card" style={{ padding: 24, display: 'grid', placeItems: 'center' }}>
          <div style={{ textAlign: 'center' }}>
            <p style={{ fontWeight: 700, marginBottom: 8 }}>الصفحة مش جاهزة</p>
            <p style={{ color: 'var(--text-soft)', fontSize: '0.9rem' }}>{configError}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="chat-shell">
      <div className="chat-wrap">
        {/* الفانل حوالين الشات: الوعد + الدليل قبل ما الزائر يبدأ.
            الشات آخر خطوة في الفانل، مش الفانل نفسه. */}
        <div className="hero">
          <h1>نظام مكتوب النطاق، مسلَّم على مراحل، ومختبر قبل التسليم</h1>
          <p>
            تطبيقات ويب وأنظمة داخلية، ذكاء اصطناعي، واستشارات تقنية — لأكتر من ٥٠ عميل في مصر والخليج.
            احكيلي مشكلتك وأنا أقولك أول حاجة محتاجها.
          </p>
        </div>

      <div className="card chat-card">
        {/* رأس الشات: اسم الوكيل وحالته */}
        <header className="chat-head">
          <div className="chat-avatar" aria-hidden="true">EYB</div>
          <div>
            <div className="chat-title">{config?.agentName ?? 'مساعد EYB Tech'}</div>
            {/* على الموبايل سطر قصير — السطر الطويل كان بيتكسر بشكل مش حلو */}
            <div className="chat-sub">
              <span className="only-desktop">
                {config?.demoMode
                  ? 'وضع تجريبي — ردود جاهزة'
                  : config?.providerConfigured === false
                    ? 'المزوّد مش مضبوط بعد'
                    : 'مساعد آلي — بيرد في ثواني'}
              </span>
              <span className="only-mobile">{config?.demoMode ? 'وضع تجريبي' : 'مساعد آلي'}</span>
            </div>
          </div>
          <div style={{ marginInlineStart: 'auto', display: 'flex', gap: 8, alignItems: 'center' }}>
            {remaining !== null && (
              <span className="badge" title="الرسايل الفاضلة النهاردة">
                {remaining} رسالة
              </span>
            )}
            <button type="button" className="btn btn-ghost btn-sm" onClick={reset}>
              محادثة جديدة
            </button>
          </div>
        </header>

        {/* تنبيه الديمو — ثابت وواضح فوق الشات */}
        <div className="notice notice-warn chat-demo">
          {config?.demoNotice ?? 'عرض تجريبي — مش قناة دعم رسمية.'}
        </div>

        {/* جسم المحادثة */}
        <div className="chat-body" ref={bodyRef}>
          {turns.map((turn) => (
            <div key={turn.id} className={`msg ${turn.role === 'user' ? 'msg-user' : 'msg-agent'}`}>
              <div className="bubble">{renderMessage(turn.text)}</div>
            </div>
          ))}
          {sending && (
            <div className="msg msg-agent">
              <div className="bubble">
                <span className="typing" aria-label="بيكتب">
                  <i /><i /><i />
                </span>
              </div>
            </div>
          )}
          {leadSaved && (
            <div className="notice notice-ok" style={{ marginBottom: 10 }}>
              <div style={{ marginBottom: 8 }}>اتحفظت بياناتك — كمّل على واتساب والرسالة جاهزة:</div>
              <a className="btn" href={leadSaved.whatsappUrl} target="_blank" rel="noreferrer" style={{ width: '100%' }}>
                كمّل على واتساب
              </a>
            </div>
          )}

          {handoff && !leadSaved && (
            <div className="card handoff-card">
              <div className="lead-head">
                <strong>تحب نكمل على طول؟</strong>
                <span>{handoff.summary}</span>
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <a className="btn" href={handoff.whatsappUrl} target="_blank" rel="noreferrer">
                  واتساب مباشر
                </a>
                <a className="btn btn-ghost" href={`mailto:${handoff.email}`}>
                  {handoff.email}
                </a>
              </div>

              {/* اللينك المحفوظ: مسار الرجوع الوحيد اللي أحمد اختاره — بدون إيميل */}
              {handoff.resumeUrl && (
                <div className="resume-box">
                  <span>احفظ اللينك ده ترجع تكمل كلامك في أي وقت:</span>
                  <input readOnly value={handoff.resumeUrl} onFocus={(e) => e.currentTarget.select()} dir="ltr" />
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => {
                      void navigator.clipboard?.writeText(handoff.resumeUrl as string);
                      setCopied(true);
                      setTimeout(() => setCopied(false), 2000);
                    }}
                  >
                    {copied ? 'اتنسخ ✓' : 'انسخ اللينك'}
                  </button>
                </div>
              )}
            </div>
          )}

          {leadStage && !leadSaved && (
            <LeadForm
              conversationId={sessionStorage.getItem(CONVERSATION_KEY) || ''}
              draft={leadDraft}
              onSaved={(result) => {
                setLeadSaved(result);
                setLeadStage(false);
              }}
            />
          )}

          {blockedReason && <div className="msg-note">{blockedReason}</div>}
        </div>

        {/* خانة الكتابة */}
        <div className="chat-foot">
          {limitReached ? (
            <div className="notice notice-danger" style={{ textAlign: 'center' }}>
              {limitReached}
            </div>
          ) : (
            <div className="composer">
              <textarea
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                onKeyDown={onKeyDown}
                placeholder="اكتب سؤالك…"
                maxLength={2000}
                rows={1}
                aria-label="رسالتك"
              />
              <button type="button" className="btn" onClick={() => void send()} disabled={sending || !draft.trim()}>
                {sending ? '…' : 'ابعت'}
              </button>
            </div>
          )}
          <div className="privacy-line">
            <span>بنحتفظ بالمحادثة ونراجعها آليًا لتحسين دقة الردود، وبنستخدم بيانات تقنية عن الاستخدام.</span>
            <a href="/privacy/">سياسة الخصوصية</a>
          </div>
          <div className="chat-meta">
            <span className="only-desktop" style={{ color: 'var(--text-faint)' }}>
              Enter يبعت · Shift+Enter سطر جديد
            </span>
            <span>
              للتواصل الفعلي: <a href="mailto:info@eybtech.com">info@eybtech.com</a> ·{' '}
              <a href="tel:+201150466277">01150466277</a>
            </span>
            <span>{config ? `الحد اليومي ${config.dailyLimit} رسالة` : ''}</span>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}
