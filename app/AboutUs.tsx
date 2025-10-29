"use client";

import Image from "next/image";

export default function AboutUs() {
  return (
    <main aria-labelledby="aboutus-title" className="max-w-4xl mx-auto p-12 bg-gray-900 rounded-lg shadow-lg text-gray-200 font-sans">
      <h1 id="aboutus-title" className="text-5xl font-extrabold mb-8 tracking-wide text-red-600 border-b-4 border-red-700 pb-2">
        ABOUT US
      </h1>
      {/* Removed breadcrumb line as requested */}
      <section aria-label="Venue Introduction">
        <p className="mb-6 leading-relaxed text-lg">
          White Swan Live is Houston's iconic music venue, hosting a variety of live music events and supporting local artists since 1995.
        </p>
        <p className="mb-6 leading-relaxed text-lg">
          Vintage live-music venue showcasing bands from many genres, plus a beer bar & pool tables.
        </p>
      </section>

      <section aria-label="Venue Exterior Image" className="mb-8 max-w-4xl mx-auto">
        <Image
          src="/whiteswanoutside.jpg"
          alt="White Swan Live Venue Exterior"
          width={800}
          height={450}
          className="rounded-lg shadow-lg"
        />
      </section>

      <section aria-label="Highlighted Quotes" className="mb-8">
        <blockquote className="border-l-4 border-green-500 pl-4 italic text-green-400">
          "White Swan Live is the heartbeat of Houston’s music scene."
        </blockquote>
        <blockquote className="border-l-4 border-red-500 pl-4 italic text-red-400 mt-4">
          "An unforgettable venue with an unmatched atmosphere."
        </blockquote>
      </section>

      <section aria-label="Stage" className="mb-8">
        <h4 className="text-lg font-semibold mb-2 border-b border-red-700 pb-1">STAGE</h4>
        <p className="text-gray-300">
          200 Sq. Feet Drum Riser including Lighting - 8 Cans / 10 Effects / 2 Strobe
        </p>
        <div className="mt-4 rounded-lg overflow-hidden shadow-lg max-w-md">
          <Image
            src="/whiteswanstage.jpg"
            alt="White Swan Stage"
            width={800}
            height={450}
            className="object-cover w-full h-auto"
          />
        </div>
      </section>

      <section aria-label="Sound System" className="mb-8">
        <h4 className="text-lg font-semibold mb-2 border-b border-red-700 pb-1">SOUND SYSTEM</h4>
        <p className="text-gray-300">
          Complete PA - 5000+ Watt, 4-18” Woofers / 4-15” Mid-Range / 2-Tweeter Horns / Full Stage Monitors
        </p>
      </section>

      <section aria-label="Contact" className="mb-8">
        <h4 className="text-lg font-semibold mb-2 border-b border-red-700 pb-1">CONTACT</h4>
        <p className="mb-2">For booking or more information, please call:</p>
        <p className="font-mono text-lg mb-4">Phone: 713.923.2837</p>
        <p>Or mail press kit to:</p>
        <address className="not-italic mt-2 text-gray-300">
          White Swan Live<br />
          c/o Booking<br />
          4419 Navigation Blvd.<br />
          Houston, Texas 77011
        </address>
      </section>

      <section aria-label="Social Media Links" className="mb-8 flex gap-6">
        <a href="https://facebook.com/whiteswanlive" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-blue-600 hover:text-blue-800">
          <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24"><path d="M22 12a10 10 0 1 0-11.5 9.9v-7h-2v-3h2v-2c0-2 1-3 3-3h2v3h-2c-.5 0-1 .5-1 1v2h3l-1 3h-2v7A10 10 0 0 0 22 12z"/></svg>
        </a>
        <a href="https://twitter.com/whiteswanlive" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="text-blue-400 hover:text-blue-600">
          <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24"><path d="M22 5.9a8.3 8.3 0 0 1-2.4.7 4.2 4.2 0 0 0 1.8-2.3 8.3 8.3 0 0 1-2.6 1 4.1 4.1 0 0 0-7 3.7 11.6 11.6 0 0 1-8.4-4.3 4.1 4.1 0 0 0 1.3 5.5 4 4 0 0 1-1.9-.5v.1a4.1 4.1 0 0 0 3.3 4 4.2 4.2 0 0 1-1.9.1 4.1 4.1 0 0 0 3.8 2.8 8.3 8.3 0 0 1-5.1 1.8A8.5 8.5 0 0 1 2 19.5a11.7 11.7 0 0 0 6.3 1.8c7.5 0 11.6-6.2 11.6-11.6v-.5A8.3 8.3 0 0 0 22 5.9z"/></svg>
        </a>
        <a href="https://instagram.com/whiteswanlive" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-pink-600 hover:text-pink-800">
          <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24"><path d="M7 2C4.2 2 2 4.2 2 7v10c0 2.8 2.2 5 5 5h10c2.8 0 5-2.2 5-5V7c0-2.8-2.2-5-5-5H7zm10 2a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h10zm-5 3a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6zm4.5-3a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z"/></svg>
        </a>
      </section>
    </main>
  );
}
