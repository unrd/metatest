import type {Metadata} from 'next';
import LegalDocumentView from '@/components/LegalDocumentView';
import {LEGAL_DOCUMENTS} from '@/data/legal';

const doc = LEGAL_DOCUMENTS.cookies;

export const metadata: Metadata = {
  title: `${doc.title} — МетаДент`,
  description: doc.metaDescription,
};

export default function CookiesPage() {
  return <LegalDocumentView docId="cookies" />;
}
