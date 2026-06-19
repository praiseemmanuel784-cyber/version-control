import Image from "next/image"

export function ThreadMedia({ src }: { src: string }) {
  return (
    <div className="mt-3 overflow-hidden rounded-xl border border-border-subtle">
      <Image
        src={src}
        alt="Post image"
        width={600}
        height={400}
        className="max-h-[400px] w-full object-cover"
        unoptimized
      />
    </div>
  )
}
