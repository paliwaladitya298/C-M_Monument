import PageSurface from "../components/PageSurface.jsx";
import SiteHeader from "../components/SiteHeader.jsx";

const story = [
  "Established in 1995 in Amory, Mississippi, C&M Monuments is a Christian-based, brick-and-mortar company founded on honesty, integrity, compassion, and fair treatment. We specialize in creating high-quality, affordable monuments and personalized memorials that honor the lives and preserve the memories of loved ones.",
  "From initial design and material selection to in-house sandblast carving, artistic etching, and local installation, we handle every step with care and attention to detail. Our experienced craftsmanship and direct sourcing allow us to offer exceptional quality at competitive prices.",
  "With decades of experience and nationwide shipping across the United States, we are dedicated to helping families create meaningful and lasting tributes. Whether you prefer a simple memorial or an elaborate custom monument, we work closely with you to design something that reflects your loved one's legacy while respecting your budget.",
];

export default function AboutPage() {
  return (
    <PageSurface>
      <div className="pointer-events-none absolute right-[38px] top-[159px] h-[430px] w-[480px] bg-[radial-gradient(ellipse_at_center,#DDE5E6_0%,#EEF2F300_100%)] opacity-[0.28] max-md:right-[24px] max-md:top-[414px] max-md:h-[350px] max-md:w-[342px]" />
      <SiteHeader active="About" />

      <main className="relative mx-auto grid max-w-[1394px] grid-cols-[655px_1fr] gap-[78px] pt-[70px] max-[1099px]:block max-[1099px]:pt-[104px] max-md:pt-[33px]">
        <div className="relative h-[520px] max-[1099px]:h-[402px] max-md:h-[241px]">
          <div className="absolute left-[12px] top-[337px] h-[215px] w-[283px] rounded-[16px] bg-[var(--slate-button)] opacity-[0.82] max-[1099px]:left-[78px] max-[1099px]:top-[260px] max-[1099px]:h-[185px] max-[1099px]:w-[255px] max-md:left-[10px] max-md:top-[148px] max-md:h-[125px] max-md:w-[180px]" />
          <div className="absolute left-[638px] top-[109px] h-[270px] w-[49px] rounded-r-[16px] bg-[#CCCCCC] max-[1099px]:left-[721px] max-[1099px]:top-[34px] max-md:left-[357px] max-md:top-[20px] max-md:h-[128px] max-md:w-[26px]" />
          <img
            src="/assets/artisan-stone-photo.png"
            alt="A monument craftsman carefully carving a stone memorial"
            className="absolute left-[62px] top-[71px] h-[440px] w-[576px] rounded-[18px] border border-white object-contain shadow-[0_8px_20px_rgba(23,38,42,0.14)] max-[1099px]:left-[148px] max-[1099px]:top-0 max-[1099px]:h-[402px] max-[1099px]:w-[573px] max-md:left-[42px] max-md:top-0 max-md:h-[241px] max-md:w-[315px]"
          />
        </div>

        <section className="relative pt-0 max-[1099px]:mt-[86px] max-[1099px]:px-[48px] max-md:mt-[45px] max-md:px-[18px]">
          <div className="flex h-[18px] items-center gap-[28px] max-md:gap-[3px]">
            <p className="ml-[15px] font-manrope text-[14px] font-extrabold leading-[18px] tracking-[3.2px] text-[var(--label)] max-[1099px]:ml-0 max-[1099px]:text-[13px] max-[1099px]:tracking-[2.4px] max-md:text-[13px]">
              ABOUT US
            </p>
            <span className="h-[1px] w-[74px] bg-[#CED7DA] max-md:w-[70px]" />
          </div>
          <h1 className="mt-[17px] font-manrope text-[52px] font-extrabold leading-[0.98] tracking-[-1.6px] text-[var(--ink)] max-[1099px]:mt-[14px] max-[1099px]:text-[40px] max-[1099px]:leading-[1.03] max-md:mt-[9px] max-md:text-[34px] max-md:leading-[1]">
            A Legacy of
            <br />
            Craftsmanship
          </h1>
          <div className="mt-[30px] max-w-[626px] space-y-[12px] font-manrope text-[15px] font-medium leading-[1.45] text-[var(--body)] max-[1099px]:mt-[27px] max-[1099px]:max-w-[738px] max-[1099px]:text-[15px] max-[1099px]:leading-[1.48] max-md:mt-[17px] max-md:max-w-[342px] max-md:space-y-[10px] max-md:text-[14px] max-md:leading-[1.45]">
            {story.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>
      </main>
    </PageSurface>
  );
}
