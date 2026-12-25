/**
 * D1 وهمي للاختبارات — نفس الواجهة اللي الكود بيستخدمها
 * (prepare().bind().first()/all()/run()) لكن الحالة في الذاكرة.
 *
 * ليه مش SQLite حقيقي: الدوال بتستخدم ٣ استعلامات بس في كل مسار، وده أسرع
 * وأخف، وأهم حاجة: مفيش اعتماد على شبكة أو على wrangler وقت الاختبار.
 *
 * قاعدة صريحة: أي استعلام مش معروف بيرمي خطأ — عشان لو الكود اتغيّر،
 * الاختبار يقع فورًا بدل ما يعدّي على بيانات مش حقيقية.
 */

export const DEFAULT_SETTINGS = {
  id: 1,
  agent_name: 'مساعد EYB Tech',
  welcome_message: 'أهلاً بيك في EYB Tech.',
  system_prompt: 'إنت مساعد دعم EYB Tech. رد بالمصري في سطور قليلة.',
  provider: 'mock',
  base_url: '',
  model: 'demo',
  api_key_env: 'AI_API_KEY',
  temperature: 0.3,
  max_output_tokens: 600,
  history_turns: 6,
  daily_message_limit: 30,
  global_daily_limit: 500,
  guardrails_enabled: 1,
  knowledge_enabled: 0,
  guardrail_rules: null,
  updated_at: '2026-12-25 00:00:00',
  updated_by: null,
};

const now = () => new Date().toISOString().slice(0, 19).replace('T', ' ');

export function createFakeD1(options = {}) {
  const state = {
    settings: { ...DEFAULT_SETTINGS, ...(options.settings || {}) },
    rateLimits: new Map(),
    conversations: [],
    messages: [],
    audit: [],
    knowledgePages: options.knowledgePages || [],
    visitors: [],
    leads: [],
    nextMessageId: 1,
  };

  const exec = (rawSql, args) => {
    const sql = String(rawSql).replace(/\s+/g, ' ').trim();

    /* ------------------------------- settings ------------------------------- */
    if (sql.startsWith('SELECT * FROM settings WHERE id = 1')) {
      return { first: () => state.settings };
    }
    if (sql.startsWith('UPDATE settings SET')) {
      return { run: () => ({ success: true, meta: { changes: 1 } }) };
    }

    /* ----------------------------- rate_limits ----------------------------- */
    if (sql.startsWith('INSERT INTO rate_limits')) {
      const key = `${args[0]}|${args[1]}`;
      const count = (state.rateLimits.get(key) || 0) + 1;
      state.rateLimits.set(key, count);
      return { first: () => ({ count }) };
    }
    if (sql.startsWith('SELECT count FROM rate_limits WHERE ip_hash = ? AND day = ?')) {
      const count = state.rateLimits.get(`${args[0]}|${args[1]}`);
      return { first: () => (count === undefined ? null : { count }) };
    }

    // نسخة اختبار A/B للزائر (شوف functions/lib/visitors.js)
    if (sql.startsWith('SELECT variant FROM visitors WHERE id = ?')) {
      const row = state.visitors?.find((v) => v.id === args[0]);
      return { first: () => (row ? { variant: row.variant ?? 'a' } : null) };
    }
    if (sql.startsWith('DELETE FROM conversations WHERE created_at <')) {
      const before = state.conversations.length;
      state.conversations = [];
      return { run: () => ({ success: true, meta: { changes: before } }) };
    }

    /* ----------------------------- conversations ---------------------------- */
    if (sql.startsWith('INSERT INTO conversations')) {
      state.conversations.push({
        id: args[0],
        ip_hash: args[1],
        country: args[2] ?? null,
        created_at: now(),
        last_seen_at: now(),
        message_count: 0,
      });
      return { run: () => ({ success: true, meta: { changes: 1 } }) };
    }
    if (sql.startsWith('SELECT id, message_count FROM conversations WHERE id = ? AND ip_hash = ?')) {
      const row = state.conversations.find((c) => c.id === args[0] && c.ip_hash === args[1]);
      return { first: () => (row ? { id: row.id, message_count: row.message_count } : null) };
    }
    // اللينك المحفوظ: قراءة التوكن وتحديثه (شوف functions/lib/resume.js)
    if (sql.startsWith('SELECT return_token FROM conversations WHERE id = ?')) {
      const row = state.conversations.find((c) => c.id === args[0]);
      return { first: () => (row ? { return_token: row.return_token ?? null } : null) };
    }
    if (sql.startsWith('UPDATE conversations SET return_token = ?')) {
      const row = state.conversations.find((c) => c.id === args[1]);
      if (row) row.return_token = args[0];
      return { run: () => ({ success: true, meta: { changes: row ? 1 : 0 } }) };
    }
    if (sql.startsWith('UPDATE conversations SET last_seen_at')) {
      const row = state.conversations.find((c) => c.id === args[1]);
      if (row) {
        row.message_count += Number(args[0]) || 0;
        row.last_seen_at = now();
      }
      return { run: () => ({ success: true, meta: { changes: row ? 1 : 0 } }) };
    }
    if (sql.startsWith('SELECT id, created_at, last_seen_at, message_count, country FROM conversations WHERE id = ?')) {
      const row = state.conversations.find((c) => c.id === args[0]);
      return { first: () => (row ? { ...row } : null) };
    }
    if (sql.startsWith('SELECT c.id, c.created_at') && sql.includes('FROM conversations c')) {
      const limit = Number(args[0]) || 30;
      const offset = Number(args[1]) || 0;
      const rows = [...state.conversations]
        .sort((a, b) => String(b.last_seen_at).localeCompare(String(a.last_seen_at)))
        .slice(offset, offset + limit)
        .map((c) => {
          const own = state.messages.filter((m) => m.conversation_id === c.id);
          const last = own[own.length - 1];
          return {
            id: c.id,
            created_at: c.created_at,
            last_seen_at: c.last_seen_at,
            message_count: c.message_count,
            country: c.country,
            last_message: last ? last.content : null,
            last_at: last ? last.created_at : null,
            blocked_count: own.filter((m) => m.blocked === 1).length,
            tokens: own.reduce((sum, m) => sum + (m.prompt_tokens || 0) + (m.completion_tokens || 0), 0),
          };
        });
      return { all: () => rows };
    }
    if (sql.startsWith('SELECT COUNT(*) AS n FROM conversations')) {
      return { first: () => ({ n: state.conversations.length }) };
    }

    /* -------------------------------- messages ------------------------------ */
    if (sql.startsWith('INSERT INTO messages')) {
      const row = {
        id: state.nextMessageId++,
        conversation_id: args[0],
        role: args[1],
        content: args[2],
        blocked: args[3] ?? 0,
        blocked_reason: args[4] ?? null,
        provider: args[5] ?? null,
        model: args[6] ?? null,
        prompt_tokens: args[7] ?? null,
        completion_tokens: args[8] ?? null,
        latency_ms: args[9] ?? null,
        created_at: now(),
      };
      state.messages.push(row);
      return { run: () => ({ success: true, meta: { changes: 1 } }) };
    }
    if (sql.startsWith('SELECT role, content FROM messages WHERE conversation_id = ? AND blocked = 0')) {
      const rows = state.messages
        .filter((m) => m.conversation_id === args[0] && m.blocked === 0)
        .slice(-Number(args[1] || 0))
        .reverse()
        .map((m) => ({ role: m.role, content: m.content }));
      return { all: () => rows };
    }
    if (sql.startsWith('SELECT id, role, content, blocked, blocked_reason') && sql.includes('WHERE conversation_id = ?')) {
      const rows = state.messages.filter((m) => m.conversation_id === args[0]).map((m) => ({ ...m }));
      return { all: () => rows };
    }
    if (sql.startsWith('DELETE FROM messages')) {
      const count = state.messages.length;
      state.messages = [];
      return { run: () => ({ success: true, meta: { changes: count } }) };
    }
    if (sql.startsWith('DELETE FROM conversations')) {
      const count = state.conversations.length;
      state.conversations = [];
      return { run: () => ({ success: true, meta: { changes: count } }) };
    }

    /* --------------------------------- stats -------------------------------- */
    if (sql.includes('AS messages_today')) {
      return {
        first: () => ({
          messages_today: state.messages.length,
          user_messages_today: state.messages.filter((m) => m.role === 'user').length,
          blocked_today: state.messages.filter((m) => m.blocked === 1).length,
          tokens_today: state.messages.reduce(
            (sum, m) => sum + (m.prompt_tokens || 0) + (m.completion_tokens || 0),
            0
          ),
        }),
      };
    }
    if (sql.includes('AS conversations_total')) {
      return {
        first: () => ({ conversations_total: state.conversations.length, messages_total: state.messages.length }),
      };
    }
    if (sql.includes('AS ip_messages_today')) {
      let ipTotal = 0;
      let global = 0;
      for (const [key, count] of state.rateLimits.entries()) {
        const [ip] = key.split('|');
        if (ip === '__global__') global = count;
        else ipTotal += count;
      }
      return { first: () => ({ ip_messages_today: ipTotal, global_today: global }) };
    }

    /* ------------------------------- remaining ------------------------------ */
    if (sql.startsWith('INSERT INTO admin_audit')) {
      state.audit.push({ action: args[0], actor: args[1], detail: args[2] });
      return { run: () => ({ success: true, meta: { changes: 1 } }) };
    }
    if (sql.startsWith('SELECT url, title, body, bytes, fetched_at FROM knowledge_pages')) {
      return { all: () => state.knowledgePages };
    }

    /* -------------------------------- visitors ------------------------------- */
    if (sql.startsWith('INSERT INTO visitors')) {
      state.visitors.push({
        id: args[0],
        ip_hash: args[1],
        sessions: 1,
        conversations: 0,
        country: args[2] ?? null,
        city: args[3] ?? null,
        referrer: args[4] ?? null,
      });
      return { run: () => ({ success: true, meta: { changes: 1 } }) };
    }
    if (sql.startsWith('UPDATE visitors SET last_seen')) {
      const visitor = state.visitors.find((item) => item.id === args[3]);
      if (visitor) visitor.sessions += 1;
      return { run: () => ({ success: true, meta: { changes: visitor ? 1 : 0 } }) };
    }
    if (sql.startsWith('UPDATE visitors SET conversations')) {
      const visitor = state.visitors.find((item) => item.id === args[0]);
      if (visitor) visitor.conversations += 1;
      return { run: () => ({ success: true, meta: { changes: visitor ? 1 : 0 } }) };
    }

    /* --------------------------------- leads -------------------------------- */
    if (sql.startsWith('INSERT INTO leads')) {
      state.leads.push({ conversation_id: args[0], status: 'draft', service: args[1] ?? null });
      return { run: () => ({ success: true, meta: { changes: 1 } }) };
    }
    if (sql.startsWith('SELECT * FROM leads WHERE conversation_id')) {
      return { first: () => state.leads.find((item) => item.conversation_id === args[0]) ?? null };
    }
    if (sql.startsWith('SELECT content FROM messages WHERE conversation_id = ? AND role')) {
      return {
        all: () =>
          state.messages
            .filter((item) => item.conversation_id === args[0] && item.role === 'user')
            .slice(-args[1])
            .reverse()
            .map((item) => ({ content: item.content })),
      };
    }

    throw new Error(`fake D1: استعلام مش مدعوم: ${sql.slice(0, 120)}`);
  };

  const db = {
    prepare(sql) {
      const run = (args) => exec(sql, args);
      const bound = (args) => ({
        first: async () => run(args).first?.() ?? null,
        all: async () => ({ results: run(args).all?.() ?? [] }),
        run: async () => run(args).run?.() ?? { success: true, meta: { changes: 0 } },
      });
      // D1 بيسمح بالاستعلام من غير bind لو مفيهوش باراميترز
      return { ...bound([]), bind: (...args) => bound(args) };
    },
  };

  return { db, state };
}
