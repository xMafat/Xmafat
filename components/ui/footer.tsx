import Link from 'next/link';
import { SocialLinks } from '@/components/ui/social-links';
import { FooterCommitteeModal } from '@/components/ui/footer-committee-modal';
import { TermsModalTrigger } from '@/components/ui/terms-modal';
import { PrivacyModalTrigger } from '@/components/ui/privacy-modal';
import { TakanonModalTrigger } from '@/components/ui/takanon-modal';
import { AccessibilityModalTrigger } from '@/components/ui/accessibility-modal';

export function Footer() {
  return (
    <footer
      className="bg-deep-navy text-silver-gray border-t border-white/10 shadow-glass backdrop-blur-glass"
      dir="rtl"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-3">
            <h3 className="text-lg font-display font-bold text-white">עמותת Xmafat</h3>
            <FooterCommitteeModal />
          </div>
          <div className="space-y-3">
            <h3 className="text-lg font-display font-bold text-white">קישורים</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <PrivacyModalTrigger className="text-silver-gray hover:text-white transition-colors duration-200" />
              </li>
              <li>
                <TermsModalTrigger className="text-silver-gray hover:text-white transition-colors duration-200" />
              </li>
              <li>
                <TakanonModalTrigger className="text-silver-gray hover:text-white transition-colors duration-200" />
              </li>
              <li>
                <AccessibilityModalTrigger className="text-silver-gray hover:text-white transition-colors duration-200" />
              </li>
              <li>
                <Link href="/contact" className="text-silver-gray hover:text-white transition-colors duration-200">
                  צור קשר
                </Link>
              </li>
            </ul>
          </div>
          <div className="space-y-3">
            <h3 className="text-lg font-display font-bold text-white">יצירת קשר</h3>
            <p className="text-sm text-silver-gray">
              לשאלות והצעות, אנא צרו קשר דרך עמוד צור קשר
            </p>
          </div>
        </div>
        <div className="pt-6 border-t border-white/10 space-y-4 text-center">
          <SocialLinks className="justify-center" />
          <p className="text-sm text-silver-gray">© {new Date().getFullYear()} Xmafat Foundation. כל הזכויות שמורות.</p>
        </div>
      </div>
    </footer>
  );
}

