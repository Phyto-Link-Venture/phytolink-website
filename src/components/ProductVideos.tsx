import fs from "node:fs";
import path from "node:path";

/**
 * Marketing videos for a product, shared by the ChatBranch page, the
 * Tumpanglah page and the home page.
 *
 * Files live in /public/videos/<product>/. Each video renders only when its
 * .mp4 exists (the poster is optional), and the whole section renders nothing
 * when no video is present, so a missing file never breaks the build. Files are
 * checked when the page is built, so rebuild after adding videos.
 */

export type Orientation = "landscape" | "portrait";

export interface ProductVideo {
  file: string; // .mp4 file name inside the product's video folder
  poster: string; // .jpg file name inside the same folder
  title: string;
  caption: string;
  orientation: Orientation;
}

function publicFileExists(dir: string, name: string): boolean {
  try {
    return fs.existsSync(path.join(process.cwd(), "public", dir, name));
  } catch {
    return false;
  }
}

// Prefer a same-named .webp next to the .jpg poster (about half the bytes);
// fall back to the .jpg so dropping in only a .jpg keeps working.
function posterUrl(dir: string, jpg: string): string | undefined {
  const webp = jpg.replace(/\.jpe?g$/i, ".webp");
  if (webp !== jpg && publicFileExists(dir, webp)) return `${dir}/${webp}`;
  return publicFileExists(dir, jpg) ? `${dir}/${jpg}` : undefined;
}

function VideoPlayer({ dir, video, className }: { dir: string; video: ProductVideo; className: string }) {
  return (
    <video
      controls
      playsInline
      preload="none"
      poster={posterUrl(dir, video.poster)}
      className={`${className} bg-gray-900 object-cover`}
      aria-label={video.title}
    >
      <source src={`${dir}/${video.file}`} type="video/mp4" />
    </video>
  );
}

/** Videos whose .mp4 is present, in the given order. */
export function availableVideos(dir: string, videos: ProductVideo[]): ProductVideo[] {
  return videos.filter((v) => publicFileExists(dir, v.file));
}

/** A row of 9:16 shorts (and an optional 16:9 hero above them). No section wrapper. */
export function VideoGrid({
  dir,
  videos,
  maxShorts = 4,
  showHero = true,
  dark = true,
}: {
  dir: string;
  videos: ProductVideo[];
  maxShorts?: number;
  showHero?: boolean;
  dark?: boolean;
}) {
  const available = availableVideos(dir, videos);
  if (available.length === 0) return null;
  const hero = showHero ? available.find((v) => v.orientation === "landscape") : undefined;
  const shorts = available.filter((v) => v.orientation === "portrait").slice(0, maxShorts);
  const titleClass = dark ? "text-white" : "text-gray-900";
  const captionClass = dark ? "text-gray-400" : "text-gray-600";

  return (
    <>
      {hero && (
        <figure className="max-w-5xl mx-auto mb-12">
          <VideoPlayer dir={dir} video={hero} className="w-full aspect-video rounded-2xl shadow-2xl" />
          <figcaption className={`mt-4 text-center ${captionClass}`}>
            <span className={`font-semibold ${titleClass}`}>{hero.title}</span>: {hero.caption}
          </figcaption>
        </figure>
      )}

      {shorts.length > 0 && (
        <div className="flex flex-wrap justify-center gap-6 sm:gap-8">
          {shorts.map((video) => (
            <figure
              key={video.file}
              className="w-full max-w-[300px] sm:w-[calc(50%-1rem)] lg:w-[calc(25%-1.5rem)] sm:max-w-[260px]"
            >
              <VideoPlayer dir={dir} video={video} className="w-full aspect-[9/16] rounded-2xl shadow-xl" />
              <figcaption className="mt-3 text-center">
                <span className={`block font-semibold ${titleClass}`}>{video.title}</span>
                <span className={`block text-sm ${captionClass}`}>{video.caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </>
  );
}

/** A full "See it in action" section on a dark background. */
export default function ProductVideos({
  id = "see-it-in-action",
  dir,
  videos,
  title = "See It in Action",
  subtitle,
  note,
}: {
  id?: string;
  dir: string;
  videos: ProductVideo[];
  title?: string;
  subtitle: string;
  note?: string;
}) {
  if (availableVideos(dir, videos).length === 0) return null;

  return (
    <section id={id} className="py-20 bg-gray-900 text-white scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{title}</h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">{subtitle}</p>
        </div>
        <VideoGrid dir={dir} videos={videos} />
        {note && <p className="mt-10 text-center text-sm text-gray-400">{note}</p>}
      </div>
    </section>
  );
}
