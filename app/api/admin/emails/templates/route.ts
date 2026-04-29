import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

// Simple in-memory templates (can be moved to DB later)
const TEMPLATES = {
  welcome: {
    id: 'welcome',
    name: 'ברוך הבא',
    subject: 'ברוך הבא לעמותת XMAFAT',
    html: `
      <div dir="rtl">
        <h1>ברוך הבא לעמותת XMAFAT!</h1>
        <p>שלום {{name}},</p>
        <p>אנו שמחים לקבל אותך כחבר בעמותה.</p>
        <p>בברכה,<br/>צוות XMAFAT</p>
      </div>
    `,
  },
  event_reminder: {
    id: 'event_reminder',
    name: 'תזכורת אירוע',
    subject: 'תזכורת: אירוע קרוב',
    html: `
      <div dir="rtl">
        <h1>תזכורת אירוע</h1>
        <p>שלום {{name}},</p>
        <p>זה תזכורת לאירוע הקרוב.</p>
        <p>בברכה,<br/>צוות XMAFAT</p>
      </div>
    `,
  },
  newsletter: {
    id: 'newsletter',
    name: 'עדכון חדשות',
    subject: 'עדכון חדשות מ-XMAFAT',
    html: `
      <div dir="rtl">
        <h1>עדכון חדשות</h1>
        <p>שלום {{name}},</p>
        <p>עדכון חדשות מהעמותה.</p>
        <p>בברכה,<br/>צוות XMAFAT</p>
      </div>
    `,
  },
};

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'לא מאומת' }, { status: 401 });
    }

    return NextResponse.json(Object.values(TEMPLATES));
  } catch (error) {
    console.error('Error fetching templates:', error);
    return NextResponse.json({ error: 'שגיאה בטעינת תבניות' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  // For now, templates are static. Can be extended to save to DB
  return NextResponse.json({ error: 'יצירת תבניות לא נתמכת כרגע' }, { status: 501 });
}
