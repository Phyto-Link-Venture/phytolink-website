import ProductVideos, { type ProductVideo } from "@/components/ProductVideos";

/** "See it in action" marketing videos for ChatBranch, in /public/videos/chatbranch/. */
export const CHATBRANCH_VIDEO_DIR = "/videos/chatbranch";

export const showcaseVideos: ProductVideo[] = [
  {
    file: "hero-16x9.mp4",
    poster: "hero-16x9.jpg",
    title: "ChatBranch in 45 seconds",
    caption: "Every channel in one inbox, with an AI that answers for you.",
    orientation: "landscape",
  },
  {
    file: "short-ai-9x16.mp4",
    poster: "short-ai-9x16.jpg",
    title: "The AI that answers customers",
    caption: "Persona, knowledge and review before sending.",
    orientation: "portrait",
  },
  {
    file: "short-groups-9x16.mp4",
    poster: "short-groups-9x16.jpg",
    title: "Group chats",
    caption: "WhatsApp, Telegram and LINE groups in the shared inbox.",
    orientation: "portrait",
  },
  {
    file: "short-journeys-9x16.mp4",
    poster: "short-journeys-9x16.jpg",
    title: "Journeys",
    caption: "Follow-ups, reminders and hand-overs on autopilot.",
    orientation: "portrait",
  },
  {
    file: "short-claude-9x16.mp4",
    poster: "short-claude-9x16.jpg",
    title: "Hands-free with Claude",
    caption: "Ask about your inboxes and reply by voice, through the ChatBranch connector.",
    orientation: "portrait",
  },
];

export default function VideoShowcase() {
  return (
    <ProductVideos
      dir={CHATBRANCH_VIDEO_DIR}
      videos={showcaseVideos}
      subtitle="A quick look at how ChatBranch handles real customer conversations."
    />
  );
}
