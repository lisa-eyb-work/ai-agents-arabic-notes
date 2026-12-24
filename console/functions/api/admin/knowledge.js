/**
 * GET /api/admin/knowledge — ملفات المعرفة زي ما الوكيل شايفها.
 *
 * القراءة من الملف المولّد (functions/lib/knowledge.generated.js)، وهو نفس
 * الملف اللي الـprompt بيقرا منه. يعني اللي بيظهر في اللوحة هو اللي الوكيل
 * بياخده بالحرف، مش نسخة تانية ممكن تختلف.
 */
import { json } from '../../lib/http.js';
import { KNOWLEDGE_FILES } from '../../lib/knowledge.generated.js';
import { getSettings } from '../../lib/settings.js';

export async function onRequestGet(context) {
  const settings = await getSettings(context.env.DB);
  return json({
    ok: true,
    enabled: settings.knowledge_enabled === 1,
    files: KNOWLEDGE_FILES.map((file) => ({
      slug: file.slug,
      title: file.title,
      source: file.source,
      updated: file.updated,
      chars: file.body.length,
      body: file.body,
    })),
  });
}
