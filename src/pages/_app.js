import { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Head from 'next/head';
import 'leaflet/dist/leaflet.css';
import '../app/globals.css';

export default function App({ Component, pageProps }) {
  const [queryClient] = useState(() => new QueryClient());
  return (
    <QueryClientProvider client={queryClient}>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>AI Travel Companion</title>
      </Head>
      <Component {...pageProps} />
    </QueryClientProvider>
  );
}


