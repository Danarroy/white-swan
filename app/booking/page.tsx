export default function BookingPage() {
  return (
    <div className="max-w-4xl mx-auto p-8 text-gray-300">
      <h1 className="text-4xl font-bold mb-6 tracking-wide text-red-700">Booking Information</h1>
      <p className="mb-4">
        Contact us to book your event or band at White Swan Live.
      </p>
      <p className="mb-4">
        For booking or more information, please call:
      </p>
      <p className="font-mono text-lg mb-4">Phone: 713.923.2837</p>
      <p>
        Or email us at: <a href="mailto:booking@whiteswanlive.com" className="text-red-600 underline">booking@whiteswanlive.com</a>
      </p>
    </div>
  );
}
