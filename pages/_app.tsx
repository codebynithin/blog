import '@/styles/globals.css';
import type { AppProps } from 'next/app';
import { AuthProvider } from '@/context/AuthContext';
import { PrimeReactProvider } from 'primereact/api';
import 'primereact/resources/primereact.min.css';
import 'primereact/resources/themes/saga-blue/theme.css';
import 'primeicons/primeicons.css';
import 'primeflex/primeflex.css';
import 'primeflex/themes/primeone-light.css';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <PrimeReactProvider>
      <AuthProvider>
        <Component {...pageProps} />
      </AuthProvider>
    </PrimeReactProvider>
  );
}
