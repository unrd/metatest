import type {Metadata} from 'next';
import LegalDocumentView from '@/components/LegalDocumentView';
import {LEGAL_DOCUMENTS} from '@/data/legal';

const doc = LEGAL_DOCUMENTS.privacy;

export const metadata: Metadata = {
  title: `${doc.title} — МетаДент`,
  description: doc.metaDescription,
};

export default function PrivacyPage() {
  return <LegalDocumentView docId="privacy" />;
}
