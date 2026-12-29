import Image from 'next/image'

type PhotoProps = {
  src: string
  alt: string
  ratio?: 'r-16x9' | 'r-4x3' | 'r-3x4' | 'r-1x1' | 'r-5x4'
  priority?: boolean
  sizes?: string
  className?: string
}

export default function Photo({ src, alt, ratio, priority, sizes = '(max-width: 900px) 100vw, 50vw', className = '' }: PhotoProps) {
  return (
    <div className={`photo ${ratio ?? ''} ${className}`.trim()}>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} />
    </div>
  )
}
