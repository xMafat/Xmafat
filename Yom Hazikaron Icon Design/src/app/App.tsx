import { ImageWithFallback } from './components/figma/ImageWithFallback';

export default function App() {
  return (
    <div className="size-full flex items-center justify-center bg-gray-900">
      <div className="flex flex-col items-center gap-6 p-8 max-w-md">
        {/* Memorial Icon */}
        <div className="relative w-48 h-48 rounded-full overflow-hidden shadow-2xl border-4 border-blue-600">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1711615745585-59213ecfec47?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaXQlMjBjYW5kbGUlMjBtZW1vcmlhbHxlbnwxfHx8fDE3NzY3MDAxOTF8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Memorial candle"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 to-transparent"></div>
        </div>

        {/* Hebrew Text */}
        <div className="text-center space-y-2">
          <h1 className="text-white text-3xl" style={{ fontFamily: 'Arial, sans-serif' }}>
            יום הזיכרון
          </h1>
          <p className="text-blue-300 text-sm" style={{ fontFamily: 'Arial, sans-serif' }}>
            לחללי מערכות ישראל ונפגעי פעולות האיבה
          </p>
        </div>

        {/* Star of David accent */}
        <div className="flex items-center justify-center">
          <svg width="48" height="48" viewBox="0 0 24 24" className="text-blue-500 opacity-70">
            <path
              fill="currentColor"
              d="M12 2L9.5 7h-5l4 3.5L6.5 16l5.5-4 5.5 4-2-5.5 4-3.5h-5L12 2z"
            />
            <path
              fill="currentColor"
              d="M12 22l2.5-5h5l-4-3.5L17.5 8l-5.5 4L6.5 8l2 5.5-4 3.5h5L12 22z"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}