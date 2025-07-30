import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { Button } from 'primereact/button';
import { Password } from 'primereact/password';
import { InputText } from 'primereact/inputtext';

interface LoginFormProps {
  onLoginSuccess: () => void;
}

const LoginForm = ({ onLoginSuccess }: LoginFormProps) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (login(username, password)) {
      onLoginSuccess();
    } else {
      setError('Invalid password');
    }
  };

  return (
    <div className="p-fluid p-4">
      <form onSubmit={handleSubmit}>
        <div className="flex flex-column gap-3">
          <div className="flex flex-column gap-2">
            <label htmlFor="username">Username</label>
            <InputText
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div className="flex flex-column gap-2">
            <label htmlFor="password">Password</label>
            <Password
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              feedback={false}
              toggleMask
              required
            />
          </div>
          {error && <small className="p-error">{error}</small>}
          <Button label="Login" type="submit" />
        </div>
      </form>
    </div>
  );
};

export default LoginForm;
