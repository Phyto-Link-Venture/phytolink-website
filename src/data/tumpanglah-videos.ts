import type { ProductVideo } from "@/components/ProductVideos";

/** Tumpanglah promo videos in /public/videos/tumpanglah/ (made from the app's own screens). */
export const TUMPANGLAH_VIDEO_DIR = "/videos/tumpanglah";

export const tumpanglahVideos: ProductVideo[] = [
  {
    file: "01-cny-ipoh-en-zh-vo.mp4",
    poster: "01-cny-ipoh-en-zh.jpg",
    title: "Home for CNY",
    caption: "KL to Ipoh, sharing the cost of the drive. English and 中文.",
    orientation: "portrait",
  },
  {
    file: "02-raya-kotabharu-bm-vo.mp4",
    poster: "02-raya-kotabharu-bm.jpg",
    title: "Balik kampung for Raya",
    caption: "KL to Kota Bharu, and an alert when a ride turns up. Bahasa Melayu.",
    orientation: "portrait",
  },
  {
    file: "03-driver-empty-seats-en-vo.mp4",
    poster: "03-driver-empty-seats-en.jpg",
    title: "Driving with empty seats?",
    caption: "Post your trip and get a fair, capped cost share.",
    orientation: "portrait",
  },
  {
    file: "04-safety-bm-en-vo.mp4",
    poster: "04-safety-bm-en.jpg",
    title: "Ride with peace of mind",
    caption: "SOS, share my trip and a booking record for both sides.",
    orientation: "portrait",
  },
];
