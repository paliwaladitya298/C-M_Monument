import { useMemo, useState } from "react";
import GalleryCard from "../components/GalleryCard.jsx";
import PageSurface from "../components/PageSurface.jsx";
import SiteHeader from "../components/SiteHeader.jsx";
import { allMonuments, galleryFilters, initialMonuments } from "../data/monuments.js";

const completeGallery = [
  ...initialMonuments,
  ...allMonuments.filter(
    (monument) =>
      !initialMonuments.some((initial) => initial.image === monument.image),
  ),
];

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [expanded, setExpanded] = useState(false);

  const filteredMonuments = useMemo(
    () =>
      activeFilter === "All"
        ? completeGallery
        : completeGallery.filter((monument) => monument.category === activeFilter),
    [activeFilter],
  );
  const visibleMonuments = expanded
    ? filteredMonuments
    : filteredMonuments.slice(0, 4);

  const selectFilter = (filter) => {
    setActiveFilter(filter);
    setExpanded(false);
  };

  return (
    <PageSurface>
      <SiteHeader active="Gallery" />
      <main className="px-[66px] pt-[65px] max-[1099px]:px-[36px] max-[1099px]:pt-[22px] max-md:px-[20px] max-md:pt-[26px]">
        <div className="flex h-[18px] items-center gap-[20px] max-[1099px]:h-[16px] max-md:h-[15px] max-md:gap-[10px]">
          <p className="ml-[-4px] font-manrope text-[13px] font-extrabold leading-[18px] tracking-[3px] text-[var(--label)] max-[1099px]:ml-0 max-[1099px]:text-[12px] max-md:text-[11px] max-md:leading-[15px]">
            OUR GALLERY
          </p>
          <span className="h-[1px] w-[76px] bg-[#9AA8AD] max-[1099px]:w-[66px] max-md:w-[50px]" />
        </div>
        <h1 className="mt-[16px] font-manrope text-[49px] font-extrabold leading-[67px] tracking-[-1.6px] text-[var(--ink)] max-[1099px]:mt-[10px] max-[1099px]:text-[42px] max-[1099px]:leading-[57px] max-md:mt-[6px] max-md:text-[28px] max-md:leading-[38px]">
          Memorial Collection
        </h1>
        <p className="font-manrope text-[17px] font-medium leading-[23px] text-[var(--muted)] max-[1099px]:text-[16px] max-[1099px]:leading-[22px] max-md:mt-[8px] max-md:text-[14px] max-md:leading-[19px]">
          Explore our range of custom memorials and monuments.
        </p>

        <div className="mt-[24px] flex h-[44px] items-center justify-between max-[1099px]:mt-[19px] max-[1099px]:h-[38px] max-md:mt-[23px] max-md:h-[80px] max-md:items-start">
          <div className="flex h-full flex-wrap items-center gap-[12px] max-[1099px]:gap-[10px] max-md:ml-[7px] max-md:grid max-md:h-auto max-md:w-[318px] max-md:grid-cols-[58px_104px_126px] max-md:gap-x-[9px] max-md:gap-y-[12px]">
            {galleryFilters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => selectFilter(filter)}
                aria-pressed={activeFilter === filter}
                className={`h-[42px] whitespace-nowrap rounded-full border font-manrope text-[13px] font-semibold transition-colors max-[1099px]:h-[38px] max-[1099px]:text-[11px] max-md:h-[34px] max-md:w-full max-md:px-[4px] max-md:text-[10px] ${
                  activeFilter === filter
                    ? "border-[var(--slate-button)] bg-[var(--slate-button)] text-white"
                    : "border-[#D7E0E2] bg-white/80 text-[#34434A] hover:bg-[#F3F6F7]"
                } ${
                  filter === "All"
                    ? "w-[78px] max-[1099px]:w-[62px] max-md:col-start-1 max-md:w-[58px]"
                    : ""
                } ${
                  filter === "Bevel"
                    ? "w-[132px] max-[1099px]:w-[110px] max-md:col-start-2 max-md:w-[104px] max-md:translate-x-[5px]"
                    : ""
                } ${
                  filter === "Flat Markers"
                    ? "w-[132px] max-[1099px]:w-[112px] max-md:col-start-1 max-md:row-start-2 max-md:w-[114px]"
                    : ""
                } ${
                  filter === "Serp & Slant"
                    ? "w-[145px] max-[1099px]:w-[128px] max-md:col-start-3 max-md:row-start-1 max-md:w-[126px] max-md:translate-x-[5px]"
                    : ""
                } ${
                  filter === "Custom"
                    ? "w-[98px] max-[1099px]:w-[88px] max-md:col-start-2 max-md:row-start-2 max-md:w-[84px] max-md:translate-x-[57px]"
                    : ""
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <section
          aria-label={`${activeFilter} monument gallery`}
          className="mt-[28px] grid grid-cols-4 gap-x-[24px] gap-y-[22px] max-[1099px]:mt-[30px] max-[1099px]:grid-cols-2 max-[1099px]:gap-x-[24px] max-[1099px]:gap-y-[24px] max-md:mt-[40px] max-md:gap-x-[18px] max-md:gap-y-[8px]"
        >
          {visibleMonuments.map((monument) => (
            <GalleryCard
              key={monument.id}
              monument={monument}
              expanded={expanded}
            />
          ))}
        </section>

        <div className="relative mt-[21px] flex justify-center pb-[29px] max-[1099px]:mt-[30px] max-[1099px]:flex-col max-[1099px]:items-center max-[1099px]:pb-[18px] max-md:mt-[59px] max-md:pb-[24px]">
          <button
            type="button"
            onClick={() => setExpanded(true)}
            disabled={expanded}
            className="h-[50px] min-w-[190px] rounded-full bg-[var(--slate-button)] px-[30px] font-manrope text-[15px] font-bold text-white transition-colors hover:brightness-95 disabled:cursor-default disabled:opacity-90 max-[1099px]:h-[48px] max-[1099px]:text-[14px] max-md:h-[46px]"
          >
            {expanded ? "Showing All" : "See More"}
          </button>
        </div>

        <p className="pb-[28px] text-center font-manrope text-[14px] font-medium text-[var(--quiet-note)] max-md:hidden">
          Each memorial is individually crafted with care. Select a style above to
          explore more of our collection.
        </p>
        <p className="mt-[18px] pb-[28px] text-center font-manrope text-[13px] font-medium text-[var(--quiet-note)] min-[768px]:hidden">
          Designed with care. Made to last.
        </p>
      </main>
    </PageSurface>
  );
}
