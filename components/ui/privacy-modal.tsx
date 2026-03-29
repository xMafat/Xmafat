'use client';

import { useState } from 'react';
import Link from 'next/link';
import { LegalModalBase } from '@/components/ui/legal-modal-base';

function PrivacyModalContent() {
  return (
    <div className="prose prose-invert max-w-none space-y-6 text-right">
      <section>
        <h3 className="text-xl font-display font-bold text-white mb-3">הקדמה</h3>
        <p className="text-silver-gray text-body-mobile leading-relaxed">
          עמותת Xmafat מחויבת להגנה על פרטיות המשתמשים. מדיניות זו מסבירה כיצד אנו אוספים, משתמשים
          ומגנים על המידע האישי שלך.
        </p>
      </section>

      <section>
        <h3 className="text-xl font-display font-bold text-white mb-3">איסוף מידע</h3>
        <p className="text-silver-gray text-body-mobile leading-relaxed">אנו אוספים מידע מינימלי הנדרש לפעילות העמותה:</p>
        <ul className="list-disc list-inside text-silver-gray text-body-mobile space-y-2 mr-4 leading-relaxed">
          <li>שם מלא</li>
          <li>כתובת אימייל</li>
          <li>הצהרת ותק במפא״ת</li>
          <li>הודעה אופציונלית</li>
        </ul>
      </section>

      <section>
        <h3 className="text-xl font-display font-bold text-white mb-3">שימוש במידע</h3>
        <p className="text-silver-gray text-body-mobile leading-relaxed">המידע משמש למטרות הבאות בלבד:</p>
        <ul className="list-disc list-inside text-silver-gray text-body-mobile space-y-2 mr-4 leading-relaxed">
          <li>אימות זכאות לחברות</li>
          <li>תקשורת עם חברי העמותה</li>
          <li>שליחת עדכונים על אירועים ופעילויות</li>
        </ul>
      </section>

      <section>
        <h3 className="text-xl font-display font-bold text-white mb-3">אבטחת מידע</h3>
        <p className="text-silver-gray text-body-mobile leading-relaxed">
          אנו משתמשים בטכנולוגיות הצפנה מתקדמות כדי להגן על המידע שלך. כל הנתונים מוצפנים הן בתעבורה
          והן באחסון.
        </p>
      </section>

      <section>
        <h3 className="text-xl font-display font-bold text-white mb-3">זכויותיך</h3>
        <p className="text-silver-gray text-body-mobile leading-relaxed">יש לך זכות לבקש:</p>
        <ul className="list-disc list-inside text-silver-gray text-body-mobile space-y-2 mr-4 leading-relaxed">
          <li>גישה למידע האישי שלך</li>
          <li>תיקון מידע שגוי</li>
          <li>מחיקת המידע האישי שלך</li>
          <li>התנגדות לעיבוד המידע</li>
        </ul>
      </section>

      <section>
        <h3 className="text-xl font-display font-bold text-white mb-3">יצירת קשר</h3>
        <p className="text-silver-gray text-body-mobile leading-relaxed">
          לשאלות בנוגע למדיניות הפרטיות, אנא צרו קשר דרך{' '}
          <Link href="/contact" className="text-electric-blue hover:underline">
            עמוד צור קשר
          </Link>
          .
        </p>
      </section>

      <section>
        <p className="text-sm text-silver-gray/80 mt-6">עודכן לאחרונה: {new Date().toLocaleDateString('he-IL')}</p>
      </section>
    </div>
  );
}

interface PrivacyModalProps {
  open: boolean;
  onClose: () => void;
}

export function PrivacyModal({ open, onClose }: PrivacyModalProps) {
  return (
    <LegalModalBase open={open} onClose={onClose} title="מדיניות פרטיות">
      <PrivacyModalContent />
    </LegalModalBase>
  );
}

interface PrivacyModalTriggerProps {
  className?: string;
}

export function PrivacyModalTrigger({ className }: PrivacyModalTriggerProps) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={
          className ??
          'bg-transparent border-0 p-0 font-inherit cursor-pointer text-right text-silver-gray hover:text-white transition-colors duration-200 text-sm'
        }
      >
        מדיניות פרטיות
      </button>
      <PrivacyModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}
