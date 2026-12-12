type VideoEmbedProps = {
  youtubeId: string
  title: string
  caption?: string
}

// Iframe puro (o site é exportado sem JS do Next): carrega só perto da viewport
// e usa o domínio sem cookies do YouTube.
export function VideoEmbed({ youtubeId, title, caption }: VideoEmbedProps) {
  return (
    <figure className="video-embed">
      <div className="video-embed__frame">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?rel=0`}
          title={title}
          loading="lazy"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}
