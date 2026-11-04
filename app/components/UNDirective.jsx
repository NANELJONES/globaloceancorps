import React from 'react'
import Image from 'next/image'

const UNDirective = () => {
  return (
    <div id="un-directive" className="flex flex-col gap-6 py-4 md:sticky md:top-24 scroll-mt-24">
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight">
        A UN Decade of Ocean Science for Sustainable Development Programme
      </h2>
      <Image
        src="/Upscaled Logo.png"
        alt="Global Ocean Corps"
        width={1254}
        height={1254}
        sizes="(min-width: 768px) 50vw, 100vw"
        className="w-full h-auto object-contain"
        priority
      />
    </div>
  )
}

export default UNDirective
