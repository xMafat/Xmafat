'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { postSchema, type PostFormData } from '@/lib/validation';
import { useRouter } from 'next/navigation';
import { ImageUploader } from './image-uploader';
import { Button } from '@/components/ui/button';

interface PostFormProps {
  initialData?: {
    id?: string;
    title?: string;
    content?: string;
    excerpt?: string;
    imageUrl?: string | null;
    category?: string | null;
    tags?: string[];
    isPublished?: boolean;
    publishedAt?: Date | null;
  };
}

export function PostForm({ initialData }: PostFormProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<PostFormData>({
    resolver: zodResolver(postSchema),
    defaultValues: {
      title: initialData?.title || '',
      content: initialData?.content || '',
      excerpt: initialData?.excerpt || '',
      imageUrl: initialData?.imageUrl || '',
      category: initialData?.category || '',
      tags: initialData?.tags || [],
      isPublished: initialData?.isPublished || false,
      publishedAt: initialData?.publishedAt
        ? new Date(initialData.publishedAt).toISOString()
        : '',
    },
  });

  const isPublished = watch('isPublished');
  const imageUrl = watch('imageUrl');
  const publishedAt = watch('publishedAt');

  const onSubmit = async (data: PostFormData) => {
    setIsSubmitting(true);
    setError('');

    try {
      // #region agent log
      fetch('/api/debug/log',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'components/admin/post-form.tsx:onSubmit',message:'submit start (valid)',data:{hasId:!!initialData?.id,isPublished:!!data.isPublished,publishedAtLen:(data.publishedAt||'').length,titleLen:(data.title||'').length,contentLen:(data.content||'').length},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'H_valid_submit'})}).catch(()=>{});
      // #endregion agent log
      const url = initialData?.id
        ? `/api/admin/posts/${initialData.id}`
        : '/api/admin/posts';
      const method = initialData?.id ? 'PATCH' : 'POST';

      // Convert datetime-local to ISO string so API + schema agree.
      const payload = {
        ...data,
        publishedAt: data.isPublished
          ? data.publishedAt
            ? new Date(data.publishedAt).toISOString()
            : new Date().toISOString()
          : '',
      };

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      // #region agent log
      fetch('/api/debug/log',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'components/admin/post-form.tsx:onSubmit',message:'submit response',data:{ok:response.ok,status:response.status,hasId:!!initialData?.id},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'H_api_response'})}).catch(()=>{});
      // #endregion agent log

      if (!response.ok) {
        const result = await response.json();
        // #region agent log
        fetch('/api/debug/log',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'components/admin/post-form.tsx:onSubmit',message:'submit failed with server error',data:{status:response.status,hasError:!!result?.error},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'H_api_error'})}).catch(()=>{});
        // #endregion agent log
        throw new Error(result.error || 'שגיאה בשמירת פוסט');
      }

      router.push('/admin/news');
      router.refresh();
    } catch (err) {
      // #region agent log
      fetch('/api/debug/log',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'components/admin/post-form.tsx:onSubmit',message:'submit threw exception',data:{errType:err instanceof Error?'Error':typeof err,errMsg:err instanceof Error?err.message:'non-error'},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'H_exception'})}).catch(()=>{});
      // #endregion agent log
      setError(err instanceof Error ? err.message : 'שגיאה בשמירת פוסט');
    } finally {
      setIsSubmitting(false);
    }
  };

  const onInvalid = (formErrors: any) => {
    // react-hook-form blocks submit and focuses first invalid field
    const keys = formErrors ? Object.keys(formErrors) : [];
    // #region agent log
    fetch('/api/debug/log',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'components/admin/post-form.tsx:onInvalid',message:'submit blocked by validation',data:{errorKeys:keys,isPublished:!!isPublished,publishedAtLen:(publishedAt||'').length},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'H_validation_block'})}).catch(()=>{});
    // #endregion agent log
  };

  const handleImageUpload = (url: string) => {
    setValue('imageUrl', url);
  };

  const handleTagsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const tags = e.target.value.split(',').map((tag) => tag.trim()).filter(Boolean);
    setValue('tags', tags);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit, onInvalid)} className="space-y-6" dir="rtl">
      {error && (
        <div className="bg-red-500/20 border-r-4 border-red-500 p-4 rounded backdrop-blur-glass">
          <p className="text-red-300">{error}</p>
        </div>
      )}

      <div>
        <label htmlFor="title" className="block text-sm font-medium text-silver-gray mb-2">
          כותרת <span className="text-red-400">*</span>
        </label>
        <input
          type="text"
          id="title"
          {...register('title')}
          className="w-full px-4 py-2 bg-white border border-gray-300 rounded-lg text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-electric-blue/50 focus:border-electric-blue transition-all duration-300"
          dir="rtl"
        />
        {errors.title && (
          <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-2">
          תוכן <span className="text-red-500">*</span>
        </label>
        <textarea
          id="content"
          {...register('content')}
          rows={10}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          dir="rtl"
        />
        {errors.content && (
          <p className="mt-1 text-sm text-red-600">{errors.content.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="excerpt" className="block text-sm font-medium text-gray-700 mb-2">
          תקציר
        </label>
        <textarea
          id="excerpt"
          {...register('excerpt')}
          rows={3}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          dir="rtl"
        />
        {errors.excerpt && (
          <p className="mt-1 text-sm text-red-600">{errors.excerpt.message}</p>
        )}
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

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
            קטגוריה
          </label>
          <input
            type="text"
            id="category"
            {...register('category')}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            dir="rtl"
          />
          {errors.category && (
            <p className="mt-1 text-sm text-red-600">{errors.category.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="tags" className="block text-sm font-medium text-gray-700 mb-2">
            תגיות (מופרדות בפסיקים)
          </label>
          <input
            type="text"
            id="tags"
            defaultValue={initialData?.tags?.join(', ') || ''}
            onChange={handleTagsChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            dir="rtl"
            placeholder="תגית1, תגית2, תגית3"
          />
        </div>
      </div>

      <div className="flex items-center">
        <input
          type="checkbox"
          id="isPublished"
          {...register('isPublished')}
          className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded ml-2"
        />
        <label htmlFor="isPublished" className="text-sm font-medium text-gray-700">
          פרסם עכשיו
        </label>
      </div>

      {isPublished && (
        <div>
          <label htmlFor="publishedAt" className="block text-sm font-medium text-gray-700 mb-2">
            תאריך פרסום
          </label>
          <input
            type="datetime-local"
            id="publishedAt"
            {...register('publishedAt')}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      )}

      <div className="flex gap-4">
        <Button
          type="submit"
          disabled={isSubmitting}
          className="disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
        >
          {isSubmitting ? 'שומר...' : initialData?.id ? 'עדכן פוסט' : 'צור פוסט'}
        </Button>
        <Button
          type="button"
          variant="secondary"
          onClick={() => router.push('/admin/news')}
        >
          ביטול
        </Button>
      </div>
    </form>
  );
}
