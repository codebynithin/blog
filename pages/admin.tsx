import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useAuth } from '@/context/AuthContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Dashboard from '@/components/Dashboard';
import Meta from '../components/Meta';

const AdminPage = () => {
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/');
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated) {
    return null; // or a loading spinner
  }

  return (
    <div className="flex flex-column min-h-screen">
      <Meta title="Blog by Nithin: Admin" description="Blog by Nithin: Admin" />
      <Header />
      <main className="w-full p-4">
        <Dashboard />
      </main>
      <Footer />
    </div>
  );
};

export default AdminPage;
