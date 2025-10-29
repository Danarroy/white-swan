export default function MerchPage() {
  return (
    <div className="max-w-4xl mx-auto p-8 text-gray-300">
      <h1 className="text-4xl font-bold mb-6 tracking-wide text-red-700">Get Merch</h1>
      <p className="mb-4">
        Check out our exclusive White Swan Live merchandise.
      </p>
      <a
        href="https://wslmerch.bigcartel.com/"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block bg-red-700 hover:bg-red-800 text-white font-semibold py-3 px-8 rounded tracking-wide transition-colors"
      >
        Shop Now
      </a>
    </div>
  );
}
