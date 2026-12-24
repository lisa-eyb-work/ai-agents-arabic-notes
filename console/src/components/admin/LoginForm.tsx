'use client';

/**
 * فورم دخول الأدمن.
 *
 * قرار: الخطأ واحد للحالتين (إيميل غلط / باسورد غلط). التفرقة بتقول
 * لأي حد عنده صلاحية على الصفحة إن الإيميل ده صح.
 */
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { api, ApiError } from '@/lib/api';

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setError(null);
    try {
      await api.login(email, password);
      // replace مش push: صفحة الدخول مش لازم تفضل في زر الرجوع
      router.replace('/admin/');
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'حصل خطأ. جرّب تاني.');
      setBusy(false);
    }
  };

  return (
    <form className="card login-card" onSubmit={submit}>
      <h1>لوحة تحكم الوكيل</h1>
      <p>دخول الأدمن — حساب واحد بإيميل وكلمة سر.</p>

      <div className="field">
        <label htmlFor="email">الإيميل</label>
        <input
          id="email"
          className="input"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          autoComplete="username"
          dir="ltr"
          required
        />
      </div>

      <div className="field">
        <label htmlFor="password">كلمة السر</label>
        <input
          id="password"
          className="input"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          autoComplete="current-password"
          dir="ltr"
          required
        />
      </div>

      {error && <div className="notice notice-danger" style={{ marginBottom: 14 }}>{error}</div>}

      <button className="btn" type="submit" disabled={busy} style={{ width: '100%' }}>
        {busy ? 'بيدخل…' : 'دخول'}
      </button>

      <p style={{ marginTop: 16, marginBottom: 0 }}>
        <a href="/">← رجوع للصفحة العامة</a>
      </p>
    </form>
  );
}
