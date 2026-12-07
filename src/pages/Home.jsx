import ArrowButton from "../components/ArrowButton.jsx";
import PageSurface from "../components/PageSurface.jsx";
import SiteHeader from "../components/SiteHeader.jsx";

const heroImage = "/assets/memorial-cross-feature-soft.png";
const heroImageAlt = "A memorial cross set in a peaceful garden";

export default function HomePage() {
  return (
    <PageSurface>
      <div className="pointer-events-none absolute right-0 top-[78px] h-[450px] w-[470px] bg-[radial-gradient(ellipse_at_center,#DDE5E6_0%,#EEF2F300_100%)] opacity-[0.62] max-[1099px]:right-[49px] max-[1099px]:top-[555px] max-[1099px]:h-[430px] max-[1099px]:w-[440px] max-md:right-[32px] max-md:top-[427px] max-md:h-[300px] max-md:w-[326px]" />
      <SiteHeader active="Home" />

      <main>
        <section className="relative w-full max-w-none min-h-[calc(100dvh-80px)] px-[53px] pt-[98px]  max-[1099px]:px-[48px] max-[1099px]:pt-[92px] max-md:px-[24px] max-md:pt-[47px] max-[1099px]:flex max-[1099px]:flex-col max-[1099px]:min-h-[calc(100dvh-72px)] max-md:min-h-[calc(100dvh-60px)]">
          <div className="relative z-10 ml-[60px] max-w-[635px] max-[1099px]:max-w-none max-md:ml-0">
            <p className="font-manrope text-[14px] font-extrabold leading-[31px] tracking-[3.2px] text-[var(--label)] max-[1099px]:leading-[22px] max-md:leading-[22px]">
              CUSTOM MEMORIALS
            </p>
            <h1 className="mt-[22px] font-manrope text-[57px] font-extrabold leading-[58px] tracking-[-2.2px] text-[var(--ink)] max-[1099px]:mt-[11px] max-[1099px]:text-[44px] max-[1099px]:leading-[48.5px] max-md:mt-[26px] max-md:text-[32px] max-md:leading-[35.5px]">
              <span className="block whitespace-nowrap">Timeless Monuments</span>
              <span className="block whitespace-nowrap">
                <span>for Lasting</span>{" "}
                <span className="font-bold text-[#7F8D93]">Memories.</span>
              </span>
            </h1>
            <p className="mt-[45px] max-w-[543px] font-manrope text-[20px] font-medium leading-[29px] text-[var(--body)] max-[1099px]:mt-[21px] max-[1099px]:max-w-[700px] max-[1099px]:text-[18px] max-[1099px]:leading-[24px] max-md:mt-[25px] max-md:max-w-[342px] max-md:text-[14px] max-md:leading-[18px]">
              High-quality, custom-crafted memorials that honour lives and preserve
              legacies. Thoughtfully designed with exceptional craftsmanship and
              care, creating lasting tributes to cherished memories.
            </p>
            <div className="mt-[53px] -ml-[12px] flex h-[60px] w-[458px] items-center gap-[23px] max-[1099px]:mt-[45px] max-[1099px]:ml-0 max-md:mt-[48px] max-md:-ml-[8px] max-md:h-[52px] max-md:w-[342px] max-md:gap-[12px]">
              <ArrowButton
                to="/gallery"
                radius="soft"
                className="h-[60px] w-[255px] shrink-0 text-[14px] shadow-[0_5px_12px_rgba(23,38,42,0.14)] max-md:h-[52px] max-md:w-[198px] max-md:gap-[7px] max-md:text-[14px]"
              >
                Explore Memorials
              </ArrowButton>
              <ArrowButton
                to="/services"
                variant="light"
                arrow={false}
                radius="soft"
                className="h-[60px] w-[180px] shrink-0 text-[14px] max-md:h-[52px] max-md:w-[132px] max-md:text-[14px]"
              >
                Our Services
              </ArrowButton>
            </div>
          </div>

         <div className="absolute right-[-40px] bottom-[-55px] hidden h-[calc(100dvh-40px)] w-[57vw] min-[1100px]:block">
         <img
  src={heroImage}
  alt={heroImageAlt}
  className="block h-full w-full object-cover object-right-bottom"
  style={{
    maskImage: "linear-gradient(to right, transparent 0%, black 20%)",
    WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 20%)"
  }}
/>
        </div>
          <div className="relative left-1/2 -translate-x-1/2 mt-[36px] hidden flex-1 w-screen max-w-none max-[1099px]:flex max-md:hidden">
        <img
  src={heroImage}
  alt={heroImageAlt}
  className="absolute inset-0 h-full w-full object-cover object-bottom"
  style={{
    maskImage: "linear-gradient(to bottom, transparent 0%, black 20%)",
    WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 20%)"
  }}
/>
            </div>
          <div className="relative left-1/2 -translate-x-1/2 mt-[40px] hidden flex-1 min-h-[280px] w-screen max-w-none max-md:flex">
         <img
  src={heroImage}
  alt={heroImageAlt}
  className="absolute inset-0 h-full w-full object-cover object-bottom"
  style={{
    maskImage: "linear-gradient(to bottom, transparent 0%, black 15%)",
    WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 15%)"
  }}
/>
        </div>
        </section>
      </main>
    </PageSurface>
  );
}
