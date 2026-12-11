import type { Metadata, Viewport } from 'next';

import PWARegister from '@/components/PWARegister';

import '@stream-io/video-react-sdk/dist/css/styles.css';
import 'stream-chat-react/dist/css/v2/index.css';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL || 'https://pulse.tryaxenor.com'
  ),
  title: {
    default: 'PulseChat',
    template: '%s · PulseChat',
  },
  description: 'Team chat powered by Stream and Authy SSO.',
  applicationName: 'PulseChat',
  manifest: '/manifest.webmanifest',
  icons: {
    icon: [
      { url: '/icons/pulsechat-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icons/pulsechat-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [
      {
        url: '/icons/apple-touch-icon.png',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'PulseChat',
  },
  formatDetection: {
    telephone: false,
  },
  other: {
    'mobile-web-app-capable': 'yes',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#09090b',
  colorScheme: 'dark',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="text-white bg-purple antialiased">
        {children}
        <PWARegister />
      </body>
    </html>
  );
}
