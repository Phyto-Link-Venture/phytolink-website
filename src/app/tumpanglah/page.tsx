import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ProductVideos from "@/components/ProductVideos";
import { TUMPANGLAH_VIDEO_DIR, tumpanglahVideos } from "@/data/tumpanglah-videos";
import { SITE_URL, TUMPANGLAH_APP_URL, jsonLd } from "@/lib/site";

export const metadata: Metadata = {
  title: "Tumpanglah: Share a Ride and Split the Cost Across Malaysia | Phyto Link Venture",
  description:
    "Tumpanglah matches people going the same way. Drivers with empty seats post their trip, riders book a seat and share the cost of fuel and tolls, with a price cap so nobody profits. SOS, trip sharing and booking records built in. English, Bahasa Melayu and 中文.",
  alternates: { canonical: "/tumpanglah" },
  openGraph: {
    title: "Tumpanglah: going the same way? Share the ride.",
    description:
      "Find a driver already making the trip, book a seat and share the cost of the drive. Built in Malaysia.",
    url: "/tumpanglah",
    type: "website",
    images: [{ url: "/brand/tumpanglah.png", width: 512, height: 512, alt: "Tumpanglah" }],
  },
};

const riderSteps = [
  { title: "Say where you're going", body: "Pick your town or landmark and the day. Short names like KL, PJ, JB and KB work too." },
  { title: "Pick a driver", body: "See trips on the same route or passing on the way, with the car, the seats left and the boot space." },
  { title: "Book and go", body: "Book in one tap, then pay the driver in cash or by DuitNow on the day." },
];

const driverSteps = [
  { title: "Post your trip", body: "Choose your car model and the app knows its seats and boot. Say where and when you're driving." },
  { title: "Get a fair price", body: "Tumpanglah suggests each rider's share of the fuel, tolls and wear. You can lower it, never raise it." },
  { title: "Fill the empty seats", body: "Riders book, you get an alert, and everyone shares the cost of a trip you were making anyway." },
];

const features = [
  {
    icon: "💸",
    title: "A fair price, with a cap",
    body: "Every price is a share of the trip's running costs, split with the driver. The app refuses anything higher, so a ride stays cost sharing, not a taxi fare.",
  },
  {
    icon: "🆘",
    title: "Safety on every booking",
    body: "An SOS button that dials 999 and saves your location and the car's details, a link to share your trip with someone you trust, and live location around the trip.",
  },
  {
    icon: "🧾",
    title: "A record for both sides",
    body: "Each booking gets a reference number and a record the rider and driver can both open: who, the car and plate, the route, the price and every change.",
  },
  {
    icon: "🔔",
    title: "Alerts when a ride turns up",
    body: "No trip yet? Save the route and get an alert on your phone and by email when a driver posts one. Set a regular ride for the daily commute.",
  },
  {
    icon: "🔁",
    title: "Less typing for drivers",
    body: "Post again or post the return trip in one tap, set a repeating trip once, or type one line like \"KL to Ipoh esok 7.30am, 3 seats\".",
  },
  {
    icon: "🗣️",
    title: "English, Bahasa Melayu, 中文",
    body: "The app speaks your language, and alerts and emails go out in it too. It works in your phone's browser: add it to your Home Screen like an app.",
  },
];

const faqs = [
  {
    q: "Is Tumpanglah a taxi or e-hailing service?",
    a: "No. Tumpanglah is for trips a driver is making anyway. Riders share the running costs of that trip, and the app caps every price at that share, so drivers don't earn a profit from riders.",
  },
  {
    q: "How much does a seat cost?",
    a: "It depends on the distance and the car. The app works out each rider's share of fuel, tolls and wear for their part of the trip, and the driver can only lower it.",
  },
  {
    q: "How do I pay?",
    a: "You pay the driver directly, in cash or by DuitNow, so there are no payment fees. Tumpanglah charges no service fee during the launch.",
  },
  {
    q: "Can I send a parcel?",
    a: "Not yet. Sending parcels with a driver who is already going there is coming later. For now you can book a seat and bring your bags.",
  },
  {
    q: "Where does it work?",
    a: "Across Peninsular Malaysia, between towns and landmarks. Sabah, Sarawak and Singapore are not included yet.",
  },
];

const appLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "@id": `${SITE_URL}/tumpanglah#app`,
      name: "Tumpanglah",
      url: TUMPANGLAH_APP_URL,
      applicationCategory: "TravelApplication",
      operatingSystem: "Any (web app)",
      inLanguage: ["en", "ms", "zh"],
      areaServed: "MY",
      image: `${SITE_URL}/brand/tumpanglah.png`,
      description:
        "Share a ride with someone already driving the same way in Malaysia and split the cost of fuel and tolls, with a price cap.",
      offers: { "@type": "Offer", price: "0", priceCurrency: "MYR" },
      publisher: { "@id": `${SITE_URL}/#org` },
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

function Steps({ title, steps, accent }: { title: string; steps: typeof riderSteps; accent: string }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-8">
      <h3 className="text-2xl font-bold text-gray-900 mb-6">{title}</h3>
      <ol className="space-y-6">
        {steps.map((s, i) => (
          <li key={s.title} className="flex gap-4">
            <span
              className={`flex-shrink-0 w-10 h-10 rounded-full ${accent} text-white font-bold flex items-center justify-center`}
            >
              {i + 1}
            </span>
            <div>
              <p className="font-semibold text-gray-900">{s.title}</p>
              <p className="text-gray-600">{s.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function TumpanglahPage() {
  return (
    <div className="pt-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(appLd)} />

      {/* Hero */}
      <section className="bg-gradient-to-br from-emerald-800 to-emerald-950 text-white py-16 md:py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block bg-yellow-400 text-emerald-950 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Live now · Free to join
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Going the same way?
              <br />
              <span className="text-yellow-300">Tumpanglah.</span>
            </h1>
            <p className="text-xl text-emerald-100 mb-8 max-w-xl">
              Share a ride with someone already driving there, and split the cost of the trip.
              Drivers fill their empty seats, riders get home for less, and a price cap keeps it fair.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={TUMPANGLAH_APP_URL}
                className="bg-yellow-400 text-emerald-950 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-yellow-300 transition text-center"
              >
                Find a ride
              </a>
              <a
                href={`${TUMPANGLAH_APP_URL}/#/drive`}
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-emerald-900 transition text-center"
              >
                Offer a ride
              </a>
            </div>
            <p className="mt-4 text-emerald-200 text-sm">
              Works in your phone&apos;s browser · English, Bahasa Melayu, 中文
            </p>
          </div>
          <div className="relative flex justify-center">
            <div className="absolute inset-0 bg-yellow-300/20 blur-3xl rounded-full" aria-hidden="true" />
            <Image
              src="/brand/tumpanglah.png"
              alt="Tumpanglah mascot: a green car carrying a parcel"
              width={420}
              height={420}
              priority
              className="relative w-64 md:w-[380px] h-auto rounded-[3rem] shadow-2xl ring-8 ring-white/10"
            />
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-emerald-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">How it works</h2>
            <p className="text-xl text-gray-600">Three steps either way.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <Steps title="🙋 Need a ride" steps={riderSteps} accent="bg-emerald-600" />
            <Steps title="🚗 Driving with empty seats" steps={driverSteps} accent="bg-yellow-500" />
          </div>
        </div>
      </section>

      {/* In the app */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
          <div className="flex justify-center gap-4 md:gap-6">
            <Image
              src="/screens/tumpanglah/search.png"
              alt="Tumpanglah search results: trips from Kuala Lumpur to Ipoh with the driver, car, seats left and price per seat"
              width={540}
              height={1169}
              className="w-40 md:w-56 h-auto rounded-3xl shadow-2xl border-4 border-gray-900"
            />
            <Image
              src="/screens/tumpanglah/safety.png"
              alt="Tumpanglah booking record with the SOS button and share-my-trip link"
              width={540}
              height={692}
              className="w-40 md:w-56 h-auto self-start mt-12 rounded-3xl shadow-2xl border-4 border-gray-900"
            />
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Built for the balik kampung drive
            </h2>
            <p className="text-lg text-gray-600 mb-4">
              Bus tickets sell out before every festival, while thousands of cars drive home with empty
              seats. Tumpanglah puts the two together: trips on the same route, or passing on the way,
              priced for the part of the trip you ride.
            </p>
            <p className="text-lg text-gray-600 mb-6">
              Riders can add their bags, and only trips with enough boot space left are shown.
            </p>
            <p className="text-sm text-gray-500">Screens show sample trips from the app&apos;s demo data.</p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Fair, safe and simple</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((f) => (
              <div key={f.title} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                <div className="text-4xl mb-4">{f.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{f.title}</h3>
                <p className="text-gray-600">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProductVideos
        dir={TUMPANGLAH_VIDEO_DIR}
        videos={tumpanglahVideos}
        title="Watch Tumpanglah"
        subtitle="Short clips made from the app's own screens, with voiceover in English, Bahasa Melayu and 中文."
        note="The clips show sample trips from the app's demo data."
      />

      {/* FAQ */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-10 text-center">Questions</h2>
          <div className="space-y-4">
            {faqs.map((f) => (
              <details key={f.q} className="group bg-gray-50 rounded-xl p-6">
                <summary className="font-semibold text-gray-900 cursor-pointer list-none flex justify-between gap-4">
                  {f.q}
                  <span className="text-emerald-600 group-open:rotate-45 transition">+</span>
                </summary>
                <p className="mt-3 text-gray-600">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-emerald-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Your next trip home could cost less</h2>
          <p className="text-xl text-emerald-100 mb-8">Sign up free and find someone going your way.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={TUMPANGLAH_APP_URL}
              className="bg-yellow-400 text-emerald-950 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-yellow-300 transition"
            >
              Open Tumpanglah
            </a>
            <Link
              href="/contact"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-emerald-900 transition"
            >
              Contact us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
