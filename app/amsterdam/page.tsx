"use client";

import Image from "next/image";
import { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

export default function Home() {
  const photos = [
    { src: "/photos/bali.jpg", alt: "Bali sunset" },
    { src: "/photos/norway.jpg", alt: "Norwegian fjords" },
    { src: "/photos/japan.jpg", alt: "Tokyo streets" },
    { src: "/photos/iceland.jpg", alt: "Iceland waterfall" },
  ];

  const [index, setIndex] = useState(-1);

  return (
    <main className="min-h-screen bg-gray-100 flex flex-col items-center p-8">
      <h1 className="text-3xl font-bold mb-8">Amsterdam</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {photos.map((photo, i) => (
          <div
            key={i}
            className="relative w-80 h-60 rounded-2xl overflow-hidden shadow-lg cursor-pointer"
            onClick={() => setIndex(i)}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              className="object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
        ))}
      </div>

      <Lightbox
        open={index >= 0}
        index={index}
        close={() => setIndex(-1)}
        slides={photos.map((p) => ({ src: p.src }))}
      />
    </main>
  );
}
