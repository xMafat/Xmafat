'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { gallerySchema, type GalleryFormData } from '@/lib/validation';
import { useRouter } from 'next/navigation';
import { ImageUploader } from './image-uploader';

interface GalleryFormProps {
  initialData?: {
    id?: string;
    title?: string;
    description?: string | null;
    coverImage?: string | null;
    isPublic?: boolean;
  };
}

export function GalleryForm({ initialData }: GalleryFormProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<GalleryFormData>({
    resolver: zodResolver(gallerySchema),
    defaultValues: {
      title: initialData?.title || '',
      description: initialData?.description || '',
      coverImage: initialData?.coverImage || '',
      isPublic: initialData?.isPublic !== undefined ? initialData.isPublic : true,
    },
  });

  const coverImage = watch('coverImage');

  const onSubmit = async (data: GalleryFormData) => {
    setIsSubmitting(true);
    setError('');

    try {
      const url = initialData?.id
        ? `/api/admin/galleries/${initialData.id}`
        : '/api/admin/galleries';
      const method = initialData?.id ? 'PATCH' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const result = await response.json();
        throw new Error(result.error || 'שגיאה בשמירת גלריה');
      }

      const result = await response.json();
      router.push(`/admin/gallery/${result.id}`);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'שגיאה בשמירת גלריה');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleImageUpload = (url: string) => {
    setValue('coverImage', url);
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
          rows={4}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          dir="rtl"
        />
        {errors.description && (
          <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="coverImage" className="block text-sm font-medium text-gray-700 mb-2">
          תמונת כריכה
        </label>
        <ImageUploader
          currentImageUrl={coverImage || ''}
          onImageUploaded={handleImageUpload}
        />
        <input
          type="text"
          id="coverImage"
          {...register('coverImage')}
          className="mt-2 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="או הזן כתובת URL של תמונה"
          dir="ltr"
        />
        {errors.coverImage && (
          <p className="mt-1 text-sm text-red-600">{errors.coverImage.message}</p>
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
          גלריה ציבורית
        </label>
      </div>

      <div className="flex gap-4">
        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-blue-600 text-app-fg px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {isSubmitting ? 'שומר...' : initialData?.id ? 'עדכן גלריה' : 'צור גלריה'}
        </button>
        <button
          type="button"
          onClick={() => router.push('/admin/gallery')}
          className="bg-gray-300 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-400"
        >
          ביטול
        </button>
      </div>
    </form>
  );
}
