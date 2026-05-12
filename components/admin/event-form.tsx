'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { eventSchema, type EventFormData } from '@/lib/validation';
import { useRouter } from 'next/navigation';
import { ImageUploader } from './image-uploader';

interface EventFormProps {
  initialData?: {
    id?: string;
    title?: string;
    description?: string | null;
    startDate?: Date;
    endDate?: Date | null;
    location?: string | null;
    maxRegistrations?: number | null;
    isPublic?: boolean;
    imageUrl?: string | null;
  };
}

export function EventForm({ initialData }: EventFormProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const formatDateTime = (date: Date | null | undefined): string => {
    if (!date) return '';
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    const hours = String(d.getHours()).padStart(2, '0');
    const minutes = String(d.getMinutes()).padStart(2, '0');
    return `${year}-${month}-${day}T${hours}:${minutes}`;
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<EventFormData>({
    resolver: zodResolver(eventSchema),
    defaultValues: {
      title: initialData?.title || '',
      description: initialData?.description || '',
      startDate: initialData?.startDate ? formatDateTime(initialData.startDate) : '',
      endDate: initialData?.endDate ? formatDateTime(initialData.endDate) : '',
      location: initialData?.location || '',
      maxRegistrations: initialData?.maxRegistrations || undefined,
      isPublic: initialData?.isPublic !== undefined ? initialData.isPublic : true,
      imageUrl: initialData?.imageUrl || '',
    },
  });

  const imageUrl = watch('imageUrl');

  const onSubmit = async (data: EventFormData) => {
    setIsSubmitting(true);
    setError('');

    try {
      const url = initialData?.id
        ? `/api/admin/events/${initialData.id}`
        : '/api/admin/events';
      const method = initialData?.id ? 'PATCH' : 'POST';

      // Convert datetime-local to ISO string
      const payload = {
        ...data,
        startDate: new Date(data.startDate).toISOString(),
        endDate: data.endDate ? new Date(data.endDate).toISOString() : null,
      };

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const result = await response.json();
        throw new Error(result.error || 'שגיאה בשמירת אירוע');
      }

      router.push('/admin/events');
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'שגיאה בשמירת אירוע');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleImageUpload = (url: string) => {
    setValue('imageUrl', url);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" dir="rtl">
      {error && (
        <div className="bg-red-50 border-r-4 border-red-600 p-4 rounded">
          <p className="text-red-800">{error}</p>
        </div>
      )}

      <div>
        <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
          כותרת <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          id="title"
          {...register('title')}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          dir="rtl"
        />
        {errors.title && (
          <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
          תיאור
        </label>
        <textarea
          id="description"
          {...register('description')}
          rows={5}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          dir="rtl"
        />
        {errors.description && (
          <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>
        )}
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="startDate" className="block text-sm font-medium text-gray-700 mb-2">
            תאריך ושעה התחלה <span className="text-red-500">*</span>
          </label>
          <input
            type="datetime-local"
            id="startDate"
            {...register('startDate')}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          {errors.startDate && (
            <p className="mt-1 text-sm text-red-600">{errors.startDate.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="endDate" className="block text-sm font-medium text-gray-700 mb-2">
            תאריך ושעה סיום
          </label>
          <input
            type="datetime-local"
            id="endDate"
            {...register('endDate')}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          {errors.endDate && (
            <p className="mt-1 text-sm text-red-600">{errors.endDate.message}</p>
          )}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-2">
            מיקום
          </label>
          <input
            type="text"
            id="location"
            {...register('location')}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            dir="rtl"
          />
          {errors.location && (
            <p className="mt-1 text-sm text-red-600">{errors.location.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="maxRegistrations" className="block text-sm font-medium text-gray-700 mb-2">
            מספר רשומים מקסימלי
          </label>
          <input
            type="number"
            id="maxRegistrations"
            {...register('maxRegistrations', { valueAsNumber: true })}
            min="1"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            dir="ltr"
          />
          {errors.maxRegistrations && (
            <p className="mt-1 text-sm text-red-600">{errors.maxRegistrations.message}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="imageUrl" className="block text-sm font-medium text-gray-700 mb-2">
          תמונת כותרת
        </label>
        <ImageUploader
          currentImageUrl={imageUrl || ''}
          onImageUploaded={handleImageUpload}
        />
        <input
          type="text"
          id="imageUrl"
          {...register('imageUrl')}
          className="mt-2 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="או הזן כתובת URL של תמונה"
          dir="ltr"
        />
        {errors.imageUrl && (
          <p className="mt-1 text-sm text-red-600">{errors.imageUrl.message}</p>
        )}
      </div>

      <div className="flex items-center">
        <input
          type="checkbox"
          id="isPublic"
          {...register('isPublic')}
          className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded ml-2"
        />
        <label htmlFor="isPublic" className="text-sm font-medium text-gray-700">
          אירוע ציבורי
        </label>
      </div>

      <div className="flex gap-4">
        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-blue-600 text-app-fg px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {isSubmitting ? 'שומר...' : initialData?.id ? 'עדכן אירוע' : 'צור אירוע'}
        </button>
        <button
          type="button"
          onClick={() => router.push('/admin/events')}
          className="bg-gray-300 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-400"
        >
          ביטול
        </button>
      </div>
    </form>
  );
}
