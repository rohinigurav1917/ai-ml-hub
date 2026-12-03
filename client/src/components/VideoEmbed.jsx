export default function VideoEmbed({ youtubeId, title }) {
  return (
    <div className="relative w-full aspect-video rounded-lg overflow-hidden border border-slate-700 bg-black">
      <iframe
        className="absolute inset-0 w-full h-full"
        src={`https://www.youtube.com/embed/${youtubeId}`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
}