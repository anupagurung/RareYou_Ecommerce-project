import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50 px-4">
      {/* 404 Title */}
      <h1 className="text-[120px] font-extrabold text-pink-600 drop-shadow-lg tracking-widest">
        404
      </h1>

      {/* Subtitle */}
      <h2 className="text-3xl font-semibold text-gray-700 -mt-6">
        Page Not Found
      </h2>

      {/* Description */}
      <p className="text-gray-500 mt-4 max-w-md text-center">
        The page you are looking for does not exist or has been moved.
        Don’t worry, you can go back to the home page and continue exploring Rare You!
      </p>

      {/* Back Button */}
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 px-6 py-3 bg-pink-600 text-white rounded-xl shadow-md hover:bg-pink-700 hover:shadow-lg transition-all"
      >
        ← Back to Home
      </Link>

      {/* Decorative line */}
      <div className="mt-12 w-48 h-1 bg-gradient-to-r from-pink-400 via-purple-400 to-pink-400 rounded-full shadow" />
    </div>
  );
}
