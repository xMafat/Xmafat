'use client';

import { useState } from 'react';
import Link from 'next/link';
import { LegalModalBase } from '@/components/ui/legal-modal-base';

function AccessibilityModalContent() {
  return (
    <div className="prose prose-invert max-w-none space-y-6 text-right">
      <p className="text-silver-gray text-body-mobile leading-relaxed">
        אנו ב-Xmafat – עמותת בוגרי מפא&quot;ת רואים חשיבות רבה בהנגשת שירותינו לכלל הציבור, ובפרט לאנשים עם
        מוגבלויות. אנו פועלים באופן שוטף לשיפור נגישות האתר, מתוך מחויבות לאפשר חוויית גלישה שוויונית,
        מכבדת ונוחה לכל משתמש.
      </p>

      <section>
        <h3 className="text-xl font-display font-bold text-white mb-3">עמידה בתקנים (Conformance with Standards)</h3>
        <p className="text-silver-gray text-body-mobile leading-relaxed">
          אנו פועלים ליישום עקרונות הנגישות בהתאם לתקן הישראלי ת&quot;י 5568 – קווים מנחים לנגישות תכנים באינטרנט, ובהתאמה
          להנחיות הבינלאומיות של ארגון ה-W3C (WCAG 2.1), כשהמטרה היא רמת AA לפי אותן הנחיות.
        </p>
        <p className="text-silver-gray text-body-mobile leading-relaxed mt-3">
          פיתוח האתר והתאמות הנגישות הם תהליך מתמשך. הצהרה זו אינה מהווה אישור רשמי או תעודת תאימות מלאה מול כל סעיפי
          התקן, ולא בוצעה הערכה עצמאית חיצונית מקיפה. אנו ממשיכים לזהות ולתקן פערים בהתאם לאפשרויות.
        </p>
      </section>

      <section>
        <h3 className="text-xl font-display font-bold text-white mb-3">
          התאמות הנגישות שבוצעו באתר (Accessibility Adjustments)
        </h3>
        <p className="text-silver-gray text-body-mobile leading-relaxed mb-3">
          במסגרת עבודתנו, בין היתר אנו משתדלים ליישם את הפתרונות הבאים (המימוש אינו בהכרח מלא בכל דף או בכל רכיב):
        </p>
        <ul className="list-disc list-inside text-silver-gray text-body-mobile space-y-3 mr-4 leading-relaxed">
          <li>
            <strong className="text-white font-semibold">ניווט באמצעות מקלדת</strong> – רוב האתר מבוסס על קישורים,
            כפתורים ושדות טופס סטנדרטיים שניתן לנווט ביניהם באמצעות מקלדת (Tab, Enter וכו&apos;).
          </li>
          <li>
            <strong className="text-white font-semibold">תמיכה בקוראי מסך</strong> – מאמצים לשמור על מבנה סמנטי
            (HTML5), לרבות אזורים, כותרות וחלונות דיאלוג עם תיוגים מתאימים במקומות רבים.
          </li>
          <li>
            <strong className="text-white font-semibold">טקסט חלופי לתמונות (Alt Text)</strong> – תיאורים טקסטואליים
            לתמונות ולתכנים גרפיים מהותיים, ככל שניתן.
          </li>
          <li>
            <strong className="text-white font-semibold">ניגודיות צבעים</strong> – העיצוב שואף לניגודיות קריאה בין
            טקסט לרקע; לא נערכה בדיקה פורמלית של כל שילובי הצבעים בכל המצבים.
          </li>
          <li>
            <strong className="text-white font-semibold">התאמה למובייל ולדפדפנים מודרניים</strong> – האתר מיועד
            לשימוש במגוון מכשירים ודפדפנים נפוצים (Chrome, Edge, Firefox).
          </li>
          <li>
            <strong className="text-white font-semibold">יכולת הגדלת תצוגה</strong> – ניתן להגדיל או להקטין את
            התצוגה באמצעות הגדרות הדפדפן (למשל Ctrl + / Ctrl -).
          </li>
          <li>
            <strong className="text-white font-semibold">פוקוס ויזואלי</strong> – כפתורים ושדות טופס כוללים לרוב סימון
            פוקוס בולט; בקישורי ניווט עשוי להופיע פוקוס בהתאם לברירת המחדל של הדפדפן.
          </li>
          <li>
            <strong className="text-white font-semibold">טפסים</strong> – בדפים הציבוריים (למשל צור קשר והצטרפות)
            קיימות תוויות לשדות והודעות שגיאה גלויות; אנו פועלים לשפר בהדרגה שיוך תוכנתי מלא לשגיאות (לפי עקרונות
            הנגישות) בכל המקומות הרלוונטיים.
          </li>
        </ul>
      </section>

      <section>
        <h3 className="text-xl font-display font-bold text-white mb-3">סייגים לנגישות (Accessibility Limitations)</h3>
        <p className="text-silver-gray text-body-mobile leading-relaxed">
          למרות מאמצינו, ייתכן שיימצאו אזורים, תכנים או ממשקים (לרבות באזורי ניהול פנימיים) שטרם הונגשו במלואם או שאינם
          עומדים בכל הקריטריונים. אנו ממשיכים לזהות פערים ולפעול לשיפור מתמיד.
        </p>
      </section>

      <section>
        <h3 className="text-xl font-display font-bold text-white mb-3">פניות בנושא נגישות (Accessibility Feedback)</h3>
        <p className="text-silver-gray text-body-mobile leading-relaxed">
          אם נתקלתם בבעיה כלשהי בנושא נגישות, או אם יש לכם הערה או הצעה לשיפור, נשמח שתיצרו איתנו קשר. אנו מתחייבים
          לטפל בפניות בהקדם האפשרי. ניתן לפנות גם דרך{' '}
          <Link href="/contact" className="text-electric-blue hover:underline">
            עמוד צור קשר
          </Link>
          .
        </p>
      </section>

      <section>
        <h3 className="text-xl font-display font-bold text-white mb-3">פרטי רכז/ת הנגישות</h3>
        <ul className="space-y-2 text-silver-gray text-body-mobile leading-relaxed list-none">
          <li>
            <span className="text-white font-semibold">שם:</span> עדי כהן
          </li>
          <li>
            <span className="text-white font-semibold">דוא&quot;ל:</span>{' '}
            <a href="mailto:info@xmafat.org" className="text-electric-blue hover:underline" dir="ltr">
              info@xmafat.org
            </a>
          </li>
        </ul>
        <p className="text-sm text-silver-gray/80 mt-6">
          עדכון אחרון: {new Date().toLocaleDateString('he-IL')}
        </p>
      </section>
    </div>
  );
}

interface AccessibilityModalProps {
  open: boolean;
  onClose: () => void;
}

export function AccessibilityModal({ open, onClose }: AccessibilityModalProps) {
  return (
    <LegalModalBase open={open} onClose={onClose} title="הצהרת נגישות" maxWidthClassName="max-w-3xl">
      <AccessibilityModalContent />
    </LegalModalBase>
  );
}

interface AccessibilityModalTriggerProps {
  className?: string;
}

export function AccessibilityModalTrigger({ className }: AccessibilityModalTriggerProps) {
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
        הצהרת נגישות
      </button>
      <AccessibilityModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}
