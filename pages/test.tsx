import { useState } from 'react';
import { useRouter } from 'next/router';
import { supabase } from '@/lib/supabase';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('jjunseo1114@naver.com');
  const [password, setPassword] = useState('Dnflwlq968@@');

  // 로그인 처리
  const handleLogin = async () => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      alert('로그인 실패: ' + error.message);
    } else {
      const session = data.session;
      console.log('Access Token:', session?.access_token); // ✅ 실제 토큰 확인
      alert('로그인 성공!');
      // ✅ 세션이 localStorage에 저장됨
      router.push('/'); // 메인 인덱스로 이동
    }
  };

  return (
    <div style={{ padding: '5rem' }}>
      <h1>로그인 페이지</h1>

      <div style={{ marginBottom: '2rem' }}>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="이메일" />
      </div>

      <div style={{ marginBottom: '2rem' }}>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="비밀번호" />
      </div>

      <button onClick={handleLogin}>로그인</button>
    </div>
  );
}
