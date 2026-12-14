import type { Metadata } from "next";
export const metadata: Metadata = { alternates: { canonical: "/" } };

import Image from "next/image";
import Link from "next/link";
import UpdateCard from "@/components/chatbranch/UpdateCard";
import { VideoGrid } from "@/components/ProductVideos";
import { CHATBRANCH_VIDEO_DIR, showcaseVideos } from "@/components/chatbranch/VideoShowcase";
import { getLatestUpdates } from "@/data/chatbranch-updates";
import { TUMPANGLAH_VIDEO_DIR, tumpanglahVideos } from "@/data/tumpanglah-videos";
import { CHATBRANCH_APP_URL, TUMPANGLAH_APP_URL } from "@/lib/site";

const products = [
  {
    name: "ChatBranch",
    href: "/chatbranch",
    appUrl: CHATBRANCH_APP_URL,
    appLabel: "Sign in",
    image: "/brand/chatbranch.png",
    imageAlt: "ChatBranch mascot: a tree whose leaves are chat bubbles",
    tag: "For businesses",
    tagline: "Every customer conversation in one inbox, with an AI that answers for you.",
    points: [
      "WhatsApp, email, Messenger, Instagram, Telegram and more in one shared inbox",
      "AI replies in your tone, from your own knowledge, and hands over when it should",
      "Bookings, follow-ups and AI voice calls",
    ],
    card: "from-indigo-50 to-purple-50 border-indigo-100",
    button: "bg-indigo-600 hover:bg-indigo-700",
    link: "text-indigo-700",
  },
  {
    name: "Tumpanglah",
    href: "/tumpanglah",
    appUrl: TUMPANGLAH_APP_URL,
    appLabel: "Open the app",
    image: "/brand/tumpanglah.png",
    imageAlt: "Tumpanglah mascot: a green car carrying a parcel",
    tag: "For everyone · Live now",
    tagline: "Going the same way? Share the ride and split the cost of the trip.",
    points: [
      "Drivers fill their empty seats, riders get home for less",
      "Fair, capped prices: a share of fuel, tolls and wear",
      "SOS, share-my-trip and a booking record on every ride",
    ],
    card: "from-emerald-50 to-yellow-50 border-emerald-100",
    button: "bg-emerald-700 hover:bg-emerald-800",
    link: "text-emerald-800",
  },
];

export default function Home() {
  const latestUpdates = getLatestUpdates(3);

  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-green-700 via-green-800 to-emerald-950 text-white py-20 md:py-28 overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-green-400/20 rounded-full blur-3xl" aria-hidden="true" />
        <div className="absolute -bottom-32 -left-24 w-96 h-96 bg-yellow-300/10 rounded-full blur-3xl" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="uppercase tracking-widest text-green-200 text-sm font-semibold mb-4">
            Phyto Link Venture · Klang, Malaysia
          </p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Apps built in Malaysia,
            <br />
            <span className="text-green-200">for the way Malaysians live and work</span>
          </h1>
          <p className="text-xl md:text-2xl text-green-100 mb-10 max-w-3xl mx-auto">
            Two products, one team: an AI inbox that answers your customers, and a ride-sharing app
            for people going the same way.
          </p>
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            {products.map((p) => (
              <Link
                key={p.name}
                href={p.href}
                className="group flex items-center gap-3 bg-white/10 hover:bg-white/20 border border-white/20 rounded-2xl pl-3 pr-6 py-3 transition"
              >
                <Image src={p.image} alt="" width={56} height={56} className="rounded-xl bg-white" />
                <span className="text-left">
                  <span className="block font-bold text-lg">{p.name}</span>
                  <span className="block text-sm text-green-100">{p.tag}</span>
                </span>
                <span className="ml-2 text-green-200 group-hover:translate-x-1 transition" aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Our products */}
      <section id="products" className="py-20 bg-white scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our products</h2>
            <p className="text-xl text-gray-600">Live, in use, and improved every week.</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {products.map((p) => (
              <article
                key={p.name}
                className={`flex flex-col bg-gradient-to-br ${p.card} border rounded-3xl p-8 md:p-10`}
              >
                <div className="flex items-center gap-5 mb-6">
                  <Image
                    src={p.image}
                    alt={p.imageAlt}
                    width={112}
                    height={112}
                    className="w-24 h-24 md:w-28 md:h-28 rounded-3xl bg-white shadow-lg"
                  />
                  <div>
                    <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide">{p.tag}</p>
                    <h3 className="text-3xl font-bold text-gray-900">{p.name}</h3>
                  </div>
                </div>
                <p className="text-xl text-gray-700 mb-6">{p.tagline}</p>
                <ul className="space-y-3 mb-8 flex-1">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex gap-3 text-gray-700">
                      <span className="text-green-600 font-bold" aria-hidden="true">✓</span>
                      {pt}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    href={p.href}
                    className={`${p.button} text-white px-6 py-3 rounded-lg font-semibold transition text-center`}
                  >
                    Learn more
                  </Link>
                  <a
                    href={p.appUrl}
                    className={`bg-white ${p.link} border border-gray-200 px-6 py-3 rounded-lg font-semibold hover:bg-gray-50 transition text-center`}
                  >
                    {p.appLabel} ↗
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ChatBranch in action */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
            <div className="flex items-center gap-4">
              <Image src="/brand/chatbranch.png" alt="" width={56} height={56} className="rounded-xl bg-white" />
              <div>
                <h2 className="text-3xl md:text-4xl font-bold">ChatBranch in action</h2>
                <p className="text-lg text-gray-300">How one inbox and an AI handle real customer conversations.</p>
              </div>
            </div>
            <Link href="/chatbranch#see-it-in-action" className="text-green-300 font-semibold hover:underline">
              More ChatBranch videos →
            </Link>
          </div>
          <VideoGrid dir={CHATBRANCH_VIDEO_DIR} videos={showcaseVideos} maxShorts={0} />
        </div>
      </section>

      {/* Tumpanglah in action */}
      <section className="py-20 bg-emerald-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
            <div className="flex items-center gap-4">
              <Image src="/brand/tumpanglah.png" alt="" width={56} height={56} className="rounded-xl bg-white" />
              <div>
                <h2 className="text-3xl md:text-4xl font-bold">Tumpanglah in action</h2>
                <p className="text-lg text-emerald-100">Going home for the festivals, for less. Clips in English, Bahasa Melayu and 中文.</p>
              </div>
            </div>
            <a href={TUMPANGLAH_APP_URL} className="text-yellow-300 font-semibold hover:underline">
              Find a ride now ↗
            </a>
          </div>
          <VideoGrid dir={TUMPANGLAH_VIDEO_DIR} videos={tumpanglahVideos} />
          <p className="mt-10 text-center text-sm text-emerald-200">
            The clips show sample trips from the app&apos;s demo data.
          </p>
        </div>
      </section>

      {/* Why us */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why people choose us</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <div className="text-4xl mb-4">🇲🇾</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Made for Malaysia</h3>
              <p className="text-gray-600">
                Both apps speak English, Bahasa Melayu and Chinese, and work the way people here already
                do things: on WhatsApp, with DuitNow, for the balik kampung drive.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <div className="text-4xl mb-4">💬</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Real local support</h3>
              <p className="text-gray-600">
                Message us on WhatsApp and a person answers, in your language and your time zone, usually
                within hours.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <div className="text-4xl mb-4">🔒</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Safe by design</h3>
              <p className="text-gray-600">
                Role-based access and a full activity log in ChatBranch; SOS, trip sharing and booking
                records in Tumpanglah. We build safety in from day one.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Where we started */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-3xl p-8 md:p-12 grid md:grid-cols-[auto_1fr] gap-8 items-center">
            <div className="text-6xl" aria-hidden="true">🌱</div>
            <div>
              <div className="inline-block bg-purple-100 text-purple-800 px-4 py-1 rounded-full text-sm font-semibold mb-3">
                Coming soon
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">Smart farming with IoT and AI</h2>
              <p className="text-lg text-gray-600 mb-5">
                Where Phyto Link began: plant sensors, live dashboards and alerts, with AI tools we are
                building and testing on our own durian farm first.
              </p>
              <Link href="/iot-system" className="text-purple-700 font-semibold hover:underline">
                About the IoT system →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* What's new in ChatBranch */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">What&apos;s new in ChatBranch</h2>
              <p className="text-xl text-gray-600">The latest features, shipped for our customers.</p>
            </div>
            <Link href="/chatbranch/updates" className="text-green-700 font-semibold hover:underline">
              See all updates →
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {latestUpdates.map((u) => (
              <UpdateCard key={u.slug} update={u} />
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-green-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Let&apos;s talk</h2>
          <p className="text-xl text-green-100 mb-8">
            Book a free 15-minute ChatBranch demo for your business, or ask us anything about Tumpanglah.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-white text-green-800 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-green-50 transition"
            >
              Book a free demo
            </Link>
            <a
              href="https://wa.me/601133199692"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-green-800 transition"
            >
              WhatsApp us
            </a>
          </div>
          <p className="mt-4 text-green-200 text-sm">📞 +60 11-3319 9692 · phytolinkventure@gmail.com</p>
        </div>
      </section>
    </div>
  );
}
