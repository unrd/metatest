import type {Metadata} from 'next';
import LegalDocumentView from '@/components/LegalDocumentView';
import {LEGAL_DOCUMENTS} from '@/data/legal';

const doc = LEGAL_DOCUMENTS['legal-info'];

export const metadata: Metadata = {
  title: `${doc.title} — МетаДент`,
  description: doc.metaDescription,
};

export default function LegalInfoPage() {
  return <LegalDocumentView docId="legal-info" />;
}
