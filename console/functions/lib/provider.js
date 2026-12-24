/**
 * الاتصال بمزوّد الذكاء الاصطناعي.
 *
 * كل المزوّدين هنا بيتكلموا نفس الـAPI: OpenAI Chat Completions
 * (`POST {base_url}/chat/completions`). عشان كده المزوّد والموديل وbase_url
 * كلهم إعدادات في اللوحة، مش كود.
 *
 * المفتاح بييجي من متغيّر بيئة اسمه موجود في الإعدادات (api_key_env)، ومش
 * بيتخزن في القاعدة ولا بيرجع للمتصفح في أي رد. ده الشرط الأساسي في الطلب:
 * المفتاح ما يوصلش للمتصفح أبدًا.
 */

/** مزوّدين جاهزين — القيم دي مجرد اقتراحات، واللوحة بتسمح بتعديل كل حقل. */
export const PROVIDER_PRESETS = {
  mock: {
    label: 'وضع الديمو — ردود ثابتة، من غير موديل',
    baseUrl: '',
    model: 'demo',
    keyEnv: 'AI_API_KEY',
  },
  groq: {
    label: 'Groq (مجاني في الطبقة المجانية)',
    baseUrl: 'https://api.groq.com/openai/v1',
    model: 'openai/gpt-oss-120b',
    keyEnv: 'AI_API_KEY',
  },
  openai: {
    label: 'OpenAI',
    baseUrl: 'https://api.openai.com/v1',
    model: 'gpt-4o-mini',
    keyEnv: 'AI_API_KEY',
  },
  openrouter: {
    label: 'OpenRouter',
    baseUrl: 'https://openrouter.ai/api/v1',
    model: 'meta-llama/llama-3.3-70b-instruct:free',
    keyEnv: 'AI_API_KEY',
  },
  gemini: {
    // واجهة Gemini المتوافقة مع OpenAI. الكود بيشيل الشرطة الأخيرة من
    // base_url وبيضيف /chat/completions، فالشكلين شغالين.
    // الموديل من قائمة موديلات Gemini الرسمية (مقروءة 25 ديسمبر 2026).
    label: 'Google AI Studio — Gemini (متوافق مع OpenAI)',
    baseUrl: 'https://generativelanguage.googleapis.com/v1beta/openai/',
    model: 'gemini-3.8-flash',
    keyEnv: 'GEMINI_API_KEY',
  },
  custom: {
    label: 'مزوّد تاني (OpenAI-compatible)',
    baseUrl: '',
    model: '',
    keyEnv: 'AI_API_KEY',
  },
};

/** مهلة الاستدعاء. الموديل ممكن يتأخر، بس مش للدرجة دي. */
const TIMEOUT_MS = 25_000;

/**
 * إعادة محاولة واحدة عند 429 أو 5xx.
 * ليه: الطبقة المجانية في Groq بتحدد الطلبات/التوكنز في الدقيقة، وطلبين
 * ورا بعض بيرجعوا 429 بسهولة. انتظار قصير وإعادة محاولة بيحل معظم الحالات
 * من غير ما الزائر يشوف خطأ. مفيش إعادة عند 4xx تاني (مفتاح غلط أو موديل
 * مش موجود — إعادة المحاولة مش هتغير حاجة).
 */
const RETRY_DELAYS_MS = [1_500, 3_000];
const RETRYABLE = new Set([429, 500, 502, 503, 504]);

/**
 * استدعاء الموديل.
 * بيرجّع دايمًا object مش exception:
 *   { ok:true, text, usage, model, latencyMs }
 *   { ok:false, code, status, detail }
 * الكود (code) هو اللي الواجهة بتقراه: no_key / upstream_error / timeout / bad_response.
 */
/** ردود وضع الديمو — ثابتة، ومكتوب فيها إنها ديمو. */
function demoReply(messages) {
  const last = [...messages].reverse().find((m) => m.role === 'user')?.content || '';
  const text = String(last);
  if (/سعر|تكلفة|كام|price|cost/i.test(text)) {
    return 'الأسعار بتتحدد بعد ما نفهم احتياجاتك، وكل التفاصيل منشورة على صفحة الأسعار: https://eybtech.com/ar/pricing — ولو حابب، ابعت وصف المشروع والفريق هيبعتلك عرض مكتوب.';
  }
  if (/خدم|بتعملوا|services/i.test(text)) {
    return 'بنشتغل في تلات حاجات: تطبيقات ويب وأنظمة داخلية، ذكاء اصطناعي داخل المنتج، واستشارات تقنية. كل خدمة بنطاق مكتوب ومدة معتادة معلنة، والمدة بتتثبت في العرض المكتوب.';
  }
  if (/كود|مستودع|repo|code/i.test(text)) {
    return 'أيوه، الكود بيتسلّم على مستودع خاص بحسابك من أول يوم، ومعاه توثيق التشغيل.';
  }
  if (/وقت|مدة|متى|time|duration/i.test(text)) {
    return 'المدة المعتادة المنشورة: تطبيقات ويب من 6 إلى 12 أسبوع، الذكاء الاصطناعي من 3 إلى 6 أسابيع، والاستشارات من 2 إلى 4 أسابيع. دي مدد معتادة، والملزم هو اللي في العرض المكتوب.';
  }
  return 'أهلاً بيك. EYB Tech شركة تقنية في أسوان بتشتغل مع عملاء في مصر والخليج: تطبيقات ويب، ذكاء اصطناعي، واستشارات تقنية. تحب نبدأ بإيه؟';
}

export async function callModel({ settings, messages, env }) {
  // وضع الديمو: ردود ثابتة من غير أي نداء خارجي — عشان الصفحة العامة تشتغل
  // قبل ما مفتاح المزوّد يتضبط. الردود بتتسجل عادي في السجل بعلامة mock.
  if (settings.provider === 'mock') {
    const text = demoReply(messages);
    return {
      ok: true,
      text,
      usage: { promptTokens: null, completionTokens: null },
      model: 'demo',
      latencyMs: 0,
    };
  }

  const keyName = settings.api_key_env || 'AI_API_KEY';
  const apiKey = env[keyName];
  if (!apiKey) {
    return {
      ok: false,
      code: 'no_key',
      status: 500,
      detail: `متغيّر البيئة ${keyName} مش مضبوط — حُط مفتاح المزوّد في إعدادات Cloudflare`,
    };
  }

  const baseUrl = String(settings.base_url || '').replace(/\/+$/, '');
  if (!baseUrl) return { ok: false, code: 'no_base_url', status: 500, detail: 'base_url فاضي' };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  const startedAt = Date.now();

  try {
    let response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: settings.model,
        messages,
        temperature: settings.temperature,
        max_tokens: settings.max_output_tokens,
        stream: false,
      }),
      signal: controller.signal,
    });

    for (const delay of RETRY_DELAYS_MS) {
      if (response.ok || !RETRYABLE.has(response.status)) break;
      await new Promise((resolve) => setTimeout(resolve, delay));
      response = await fetch(`${baseUrl}/chat/completions`, {
        method: 'POST',
        headers: { 'content-type': 'application/json', authorization: `Bearer ${apiKey}` },
        body: JSON.stringify({
          model: settings.model,
          messages,
          temperature: settings.temperature,
          max_tokens: settings.max_output_tokens,
          stream: false,
        }),
        signal: controller.signal,
      });
    }

    const latencyMs = Date.now() - startedAt;

    if (!response.ok) {
      // بنقرا نص الخطأ بس مش بنمرّره للزائر زي ما هو (ممكن يكون فيه تفاصيل
      // داخلية زي اسم الحساب أو حد الاستخدام) — بيروح للسجل بس.
      const detail = (await response.text()).slice(0, 800);
      return { ok: false, code: 'upstream_error', status: response.status, detail, latencyMs };
    }

    const data = await response.json();
    const text = data?.choices?.[0]?.message?.content;
    if (typeof text !== 'string' || !text.trim()) {
      return { ok: false, code: 'bad_response', status: 502, detail: JSON.stringify(data).slice(0, 400) };
    }

    return {
      ok: true,
      text: text.trim(),
      usage: {
        promptTokens: data?.usage?.prompt_tokens ?? null,
        completionTokens: data?.usage?.completion_tokens ?? null,
      },
      model: data?.model || settings.model,
      latencyMs,
    };
  } catch (error) {
    const aborted = error?.name === 'AbortError';
    return {
      ok: false,
      code: aborted ? 'timeout' : 'network',
      status: aborted ? 504 : 502,
      detail: String(error?.message || error).slice(0, 300),
      latencyMs: Date.now() - startedAt,
    };
  } finally {
    clearTimeout(timer);
  }
}
