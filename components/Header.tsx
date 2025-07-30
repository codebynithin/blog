import Link from 'next/link';
import { useRef } from 'react';
import { useAuth } from '@/context/AuthContext';
import LoginForm from './LoginForm';
import { Toolbar } from 'primereact/toolbar';
import { Button } from 'primereact/button';
import { OverlayPanel } from 'primereact/overlaypanel';

const Header = () => {
  const { isAuthenticated, logout } = useAuth();
  const op = useRef<OverlayPanel>(null);

  const startContent = (
    <div className="flex align-items-center gap-4">
      <Link href="/" className="text-4xl font-light no-underline text-white">
        Blog by Nithin
      </Link>
      {isAuthenticated ? (
        <div className="flex align-items-center gap-4">
          <span className="border-right-1 border-white h-2rem">&nbsp;</span>
          <Link href="/admin" className="no-underline text-white">
            Dashboard
          </Link>
        </div>
      ) : (
        ''
      )}
    </div>
  );

  const endContent = (
    <Button
      label={isAuthenticated ? 'Logout' : 'Login'}
      icon={isAuthenticated ? 'pi pi-sign-out' : 'pi pi-sign-in'}
      onClick={isAuthenticated ? logout : (e) => op.current?.toggle(e)}
      className={isAuthenticated ? 'p-button-danger' : 'p-button-primary'}
    />
  );

  return (
    <div>
      <Toolbar
        start={startContent}
        end={endContent}
        className="bg-blue-800 p-4 border-none border-noround"
      />
      <OverlayPanel ref={op}>
        <LoginForm onLoginSuccess={() => op.current?.hide()} />
      </OverlayPanel>
    </div>
  );
};

export default Header;
