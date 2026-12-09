'use client';

import {useState} from 'react';
import type {BookingIntent, VideoReview} from '@/data/clinic';
import ClinicHeader from '@/components/ClinicHeader';
import HeroSection from '@/components/HeroSection';
import ProtocolSection from '@/components/ProtocolSection';
import PricingSection from '@/components/PricingSection';
import IslamicInstallmentSection from '@/components/IslamicInstallmentSection';
import ReviewsSection from '@/components/ReviewsSection';
import CasesSection from '@/components/CasesSection';
import ClinicTrustSection from '@/components/ClinicTrustSection';
import DoctorsSection from '@/components/DoctorsSection';
import ClinicsSection from '@/components/ClinicsSection';
import FaqSection from '@/components/FaqSection';
import FinalCtaFooter from '@/components/FinalCtaFooter';
import QuizModal from '@/components/QuizModal';
import QuickBookingModal from '@/components/QuickBookingModal';
import VideoReviewModal from '@/components/VideoReviewModal';

export default function LandingClientShell() {
  const [quizOpen, setQuizOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingIntent, setBookingIntent] = useState<BookingIntent>('chief-consultation');
  const [bookingContext, setBookingContext] = useState<string | undefined>(undefined);
  const [activeVideoReview, setActiveVideoReview] = useState<VideoReview | null>(null);

  const handleOpenBooking = (
    intent: BookingIntent = 'chief-consultation',
    contextLabel?: string
  ) => {
    setBookingIntent(intent);
    setBookingContext(contextLabel);
    setBookingOpen(true);
  };

  const handleOpenQuiz = () => {
    setQuizOpen(true);
  };

  const handleViewPricing = () => {
    setQuizOpen(false);
    document.body.style.overflow = '';
    window.setTimeout(() => {
      const target = document.getElementById('pricing');
      if (target) {
        target.scrollIntoView({behavior: 'smooth', block: 'start'});
      }
    }, 80);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <ClinicHeader onOpenBooking={handleOpenBooking} />

      <main className="flex-1">
        <HeroSection onStartQuiz={handleOpenQuiz} onOpenBooking={handleOpenBooking} />

        <ProtocolSection onStartQuiz={handleOpenQuiz} onOpenBooking={handleOpenBooking} />

        <PricingSection onOpenBooking={handleOpenBooking} />

        <IslamicInstallmentSection onOpenBooking={handleOpenBooking} />

        <CasesSection />

        <DoctorsSection onOpenBooking={handleOpenBooking} />

        <ReviewsSection onOpenVideoReview={setActiveVideoReview} />

        <ClinicTrustSection />

        <ClinicsSection onOpenBooking={handleOpenBooking} />

        <FaqSection onOpenBooking={handleOpenBooking} />
      </main>

      <FinalCtaFooter onStartQuiz={handleOpenQuiz} onOpenBooking={handleOpenBooking} />

      <QuizModal
        isOpen={quizOpen}
        onClose={() => setQuizOpen(false)}
        onViewPricing={handleViewPricing}
      />

      <QuickBookingModal
        isOpen={bookingOpen}
        initialIntent={bookingIntent}
        contextLabel={bookingContext}
        onClose={() => setBookingOpen(false)}
      />

      <VideoReviewModal
        review={activeVideoReview}
        onClose={() => setActiveVideoReview(null)}
        onBookFromReview={handleOpenBooking}
      />
    </div>
  );
}
