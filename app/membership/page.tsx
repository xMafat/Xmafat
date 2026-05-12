'use client';

import { Card } from '@/components/ui/card';

export default function MembershipPage() {
  return (
    <div className="min-h-screen bg-app-bg text-app-fg py-section" dir="rtl">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-3 animate-fade-in">
          <h1 className="text-h2-mobile md:text-h2 font-display font-bold text-app-fg">הצטרפו אלינו </h1>
          <p className="text-body-mobile md:text-body text-app-muted max-w-2xl mx-auto">
          הצטרפו לקהילת בוגרי מפא״ת! מלאו את הפרטים ונחזור אליכם בהקדם עם אישור ההצטרפות והזמנה לקהילה.
          </p>
        </div>

        <Card className="bg-app-glass border-app-border p-8 space-y-8 animate-slide-up">
          <div className="bg-electric-blue/20 border-r-4 border-electric-blue p-4 rounded-lg">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-electric-blue/30 flex items-center justify-center text-electric-blue flex-shrink-0 mt-0.5">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-app-fg font-semibold mb-2">זכאות להצטרפות:</p>
                <p className="text-app-muted text-body-mobile">
                שירות במפא"ת במשך שנה אחת לפחות, שירות חובה או שירות קבע או שירות לאומי או עובד/ת משרד הביטחון אשר סיימו את השירות/עבודה במפא"ת.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <iframe
              src="https://docs.google.com/forms/d/e/1FAIpQLSdFm9LTYH4L1Ctt3PnOMBkbraD6_JmGpube35BC0U9yy9Xnrg/viewform?embedded=true"
              className="w-full min-h-[1400px] rounded-xl border border-app-border bg-white"
              loading="lazy"
              title="טופס הצטרפות לעמותת XMAFAT"
            />
            <div className="text-sm text-app-muted text-center">
              <a
                href="https://forms.gle/1Xk69NFY1XVp2mHp6"
                target="_blank"
                rel="noopener noreferrer"
                className="text-electric-blue hover:underline font-medium"
              >
                לפתיחת הטופס בלשונית חדשה
              </a>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

