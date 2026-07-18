import { ReleasePlate } from "@/components/ReleasePlate";
import { YouTubePlaylist } from "@/components/YouTubePlaylist";
import { publicCatalogue, publicRelease } from "@/data/catalog";

const youtubePlaylistId = "OLAK5uy_lB91SFO2HjzXAJzTMeVojraEBvbHcpbng";

export const metadata = { title: "Music", description: "Buy PdotO music and browse the official catalogue." };

export default function MusicPage({ searchParams }: { searchParams: { format?: string; available?: string } }) {
  const releases = publicCatalogue.filter((release) => {
    const formatMatch = !searchParams.format || searchParams.format === "all" || release.format === searchParams.format;
    const availableMatch = searchParams.available !== "true" || release.rightsState === "direct";
    return formatMatch && availableMatch;
  });

  return (
    <section className="px-4 py-14 md:px-8">
      <div className="mx-auto max-w-7xl">
        <p className="meta">Discography</p>
        <h1 className="mt-4 font-serif text-6xl md:text-8xl">Music Catalogue</h1>
        <p className="measure mt-5 text-stone">The official PdotO music store and release archive. Purchases are available only where rights are confirmed for direct sale.</p>
        <div className="mt-10">
          <YouTubePlaylist playlistId={youtubePlaylistId} />
        </div>
        <form className="mt-10 flex flex-wrap gap-3">
          <select name="format" defaultValue={searchParams.format || "all"} className="min-h-11 border border-deep bg-transparent px-3">
            <option value="all">All formats</option>
            <option value="single">Singles</option>
            <option value="ep">EPs</option>
            <option value="album">Albums</option>
            <option value="collaboration">Collaborations</option>
          </select>
          <label className="meta flex min-h-11 items-center gap-2 border border-deep px-3">
            <input type="checkbox" name="available" value="true" defaultChecked={searchParams.available === "true"} />
            Available for purchase
          </label>
          <button className="meta min-h-11 border border-deep bg-deep px-4 text-offwhite">Filter</button>
        </form>
        <div className="mt-12 grid gap-8">
          {releases.map((release) => <ReleasePlate key={release.slug} release={publicRelease(release)} />)}
        </div>
      </div>
    </section>
  );
}
