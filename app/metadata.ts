// app/metadata.ts
import type { Metadata } from 'next';

const title = 'Dhanam';
const description = 'Your Personal Web3 Wallet.';
const imageAlt = 'Dhanam: your personal Web3 wallet';

export const metadata: Metadata = {
  metadataBase: new URL('https://dhanam.bearerop.in'),
  title,
  description,
  openGraph: {
    type: 'website',
    siteName: 'Dhanam',
    url: '/',
    title,
    description,
    images: [
      {
        url: '/og.jpg',
        width: 1200,
        height: 630,
        type: 'image/jpeg',
        alt: imageAlt,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [{ url: '/og.jpg', alt: imageAlt }],
  },
};
