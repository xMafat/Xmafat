export default function AdminSettingsPage() {
  return (
    <div className="space-y-8">
      <h1 className="text-h2-mobile md:text-h2 font-display font-bold text-app-fg">הגדרות</h1>

      <div className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-2xl font-bold mb-6">הגדרות עמותה</h2>
        <p className="text-gray-600">הגדרות כלליות של העמותה יופיעו כאן</p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-2xl font-bold mb-6">ניהול משתמשי אדמין</h2>
        <p className="text-gray-600">ניהול משתמשי אדמין יופיע כאן</p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-2xl font-bold mb-6">תבניות אימייל</h2>
        <p className="text-gray-600">ניהול תבניות אימייל יופיע כאן</p>
      </div>
    </div>
  );
}

