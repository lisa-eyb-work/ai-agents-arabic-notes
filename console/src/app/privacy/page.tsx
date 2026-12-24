/**
 * صفحة الخصوصية.
 *
 * ليه صفحة مستقلة مش سطر في الشات: السطر لوحده مش كفاية. الصفحة بتوضّح
 * إيه اللي بيتخزن، وليه، وإزاي الزائر يطلب مسحه.
 */
export const metadata = {
  title: 'الخصوصية — EYB Tech',
  robots: { index: false, follow: false },
};

export default function PrivacyPage() {
  return (
    <div className="admin-shell">
      <main className="admin-main" style={{ maxWidth: 720 }}>
        <div className="card section">
          <h1 style={{ fontSize: '1.2rem', marginTop: 0 }}>الخصوصية</h1>

          <p>بنحتفظ بالمحادثة ونراجعها آليًا لتحسين دقة الردود، وبنستخدم بيانات تقنية عن الاستخدام.</p>
          <p>بنستخدم بيانات تقنية عن زيارتك عشان نربط محادثاتك ببعضها ونكمّل معاك.</p>

          <h2 style={{ fontSize: '1rem', marginTop: 24 }}>بنخزن إيه بالظبط</h2>
          <ul style={{ lineHeight: 2, paddingInlineStart: 20 }}>
            <li>نص المحادثة (رسايلك وردود الوكيل) — لتحسين الردود وللمراجعة.</li>
            <li>معرّف زائر عشوائي في كوكي على جهازك، عشان نربط محادثاتك ببعضها.</li>
            <li>بصمة مشفّرة لعنوان الـIP (مش العنوان نفسه)، والدولة/المدينة التقريبية.</li>
            <li>مصدر الزيارة (مثلاً لينكدإن أو جوجل أو مباشر).</li>
            <li>لو طلبت التواصل: اسمك ووسيلة التواصل اللي كتبتها بنفسك، وموافقتك بتتسجل مع الطلب.</li>
          </ul>

          <h2 style={{ fontSize: '1rem', marginTop: 24 }}>بنستخدمها في إيه</h2>
          <ul style={{ lineHeight: 2, paddingInlineStart: 20 }}>
            <li>الرد على سؤالك وتكملة المحادثة.</li>
            <li>تحسين دقة ردود الوكيل ومراجعة الجودة.</li>
            <li>التواصل معاك بخصوص طلبك — وده بس.</li>
          </ul>

          <h2 style={{ fontSize: '1rem', marginTop: 24 }}>إيه اللي مش بنعمله</h2>
          <ul style={{ lineHeight: 2, paddingInlineStart: 20 }}>
            <li>مش بنخزن عنوان الـIP الخام.</li>
            <li>مش بنطلب بيانات حساسة (كارت، باسورد، رقم هوية) ومش بنخزنها.</li>
            <li>مش بنبيع بياناتك ولا بنشاركها مع طرف تالت لأغراض تسويقية.</li>
          </ul>

          <h2 style={{ fontSize: '1rem', marginTop: 24 }}>المسح</h2>
          <p>
            تقدر تطلب مسح بياناتك في أي وقت على <a href="mailto:info@eybtech.com">info@eybtech.com</a> —
            وبنمسح المحادثة والطلب المرتبطين بك.
          </p>

          <p style={{ marginTop: 24 }}>
            <a href="/">← رجوع للمحادثة</a>
          </p>
        </div>
      </main>
    </div>
  );
}
