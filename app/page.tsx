"use client";

import Image from "next/image";

export default function Home() {
  const events = [
    {
      id: "1",
      title: "Metal Night",
      date: "Friday, July 14, 2024",
      description: "Featuring top local metal bands.",
      url: "#",
      image: "",
    },
    {
      id: "2",
      title: "Punk Rock Bash",
      date: "Saturday, July 22, 2024",
      description: "High energy punk rock performances.",
      url: "#",
      image: "",
    },
    {
      id: "3",
      title: "Jazz & Blues Evening",
      date: "Friday, August 4, 2024",
      description: "Smooth jazz and blues artists live.",
      url: "#",
      image: "",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white font-metal relative overflow-hidden">
      <main className="w-full p-4 sm:p-8 space-y-8 sm:space-y-20 relative z-10 bg-black">
        <section id="home" className="text-center pt-12">
          <img
            src="/WHITE_SWAN_LOGO.jpg"
            alt="White Swan Live Logo"
            className="mx-auto mb-6 max-w-xs w-full h-auto"
          />
          <p className="text-xl max-w-xl mx-auto font-semibold text-gray-300">
            Houston's premier venue for live music.
          </p>
        </section>

        <section id="upcoming-shows" className="mb-16">
          <h2 className="text-4xl font-bold mb-8 text-center tracking-wide text-red-700">
            Upcoming Shows
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {events.map((event) => (
              <a
                key={event.id}
                href={event.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-900 rounded-lg p-4 shadow-lg hover:shadow-2xl transition-shadow block min-h-[400px] py-2 flex flex-col justify-start"
              >
                {event.image ? (
                  <Image
                    src={event.image}
                    alt={event.title}
                    width={400}
                    height={200}
                    className="rounded-md mb-0 object-cover w-full max-h-48"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                ) : null}
                <h3 className="text-2xl font-semibold mb-0 border-b border-red-700 text-red-700 tracking-widest uppercase font-punk">
                  {event.title}
                </h3>
                <p className="text-green-400 text-xs mt-0">{event.date}</p>
                <p className="text-gray-300 mt-2">{event.description}</p>
              </a>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
