'use client';

import { useState } from 'react';

interface ImageUploaderProps {
  currentImageUrl?: string;
  onImageUploaded: (url: string) => void;
}

export function ImageUploader({ currentImageUrl, onImageUploaded }: ImageUploaderProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setUploadError('קובץ חייב להיות תמונה');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setUploadError('גודל הקובץ חייב להיות קטן מ-5MB');
      return;
    }

    setIsUploading(true);
    setUploadError('');

    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch('/api/admin/upload', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const result = await response.json();
        throw new Error(result.error || 'שגיאה בהעלאת תמונה');
      }

      const result = await response.json();
      onImageUploaded(result.url);
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'שגיאה בהעלאת תמונה');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="space-y-2">
      {currentImageUrl && (
        <div className="mb-4">
          <img
            src={currentImageUrl}
            alt="Preview"
            className="max-w-full h-48 object-cover rounded-lg"
          />
        </div>
      )}
      <input
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        disabled={isUploading}
        className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 disabled:opacity-50"
      />
      {isUploading && <p className="text-sm text-gray-600">מעלה תמונה...</p>}
      {uploadError && <p className="text-sm text-red-600">{uploadError}</p>}
    </div>
  );
}
