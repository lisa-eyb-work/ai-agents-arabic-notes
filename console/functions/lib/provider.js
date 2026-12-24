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
    label: 'Google AI Studio (واجهة متوافقة مع OpenAI)',
    baseUrl: 'https://generativelanguage.googleapis.com/v1beta/openai',
    model: 'gemini-2.0-flash',
    keyEnv: 'AI_API_KEY',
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
 * استدعاء الموديل.
 * بيرجّع دايمًا object مش exception:
 *   { ok:true, text, usage, model, latencyMs }
 *   { ok:false, code, status, detail }
 * الكود (code) هو اللي الواجهة بتقراه: no_key / upstream_error / timeout / bad_response.
 */
export async function callModel({ settings, messages, env }) {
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
    const response = await fetch(`${baseUrl}/chat/completions`, {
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
