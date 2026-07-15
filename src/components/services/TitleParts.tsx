import type { TitlePart } from '@/types'

interface TitlePartsProps {
  parts: TitlePart[]
}

/** Renderiza un título con fragmentos resaltados en degradado. */
export function TitleParts({ parts }: TitlePartsProps) {
  return (
    <>
      {parts.map((part, index) =>
        part.highlight ? (
          <span key={index} className="grad-text">
            {part.text}
          </span>
        ) : (
          <span key={index}>{part.text}</span>
        ),
      )}
    </>
  )
}
