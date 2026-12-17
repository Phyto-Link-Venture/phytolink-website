import { CHATBRANCH_APP_URL, ORG, SITE_URL, TUMPANGLAH_APP_URL } from "@/lib/site";
import { getUpdates } from "@/data/chatbranch-updates";
import { CHATBRANCH_FAQS } from "@/data/chatbranch-faqs";

// llms.txt (https://llmstxt.org): a plain-Markdown summary for AI assistants.
// Built from the same data as the site so it never drifts.
export const dynamic = "force-static";

export function GET() {
  const updates = getUpdates().slice(0, 8);
  const body = `# ${ORG.name}

> ${ORG.name} is a Malaysian software company (SSM ${ORG.legalId}, Klang, Selangor) that builds two products: ChatBranch, a multi-channel customer conversation platform with an AI that answers customers, and Tumpanglah, a ride-sharing app where people going the same way share a car and split the cost of the trip. An IoT monitoring system for farms is coming.

## ChatBranch

ChatBranch puts every customer conversation into one shared inbox for a team: WhatsApp, email, Facebook Messenger, Instagram, Telegram, LINE, Viber, SMS, WeChat, Zalo and website live chat. Shopee, Lazada and TikTok Shop buyer chats can also arrive in the same inbox.

Key facts:
- AI agent answers customers 24/7 on every channel, in English, Bahasa Malaysia or Chinese, using the business's own persona, house rules and knowledge base (price lists, FAQs, documents).
- The AI hands over to a human when needed; replies can be sent automatically, reviewed when risky, all reviewed, or run in shadow mode.
- The AI learns from staff feedback: thumbs up/down, edits and rejections become lessons a manager approves.
- Bookings: the AI offers free slots, books, reschedules and cancels on Google Calendar or ChatBranch's own calendar, with optional Zoom or Google Meet links.
- Journeys and automations for follow-ups, reminders and hand-overs.
- AI voice calls (inbound and outbound) with live transcript, voice-note replies and voice cloning.
- Contacts/CRM with one record per customer across channels; import from CSV, Excel, phone or Google Contacts.
- Multi-branch and multi-company: teams, round-robin assignment, role-based permissions, per-outlet visibility.
- Analytics, CSV reports, AI usage caps per company or branch, and a full activity log.
- iOS and Android phone app with push notifications.
- WhatsApp: official WhatsApp Cloud API (direct or via Twilio/YCloud), or linking an existing number by QR code (companion device, not an official Meta API).
- Developers: an MCP server with OAuth sign-in exposing every dashboard feature to AI apps such as Claude, plus a REST API with API keys; integrations with Google, Shopify and Stripe.
- Suits clinics and wellness, retail and e-commerce, property and services, F&B and hospitality.
- Price: three monthly plans, paid by card, cancel any time; Meta's WhatsApp message fees billed separately where they apply.
  - Starter RM78/month: 1 channel, 280 AI replies a month, 2 staff logins.
  - Growth RM338/month: 3 channels, 1,500 AI replies a month, 5 staff logins, API and MCP access, bookings and journeys.
  - Pro RM1,088/month: 10 channels, 4,500 AI replies a month, 10 staff logins, API and MCP access, everything included (AI voice calls, branches).
- Onboarding: self-serve. Sign up at https://chatbranch.phytolink-venture.com/signup, pick a plan and pay by card, then connect channels with the in-app guide.

- [ChatBranch product page](${SITE_URL}/chatbranch): features, WhatsApp options, industries
- [What's new in ChatBranch](${SITE_URL}/chatbranch/updates): dated changelog
- [ChatBranch vs respond.io vs SleekFlow](${SITE_URL}/chatbranch/respond-io-sleekflow-alternative): how ChatBranch differs and when each fits
- [ChatBranch user manual](${CHATBRANCH_APP_URL}/help/manual): every feature step by step, troubleshooting, glossary
- [ChatBranch help centre](${CHATBRANCH_APP_URL}/help): help articles
- [ChatBranch app](${CHATBRANCH_APP_URL}): sign in

## Frequently asked questions

${CHATBRANCH_FAQS.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n")}

## Recent ChatBranch updates

${updates.map((u) => `- ${u.date}: ${u.title}. ${u.summary}`).join("\n")}

## Tumpanglah

Tumpanglah matches people going the same way in Peninsular Malaysia. A driver already making a trip posts it; riders book a seat and share the trip's running costs.

Key facts:
- Cost sharing, not e-hailing: each price is a rider's share of fuel, tolls and wear for their part of the trip, and the app refuses any price above that cap. Drivers can lower it, never raise it.
- Riders see trips on the same route or passing on the way, with the car, seats left and boot space; they can add bags.
- Safety on every booking: SOS button (dials 999, saves location, car and both people's details), share-my-trip link, live location around the trip, and a booking record both sides can open.
- Riders pay the driver directly in cash or by DuitNow; no service fee during the launch.
- Saved routes and regular rides send alerts by phone and email when a matching trip is posted; drivers can repeat trips and post return trips in one tap.
- English, Bahasa Melayu and Simplified Chinese. Web app: works in a phone browser and can be added to the Home Screen.
- Sending parcels with a driver is planned but not available yet.

- [Tumpanglah product page](${SITE_URL}/tumpanglah): how it works, safety, questions
- [Tumpanglah app](${TUMPANGLAH_APP_URL}): find or offer a ride

## Other

- [IoT System](${SITE_URL}/iot-system): ThingsBoard-based device monitoring for farms and businesses, dashboards, alerts, REST API and MQTT (coming soon)

## Contact

- Free demo: ${SITE_URL}/contact
- WhatsApp: ${ORG.whatsapp} (+60 11-3319 9692)
- Email: ${ORG.email}
- Address: ${Object.values(ORG.address).slice(0, 4).join(", ")}, Malaysia

## Optional

- [Terms & Conditions](${SITE_URL}/terms)
- [Privacy Policy](${SITE_URL}/privacy)
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
