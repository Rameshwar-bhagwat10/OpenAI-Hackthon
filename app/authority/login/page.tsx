'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Shield, ArrowLeft } from 'lucide-react';
import Card, { CardBody } from '@/components/ui/Card';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { useAuthStore } from '@/store/authStore';

export default function AuthorityLoginPage() {
  const router = useRouter();
  const { isAuthenticated, login } = useAuthStore();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({ email: '', password: '' });

  useEffect(() => {
    if (isAuthenticated) router.replace('/authority/dashboard');
  }, [isAuthenticated, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!formData.email || !formData.password) { setError('Please enter email and password'); return; }

    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1200));

    if (formData.email === 'demo@coastal.gov' && formData.password === 'demo123') {
      login(formData.email);
      router.push('/authority/dashboard');
    } else {
      setError('Invalid credentials. Try demo@coastal.gov / demo123');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-3">
            <Shield className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-xl font-bold text-white">Authority Portal</h1>
        </div>

        <Card>
          <CardBody className="p-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input label="Email" type="email" placeholder="demo@coastal.gov" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} disabled={isLoading} />
              <Input label="Password" type="password" placeholder="••••••••" value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} disabled={isLoading} />
              {error && <p className="text-sm text-danger text-center">{error}</p>}
              <Button type="submit" variant="primary" size="lg" className="w-full" isLoading={isLoading}>Sign In</Button>
            </form>
          </CardBody>
        </Card>

        <div className="text-center mt-6">
          <Link href="/" className="flex items-center justify-center gap-2 text-slate-400 hover:text-white text-sm">
            <ArrowLeft className="w-4 h-4" /> Back to Public Site
          </Link>
        </div>
      </div>
    </div>
  );
}
