import Link from 'next/link';
import { SocialLinks } from '@/components/ui/social-links';
import { TermsModalTrigger } from '@/components/ui/terms-modal';
import { PrivacyModalTrigger } from '@/components/ui/privacy-modal';
import { TakanonModalTrigger } from '@/components/ui/takanon-modal';
import { AccessibilityModalTrigger } from '@/components/ui/accessibility-modal';

export function Footer() {
  return (
    <footer
      className="bg-app-modal text-app-muted border-t border-app-border shadow-glass backdrop-blur-glass"
      dir="rtl"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-3">
            <h3 className="text-lg font-display font-bold text-app-fg">עמותת XMAFAT</h3>
            <p className="text-sm text-app-muted">
              <Link
                href="/about"
                className="text-app-muted hover:text-app-fg underline-offset-2 hover:underline transition-colors duration-200"
              >
                ועד מנהל וצוות העמותה
              </Link>
            </p>
          </div>
          <div className="space-y-3">
            <h3 className="text-lg font-display font-bold text-app-fg">קישורים</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <PrivacyModalTrigger className="text-app-muted hover:text-electric-blue transition-colors duration-200" />
              </li>
              <li>
                <TermsModalTrigger className="text-app-muted hover:text-electric-blue transition-colors duration-200" />
              </li>
              <li>
                <TakanonModalTrigger className="text-app-muted hover:text-electric-blue transition-colors duration-200" />
              </li>
              <li>
                <AccessibilityModalTrigger className="text-app-muted hover:text-electric-blue transition-colors duration-200" />
              </li>
            </ul>
          </div>
          <div className="space-y-3">
            <h3 className="text-lg font-display font-bold text-app-fg">יצירת קשר</h3>
            <p className="text-sm text-app-muted">
              לשאלות והצעות, אנא צרו קשר דרך עמוד{' '}
              <Link href="/contact" className="text-electric-blue hover:underline font-medium">
                צור קשר
              </Link>
            </p>
          </div>
        </div>
        <div className="pt-6 border-t border-app-border space-y-4 text-center">
          <SocialLinks className="justify-center" />
          <p className="text-sm text-app-muted">© {new Date().getFullYear()} XMAFAT Foundation. כל הזכויות שמורות.</p>
        </div>
      </div>
    </footer>
  );
}

