'use client';

import { useState } from 'react';
import { ImageUploader } from './image-uploader';
import { GalleryImage } from '@prisma/client';

interface GalleryImageManagerProps {
  galleryId: string;
  initialImages: GalleryImage[];
}

export function GalleryImageManager({ galleryId, initialImages }: GalleryImageManagerProps) {
  const [images, setImages] = useState<GalleryImage[]>(initialImages);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState('');

  const handleImageUpload = async (url: string) => {
    setIsUploading(true);
    setError('');

    try {
      const response = await fetch(`/api/admin/galleries/${galleryId}/images`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ url }),
      });

      if (!response.ok) {
        const result = await response.json();
        throw new Error(result.error || 'שגיאה בהוספת תמונה');
      }

      const newImage = await response.json();
      setImages([...images, newImage]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'שגיאה בהוספת תמונה');
    } finally {
      setIsUploading(false);
    }
  };

  const handleDeleteImage = async (imageId: string) => {
    if (!confirm('האם אתה בטוח שברצונך למחוק את התמונה?')) {
      return;
    }

    try {
      const response = await fetch(
        `/api/admin/galleries/${galleryId}/images?imageId=${imageId}`,
        {
          method: 'DELETE',
        }
      );

      if (response.ok) {
        setImages(images.filter((img) => img.id !== imageId));
      } else {
        const result = await response.json();
        alert(result.error || 'שגיאה במחיקת תמונה');
      }
    } catch (error) {
      alert('שגיאה בשרת');
    }
  };

  const handleSetCover = async (imageUrl: string) => {
    try {
      const response = await fetch(`/api/admin/galleries/${galleryId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ coverImage: imageUrl }),
      });

      if (response.ok) {
        window.location.reload();
      }
    } catch (error) {
      alert('שגיאה בשרת');
    }
  };

  const handleReorder = async (newOrder: string[]) => {
    try {
      const response = await fetch(`/api/admin/galleries/${galleryId}/images/reorder`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ imageIds: newOrder }),
      });

      if (response.ok) {
        // Reload to get updated order
        window.location.reload();
      }
    } catch (error) {
      alert('שגיאה בעדכון סדר תמונות');
    }
  };

  return (
    <div className="space-y-6" dir="rtl">
      <h2 className="text-2xl font-bold">ניהול תמונות</h2>

      {error && (
        <div className="bg-red-50 border-r-4 border-red-600 p-4 rounded">
          <p className="text-red-800">{error}</p>
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          הוסף תמונה חדשה
        </label>
        <ImageUploader
          currentImageUrl=""
          onImageUploaded={handleImageUpload}
        />
        {isUploading && <p className="mt-2 text-sm text-gray-600">מוסיף תמונה...</p>}
      </div>

      {images.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold mb-4">תמונות בגלריה ({images.length})</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {images.map((image, index) => (
              <div key={image.id} className="relative group">
                <img
                  src={image.url}
                  alt={image.alt || `תמונה ${index + 1}`}
                  className="w-full h-48 object-cover rounded-lg"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-opacity rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleSetCover(image.url)}
                      className="bg-blue-600 text-app-fg px-3 py-1 rounded text-sm hover:bg-blue-700"
                      title="הגדר כתמונת כריכה"
                    >
                      כריכה
                    </button>
                    <button
                      onClick={() => handleDeleteImage(image.id)}
                      className="bg-red-600 text-app-fg px-3 py-1 rounded text-sm hover:bg-red-700"
                    >
                      מחק
                    </button>
                  </div>
                </div>
                {image.caption && (
                  <p className="mt-2 text-sm text-gray-600 text-center">{image.caption}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {images.length === 0 && (
        <p className="text-gray-600 text-center py-8">אין תמונות בגלריה</p>
      )}
    </div>
  );
}
