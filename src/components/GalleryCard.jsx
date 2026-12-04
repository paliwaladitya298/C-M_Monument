export default function GalleryCard({ monument, expanded = false }) {
  return (
    <article className="min-w-0 pb-[19px] max-md:pb-[27px]">
      <div
        className={`gallery-image-frame relative flex items-center justify-center ${
          expanded ? "gallery-image-frame-expanded" : ""
        }`}
      >
        <img
          src={monument.image}
          alt={monument.name}
          loading="lazy"
          className="monument-image max-h-full max-w-full object-contain"
        />
      </div>
      <h2 className="mt-[9px] font-manrope text-[17px] font-bold leading-[23px] text-[var(--ink)] max-[1099px]:text-[16px] max-md:mt-[8px] max-md:text-[14px] max-md:leading-[18px]">
        {monument.name}
      </h2>
      <p className="mt-[9px] font-manrope text-[10px] font-bold leading-[14px] tracking-[0.04em] text-[#748187] max-[1099px]:mt-[7px] max-[1099px]:text-[9px] max-md:mt-[7px] max-md:leading-[12px]">
        {monument.material}
      </p>
    </article>
  );
}
