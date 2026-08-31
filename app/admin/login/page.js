"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
export default function AdminLogin() {
  const [email, setEmail] = useState(''); const [password, setPassword] = useState(''); const [error, setError] = useState(''); const router = useRouter();
  const handleLogin = async (e) => { e.preventDefault(); const res = await fetch('/api/admin/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }) }); if (res.ok) { router.push('/admin/projeler'); } else { setError('Hata oluştu'); } };
  return <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 px-6"><form onSubmit={handleLogin} className="max-w-md w-full mx-auto bg-white p-8 rounded-xl shadow"><input type="email" value={email} onChange={e=>setEmail(e.target.value)} required /><input type="password" value={password} onChange={e=>setPassword(e.target.value)} required /><button type="submit">Giriş</button></form></div>;
}