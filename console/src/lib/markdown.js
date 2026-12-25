/**
 * محلّل ماركداون صغير وآمن للشات.
 *
 * ليه مكتوب بإيدينا: الردود بتيجي من موديل، والموديل مش موثوق.
 * لو حطّينا HTML جاهز في الصفحة (dangerouslySetInnerHTML) أي <script>
 * أو onerror في الرد يبقى تنفيذ كود في متصفح الزائر. هنا المخرج بيانات
 * (نصوص + أنواع) بس، وReact هو اللي بيرسمها، فكل حاجة بتتحول نص عادي.
 *
 * اللي بندعمه: عناوين (#..######)، قوايم نقط ومرقّمة، فقرات،
 * **عريض**، `كود`، لينكات [نص](رابط) ولينكات مكشوفة https://...
 * اللي بنرفضه: أي HTML خام، وأي لينك مش http/https (زي javascript:).
 */

const SAFE_HREF = /^https?:\/\//i;

/** يحوّل سطر واحد لعناصر inline: نص / عريض / كود / لينك. */
export function parseInlines(line) {
  const out = [];
  const push = (node) => {
    if (node.type === 'text' && !node.text) return;
    out.push(node);
  };
  // ترتيب الأهمية: كود، بعدها لينك بصيغة ماركداون، بعدها عريض، بعدها لينك مكشوف
  const re = /`([^`]+)`|\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*|(https?:\/\/[^\s<>()]+)/g;
  let last = 0;
  let m;
  while ((m = re.exec(line)) !== null) {
    if (m.index > last) push({ type: 'text', text: line.slice(last, m.index) });
    if (m[1] !== undefined) push({ type: 'code', text: m[1] });
    else if (m[2] !== undefined) {
      // اللينك المرفوض بيتعرض كنصه بس — من غير href خالص
      if (SAFE_HREF.test(m[3])) push({ type: 'link', text: m[2], href: m[3] });
      else push({ type: 'text', text: m[2] });
    } else if (m[4] !== undefined) push({ type: 'strong', text: m[4] });
    else if (m[5] !== undefined) push({ type: 'link', text: m[5], href: m[5] });
    last = re.lastIndex;
  }
  if (last < line.length) push({ type: 'text', text: line.slice(last) });
  return out;
}

/** يحوّل نص الرد لكومة بلوكات جاهزة للرسم. */
export function parseBlocks(text) {
  const lines = String(text || '').replace(/\r/g, '').split('\n');
  const blocks = [];
  let list = null;
  const closeList = () => {
    if (list) blocks.push(list);
    list = null;
  };

  for (const raw of lines) {
    const line = raw.trimEnd();
    if (!line.trim()) { closeList(); continue; }

    const heading = /^(#{1,6})\s+(.*)$/.exec(line);
    if (heading) {
      closeList();
      blocks.push({ type: 'h', level: Math.min(heading[1].length, 4), inlines: parseInlines(heading[2]) });
      continue;
    }

    const bullet = /^\s*[-*•]\s+(.*)$/.exec(line);
    if (bullet) {
      if (!list || list.type !== 'ul') { closeList(); list = { type: 'ul', items: [] }; }
      list.items.push(parseInlines(bullet[1]));
      continue;
    }

    const numbered = /^\s*\d+[.)]\s+(.*)$/.exec(line);
    if (numbered) {
      if (!list || list.type !== 'ol') { closeList(); list = { type: 'ol', items: [] }; }
      list.items.push(parseInlines(numbered[1]));
      continue;
    }

    closeList();
    blocks.push({ type: 'p', inlines: parseInlines(line) });
  }
  closeList();
  return blocks;
}
