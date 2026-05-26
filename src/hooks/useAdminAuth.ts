import { useEffect, useState } from 'react';
import { api } from '@/config/api';

interface User {
  id: string;
  email: string;
  name?: string;
  role: string;
}

export default function useAdminAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = localStorage.getItem('accessToken');
        if (!token) {
          setLoading(false);
          return;
        }

        const res = await api.get('/auth/me', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (res.data.success && res.data.data) {
          setUser(res.data.data);
          setIsAdmin(res.data.data.role === 'admin');
        }
      } catch (e) {
        setError('Failed to verify auth');
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  return { user, isAdmin, loading, error };
}