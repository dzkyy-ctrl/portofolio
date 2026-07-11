import type { ImageLoaderProps } from "next/image"

export default function basePathLoader({ src }: ImageLoaderProps) {
  return `/portofolio${src}`
}
