import Link from 'next/link';

async function getTemplates() {
  const response = await fetch(`${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/api/admin/emails/templates`, {
    cache: 'no-store',
  });
  if (!response.ok) return [];
  return response.json();
}

export default async function EmailTemplatesPage() {
  const templates = await getTemplates();

  return (
    <div className="space-y-8" dir="rtl">
      <div className="flex justify-between items-center">
        <h1 className="text-h2-mobile md:text-h2 font-display font-bold text-app-fg">תבניות אימייל</h1>
        <Link
          href="/admin/emails"
          className="text-blue-600 hover:text-blue-900"
        >
          ← חזרה לדשבורד אימייל
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow-md p-8">
        <p className="text-gray-600 mb-6">
          תבניות אימייל מוכנות לשימוש. בחר תבנית בעת שליחת אימייל.
        </p>

        {templates.length > 0 ? (
          <div className="space-y-4">
            {templates.map((template: any) => (
              <div key={template.id} className="border border-gray-200 rounded-lg p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h2 className="text-xl font-bold">{template.name}</h2>
                    <p className="text-sm text-gray-600 mt-1">נושא: {template.subject}</p>
                  </div>
                  <Link
                    href={`/admin/emails/send?template=${template.id}`}
                    className="bg-blue-600 text-app-fg px-4 py-2 rounded-lg hover:bg-blue-700 text-sm"
                  >
                    השתמש בתבנית
                  </Link>
                </div>
                <div
                  className="bg-gray-50 p-4 rounded text-sm"
                  dangerouslySetInnerHTML={{ __html: template.html }}
                  dir="rtl"
                />
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-600">אין תבניות זמינות</p>
        )}
      </div>
    </div>
  );
}
