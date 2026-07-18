export function YouTubePlaylist({ playlistId, title = "PdotO YouTube playlist" }: { playlistId: string; title?: string }) {
  return (
    <div className="border-y border-deep py-6">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="meta">Listen</p>
          <h2 className="mt-2 font-serif text-4xl md:text-5xl">YouTube Playlist</h2>
        </div>
        <a className="meta min-h-11 border border-deep px-4 py-3" href={`https://www.youtube.com/playlist?list=${playlistId}`}>
          Open on YouTube
        </a>
      </div>
      <div className="aspect-video w-full overflow-hidden border border-deep bg-deep">
        <iframe
          className="h-full w-full"
          src={`https://www.youtube.com/embed/videoseries?list=${playlistId}`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    </div>
  );
}
