'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface Member {
  id: string;
  fullName: string;
  email: string;
  status: string;
}

export default function SendEmailPage() {
  const router = useRouter();
  const [members, setMembers] = useState<Member[]>([]);
  const [templates, setTemplates] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSending, setIsSending] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );
  const [recipientType, setRecipientType] = useState<'all' | 'filtered' | 'single'>('all');
  const [selectedMember, setSelectedMember] = useState('');
  const [filterStatus, setFilterStatus] = useState<'PENDING' | 'APPROVED' | 'REJECTED'>('APPROVED');
  const [selectedTemplate, setSelectedTemplate] = useState('');

  useEffect(() => {
    // Fetch members and templates
    Promise.all([
      fetch('/api/admin/members').then((r) => r.json()),
      fetch('/api/admin/emails/templates').then((r) => r.json()),
    ])
      .then(([membersData, templatesData]) => {
        if (Array.isArray(membersData)) {
          setMembers(membersData);
        }
        if (Array.isArray(templatesData)) {
          setTemplates(templatesData);
        }
        setIsLoading(false);
      })
      .catch(() => setIsLoading(false));
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm({
    defaultValues: {
      subject: '',
      html: '',
    },
  });

  const html = watch('html');

  const handleTemplateSelect = (templateId: string) => {
    const template = templates.find((t) => t.id === templateId);
    if (template) {
      setValue('subject', template.subject);
      setValue('html', template.html);
      setSelectedTemplate(templateId);
    }
  };

  const onSubmit = async (data: { subject: string; html: string }) => {
    setIsSending(true);
    setMessage(null);

    try {
      const payload: any = {
        to: recipientType,
        subject: data.subject,
        html: data.html,
      };

      if (recipientType === 'single') {
        payload.memberId = selectedMember;
      } else if (recipientType === 'filtered') {
        payload.filters = { status: filterStatus };
      }

      const response = await fetch('/api/admin/emails/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (response.ok) {
        setMessage({
          type: 'success',
          text: result.message || 'אימיילים נשלחו בהצלחה',
        });
        // Reset form
        setValue('subject', '');
        setValue('html', '');
        setSelectedTemplate('');
      } else {
        setMessage({ type: 'error', text: result.error || 'שגיאה בשליחת אימיילים' });
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'שגיאה בשרת' });
    } finally {
      setIsSending(false);
    }
  };

  if (isLoading) {
    return <div className="p-8">טוען...</div>;
  }

  return (
    <div className="space-y-8" dir="rtl">
      <div className="flex justify-between items-center">
        <h1 className="text-h2-mobile md:text-h2 font-display font-bold text-app-fg">שלח אימייל</h1>
        <Link
          href="/admin/emails"
          className="text-blue-600 hover:text-blue-900"
        >
          ← חזרה לדשבורד אימייל
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow-md p-8">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {message && (
            <div
              className={`p-4 rounded ${
                message.type === 'success'
                  ? 'bg-green-50 border-r-4 border-green-600 text-green-800'
                  : 'bg-red-50 border-r-4 border-red-600 text-red-800'
              }`}
            >
              {message.text}
            </div>
          )}

          {/* Recipient Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              נמענים
            </label>
            <div className="space-y-3">
              <div className="flex items-center">
                <input
                  type="radio"
                  id="all"
                  name="recipientType"
                  value="all"
                  checked={recipientType === 'all'}
                  onChange={() => setRecipientType('all')}
                  className="ml-2"
                />
                <label htmlFor="all">כל החברים המאושרים</label>
              </div>
              <div className="flex items-center">
                <input
                  type="radio"
                  id="filtered"
                  name="recipientType"
                  value="filtered"
                  checked={recipientType === 'filtered'}
                  onChange={() => setRecipientType('filtered')}
                  className="ml-2"
                />
                <label htmlFor="filtered">חברים לפי סטטוס:</label>
                {recipientType === 'filtered' && (
                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value as any)}
                    className="mr-4 px-3 py-1 border border-gray-300 rounded-lg"
                  >
                    <option value="APPROVED">מאושרים</option>
                    <option value="PENDING">ממתינים</option>
                    <option value="REJECTED">נדחים</option>
                  </select>
                )}
              </div>
              <div className="flex items-center">
                <input
                  type="radio"
                  id="single"
                  name="recipientType"
                  value="single"
                  checked={recipientType === 'single'}
                  onChange={() => setRecipientType('single')}
                  className="ml-2"
                />
                <label htmlFor="single">חבר ספציפי:</label>
                {recipientType === 'single' && (
                  <select
                    value={selectedMember}
                    onChange={(e) => setSelectedMember(e.target.value)}
                    className="mr-4 px-3 py-1 border border-gray-300 rounded-lg"
                  >
                    <option value="">בחר חבר</option>
                    {members.map((member) => (
                      <option key={member.id} value={member.id}>
                        {member.fullName} ({member.email})
                      </option>
                    ))}
                  </select>
                )}
              </div>
            </div>
          </div>

          {/* Template Selection */}
          {templates.length > 0 && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                תבנית (אופציונלי)
              </label>
              <select
                value={selectedTemplate}
                onChange={(e) => handleTemplateSelect(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              >
                <option value="">בחר תבנית</option>
                {templates.map((template) => (
                  <option key={template.id} value={template.id}>
                    {template.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Subject */}
          <div>
            <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
              נושא <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="subject"
              {...register('subject', { required: 'נושא חובה' })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              dir="rtl"
            />
            {errors.subject && (
              <p className="mt-1 text-sm text-red-600">{errors.subject.message}</p>
            )}
          </div>

          {/* HTML Content */}
          <div>
            <label htmlFor="html" className="block text-sm font-medium text-gray-700 mb-2">
              תוכן (HTML) <span className="text-red-500">*</span>
            </label>
            <textarea
              id="html"
              {...register('html', { required: 'תוכן חובה' })}
              rows={12}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm"
              dir="rtl"
              placeholder='<div dir="rtl"><h1>כותרת</h1><p>שלום {{name}},</p><p>תוכן ההודעה...</p></div>'
            />
            <p className="mt-1 text-xs text-gray-500">
              משתנים זמינים: {'{{name}}'} - שם החבר, {'{{email}}'} - אימייל החבר
            </p>
            {errors.html && (
              <p className="mt-1 text-sm text-red-600">{errors.html.message}</p>
            )}
          </div>

          <div className="flex gap-4">
            <button
              type="submit"
              disabled={isSending}
              className="bg-blue-600 text-app-fg px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {isSending ? 'שולח...' : 'שלח אימייל'}
            </button>
            <button
              type="button"
              onClick={() => router.push('/admin/emails')}
              className="bg-gray-300 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-400"
            >
              ביטול
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
