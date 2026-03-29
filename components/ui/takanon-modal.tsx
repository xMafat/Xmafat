'use client';

import { useState } from 'react';
import { LegalModalBase } from '@/components/ui/legal-modal-base';

function TakanonModalContent() {
  return (
    <div className="prose prose-invert max-w-none space-y-6 text-right">
      <section>
        <p className="text-silver-gray text-body-mobile leading-relaxed mb-4">
          תקנון עמותת אקס-מפא"ת – ארגון בוגרי מפא"ת (ע"ר)
        </p>
        <p className="text-silver-gray text-body-mobile leading-relaxed">
          בהתאם לסעיף 10 לחוק העמותות, תש"ם–1980
        </p>
      </section>

      <section>
        <h2 className="text-xl font-display font-bold text-white mb-4">פרק א': שם, חזון, הגדרות ומטרות</h2>
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">1. שם העמותה</h3>
            <p className="text-silver-gray text-body-mobile leading-relaxed">
              שם העמותה: אקס-מפא"ת – ארגון בוגרי מפא"ת (ע"ר)
              <br />
              (להלן: "העמותה")
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">2. חזון העמותה</h3>
            <p className="text-silver-gray text-body-mobile leading-relaxed">
              העמותה שואפת להוות פלטפורמה עבור כלל בוגרי ובוגרות מפא"ת לדורותיהם, לפעול לטובת הבוגרים, ולטפח ערכי ליבה של חדשנות טכנולוגית, יזמות ומנהיגות – תוך שילוב תמיכה אזרחית בביטחון המדינה והעצמת צמיחתו של המשק הישראלי.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">3. מטרות העמותה</h3>
            <p className="text-silver-gray text-body-mobile leading-relaxed mb-2">העמותה פועלת למימוש המטרות הבאות:</p>
            <ul className="list-disc list-inside text-silver-gray text-body-mobile leading-relaxed space-y-2 mr-4">
              <li>יצירת קהילה חברתית-מקצועית לבוגרי מפא"ת לדורותיהם</li>
              <li>סיוע הדדי בהיבטים מקצועיים וחברתיים (משרות, גיוס עובדים, שיתופי פעולה, מיזמים)</li>
              <li>מתן במה לחשיפה להישגים, חדשנות ויזמות של בוגרי מפא"ת</li>
              <li>הקמת קהילות פעילות וסיוע למיזמים עסקיים וחברתיים</li>
              <li>שימור הקשר למפא"ת, למורשתה ולערכיה והנחלתם לדורות הבאים</li>
              <li>טיפוח ערכי חדשנות, יזמות ומנהיגות במדינת ישראל</li>
            </ul>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-display font-bold text-white mb-4">פרק ב': חברות</h2>
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">4. חברות בעמותה</h3>
            <p className="text-silver-gray text-body-mobile leading-relaxed mb-2">
              "חבר" – מי שהתקבל כחבר בעמותה בהתאם להוראות תקנון זה.
            </p>
            <ul className="list-disc list-inside text-silver-gray text-body-mobile leading-relaxed space-y-2 mr-4">
              <li>מייסדי העמותה הינם חברים מיום רישום העמותה.</li>
              <li>בקשה להצטרפות תוגש לוועד בנוסח הבא: "אני (שם מלא, ת"ז, מספר אישי בצה"ל אם קיים, טלפון ומען) מבקש להיות חבר בעמותה. מטרות העמותה ותקנונה ידועים לי. אם אתקבל כחבר – אני מתחייב לפעול על פי התקנון והחלטות האסיפה הכללית."</li>
              <li>הבקשה תוגש באמצעות טופס מקוון, דוא"ל או אמצעי אחר שייקבע על ידי הוועד, ובלבד שתהיה מתועדת.</li>
              <li>זכאות להגשת בקשה מותנית בקיום כל התנאים המצטברים: שירות של שנה לפחות במפא"ת וסיום השירות, תשלום דמי חבר ככל שנדרשו.</li>
              <li>הוועד רשאי לאשר או לדחות את הבקשה, ללא חובה לנמק.</li>
              <li>מבקש שסורב רשאי לערור בפני האסיפה הכללית הקרובה.</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">5. זכויות וחובות החבר</h3>
            <ul className="list-disc list-inside text-silver-gray text-body-mobile leading-relaxed space-y-2 mr-4">
              <li>השתתפות בפעילויות העמותה</li>
              <li>זכות הצבעה – קול אחד לכל חבר</li>
              <li>זכות להגיש מועמדות למוסדות העמותה</li>
              <li>חובת תשלום דמי חבר (אם נקבעו)</li>
              <li>חובת התנהלות מכובדת והוגנת</li>
              <li>החברות אישית ואינה ניתנת להעברה או ירושה</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">6. פקיעת חברות</h3>
            <p className="text-silver-gray text-body-mobile leading-relaxed mb-2">החברות פוקעת באחד מאלה:</p>
            <ul className="list-disc list-inside text-silver-gray text-body-mobile leading-relaxed space-y-2 mr-4">
              <li>פטירה / פירוק תאגיד</li>
              <li>פרישה בהודעה מוקדמת של 30 יום</li>
              <li>הוצאה מהעמותה בהחלטת האסיפה הכללית</li>
            </ul>
            <p className="text-silver-gray text-body-mobile leading-relaxed mt-2">
              הוצאה מהעמותה תיעשה רק לאחר מתן זכות טיעון לחבר.
            </p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-display font-bold text-white mb-4">פרק ג': מוסדות העמותה</h2>
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">7. מוסדות העמותה</h3>
            <ul className="list-disc list-inside text-silver-gray text-body-mobile leading-relaxed space-y-2 mr-4">
              <li>האסיפה הכללית</li>
              <li>ועד העמותה</li>
              <li>ועדת ביקורת / גוף מבקר</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">8. ועדות משנה</h3>
            <p className="text-silver-gray text-body-mobile leading-relaxed">
              הוועד רשאי להקים ועדות משנה קבועות או זמניות, שחבריהן יהיו חברי עמותה.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">9. גוף מבקר</h3>
            <p className="text-silver-gray text-body-mobile leading-relaxed">
              במקום ועדת ביקורת ניתן למנות רואה חשבון או גוף מאושר על ידי רשם העמותות.
            </p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-display font-bold text-white mb-4">פרק ד': האסיפה הכללית</h2>
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">10. אסיפה כללית רגילה</h3>
            <ul className="list-disc list-inside text-silver-gray text-body-mobile leading-relaxed space-y-2 mr-4">
              <li>תתקיים לפחות פעם בשנה</li>
              <li>תיערך פיזית או באמצעים מקוונים</li>
              <li>הזמנה תישלח לפחות 20 ימים מראש</li>
              <li>סדר היום יכלול: דוחות, תקציב, מינויים ונושאים נוספים</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">11. אסיפה כללית שלא מן המניין</h3>
            <p className="text-silver-gray text-body-mobile leading-relaxed">
              תכונס ביוזמת הוועד, ועדת הביקורת או שליש מהחברים.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">12. מניין חוקי</h3>
            <p className="text-silver-gray text-body-mobile leading-relaxed mb-2">
              רבע מחברי העמותה. בהיעדר מניין – האסיפה תידחה ותתקיים ללא דרישת מניין.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">13. ניהול האסיפה</h3>
            <ul className="list-disc list-inside text-silver-gray text-body-mobile leading-relaxed space-y-2 mr-4">
              <li>יו"ר: יו"ר הוועד או מי שייבחר</li>
              <li>יירשם פרוטוקול חתום ומהווה ראיה</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">14. הצבעה</h3>
            <ul className="list-disc list-inside text-silver-gray text-body-mobile leading-relaxed space-y-2 mr-4">
              <li>קול אחד לכל חבר</li>
              <li>אפשרות לייפוי כוח</li>
              <li>הצבעה גלויה או חשאית</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">15. החלטות</h3>
            <ul className="list-disc list-inside text-silver-gray text-body-mobile leading-relaxed space-y-2 mr-4">
              <li>ברוב רגיל</li>
              <li>רוב מיוחד: 75%</li>
              <li>שוויון – קול מכריע ליו"ר</li>
            </ul>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-display font-bold text-white mb-4">פרק ה': ועד העמותה</h2>
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">16. סמכויות הוועד</h3>
            <p className="text-silver-gray text-body-mobile leading-relaxed">
              הוועד מנהל את העמותה, מקדם את מטרותיה, מכין דוחות שנתיים וקובע סדרי עבודה.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">17. הרכב הוועד</h3>
            <ul className="list-disc list-inside text-silver-gray text-body-mobile leading-relaxed space-y-2 mr-4">
              <li>בין 2 ל-7 חברים</li>
              <li>נבחר על ידי האסיפה הכללית</li>
              <li>תנאי כשירות בהתאם לדין</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">18. כהונה והתפטרות</h3>
            <ul className="list-disc list-inside text-silver-gray text-body-mobile leading-relaxed space-y-2 mr-4">
              <li>כהונה: 4 שנים</li>
              <li>עד שתי קדנציות רצופות</li>
              <li>אפשרות מינוי בעלי תפקידים</li>
              <li>כללי הפסקת כהונה והשלמה</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">19. ישיבות הוועד</h3>
            <ul className="list-disc list-inside text-silver-gray text-body-mobile leading-relaxed space-y-2 mr-4">
              <li>לפחות אחת ל-3 חודשים</li>
              <li>מניין חוקי מדורג</li>
              <li>החלטות ברוב קולות</li>
              <li>ניהול פרוטוקולים</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">20. מנכ"ל העמותה</h3>
            <p className="text-silver-gray text-body-mobile leading-relaxed">
              הוועד רשאי למנות מנכ"ל בשכר, לקבוע סמכויות ותנאי העסקה.
            </p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-display font-bold text-white mb-4">פרק ו': ועדת ביקורת</h2>
        <ul className="list-disc list-inside text-silver-gray text-body-mobile leading-relaxed space-y-2 mr-4">
          <li>נבחרת על ידי האסיפה</li>
          <li>מינימום שני חברים</li>
          <li>כהונה: 4 שנים</li>
          <li>סמכויות ביקורת, דוחות וגישה מלאה למסמכים</li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-display font-bold text-white mb-4">פרק ז': כספים</h2>
        <ul className="list-disc list-inside text-silver-gray text-body-mobile leading-relaxed space-y-2 mr-4">
          <li>מקורות: תרומות, דמי חבר, הקצבות ועוד</li>
          <li>ניהול חשבונות ודוחות לפי כללי חשבונאות מקובלים</li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-display font-bold text-white mb-4">פרק ח': ביטוח ושיפוי נושאי משרה</h2>
        <ul className="list-disc list-inside text-silver-gray text-body-mobile leading-relaxed space-y-2 mr-4">
          <li>אפשרות ביטוח ושיפוי בהתאם לדין</li>
          <li>חריגים: כוונה פלילית, רווח אישי, קנסות</li>
          <li>פירוט מלא של הוצאות ושיפוי מותר</li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-display font-bold text-white mb-4">פרק ט': הוראות נוספות</h2>
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">42. סניפים</h3>
            <p className="text-silver-gray text-body-mobile leading-relaxed">
              העמותה רשאית להקים סניפים בארץ ובחו"ל.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">43. זכות חתימה</h3>
            <p className="text-silver-gray text-body-mobile leading-relaxed">
              חתימת שני מורשים תחייב את העמותה, כאשר אחד מהם חבר ועד.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">44. מעמד התקנון</h3>
            <p className="text-silver-gray text-body-mobile leading-relaxed">
              התקנון מחייב את כלל החברים והוועד.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">45. שינוי תקנון</h3>
            <p className="text-silver-gray text-body-mobile leading-relaxed">
              ייעשה בהחלטת האסיפה הכללית.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">46. הודעות</h3>
            <p className="text-silver-gray text-body-mobile leading-relaxed">
              באמצעות דואר, אתר, או דוא"ל – בהתאם להוראות התקנון.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">47. פירוק העמותה</h3>
            <ul className="list-disc list-inside text-silver-gray text-body-mobile leading-relaxed space-y-2 mr-4">
              <li>ברוב מיוחד ובמניין נדרש</li>
              <li>נכסים יועברו למוסד ציבורי דומה</li>
              <li>חל איסור חלוקת רווחים</li>
            </ul>
          </div>
        </div>
      </section>

      <section>
        <p className="text-sm text-silver-gray/80 mt-8">
          עודכן לאחרונה: {new Date().toLocaleDateString('he-IL')}
        </p>
      </section>
    </div>
  );
}

interface TakanonModalProps {
  open: boolean;
  onClose: () => void;
}

export function TakanonModal({ open, onClose }: TakanonModalProps) {
  return (
    <LegalModalBase
      open={open}
      onClose={onClose}
      title="תקנון"
      maxWidthClassName="max-w-4xl"
    >
      <TakanonModalContent />
    </LegalModalBase>
  );
}

interface TakanonModalTriggerProps {
  className?: string;
}

export function TakanonModalTrigger({ className }: TakanonModalTriggerProps) {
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
        תקנון עמותה
      </button>
      <TakanonModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}

