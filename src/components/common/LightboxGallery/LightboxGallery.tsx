"use client";

import { useState } from "react";
import Image from "next/image";
import Lightbox from "yet-another-react-lightbox";

import "yet-another-react-lightbox/styles.css";

type GalleryImage = {
  src: string;
  alt: string;
};

type Props = {
  images: GalleryImage[];
};

export default function LightboxGallery({ images }: Props) {
  const [index, setIndex] = useState(-1);

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((image, i) => (
          <button
            key={image.src}
            onClick={() => setIndex(i)}
            className="overflow-hidden rounded-3xl"
          >
            <Image
              src={image.src}
              alt={image.alt}
              width={700}
              height={500}
              className="aspect-[4/3] w-full object-cover transition duration-300 hover:scale-105"
            />
          </button>
        ))}
      </div>

      <Lightbox
        open={index >= 0}
        close={() => setIndex(-1)}
        index={index}
        slides={images}
      />
    </>
  );
}