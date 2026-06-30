interface ImageTextSectionProps {
  heading: string;
  body: string;
  imageSrc: string;
  imageAlt: string;
  imageSide: "left" | "right";
}

/**
 * Generic two-column section: an image on one side, heading + paragraph
 * on the other. Used for both the "Improve overall gastrointestinal
 * health" block and the "Prebiotics" block, just with imageSide flipped.
 */
export default function ImageTextSection({
  heading,
  body,
  imageSrc,
  imageAlt,
  imageSide,
}: ImageTextSectionProps) {
  const image = (
    <div className="rounded-xl overflow-hidden">
      <img src={imageSrc} alt={imageAlt} className="w-full h-full object-cover aspect-square" />
    </div>
  );

  const text = (
    <div className="flex flex-col justify-center">
      <h2 className="text-3xl font-bold text-gray-900 leading-snug">{heading}</h2>
      <p className="text-sm text-gray-500 mt-4 leading-relaxed">{body}</p>
    </div>
  );

  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {imageSide === "left" ? (
          <>
            {image}
            {text}
          </>
        ) : (
          <>
            {text}
            {image}
          </>
        )}
      </div>
    </section>
  );
}
