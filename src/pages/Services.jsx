import ArrowButton from "../components/ArrowButton.jsx";
import PageSurface from "../components/PageSurface.jsx";
import ServiceCard from "../components/ServiceCard.jsx";
import SiteHeader from "../components/SiteHeader.jsx";
import { services } from "../data/services.js";

export default function ServicesPage() {
  return (
    <PageSurface>
      <SiteHeader active="Services" />
      <main className="grid grid-cols-[450px_1fr] gap-[38px] px-[82px] pt-[77px] max-[1099px]:block max-[1099px]:px-[36px] max-[1099px]:pt-[16px] max-md:px-[20px] max-md:pt-[24px]">
        <section>
          <div className="relative flex h-[18px] items-center">
            <p className="font-manrope text-[13px] font-extrabold leading-[18px] tracking-[3px] text-[var(--label)] max-md:text-[11px] max-md:tracking-[2.4px]">
              OUR SERVICES
            </p>
            <span className="absolute left-[135px] top-[8px] h-[1px] w-[74px] bg-[#9AA8AD] max-md:hidden" />
          </div>
          <h1 className="mt-[36px] font-manrope text-[48px] font-extrabold leading-[0.99] tracking-[-1.6px] text-[var(--ink)] max-[1099px]:mt-[6px] max-[1099px]:text-[38px] max-[1099px]:leading-[38px] max-md:mt-[9px] max-md:text-[27px] max-md:leading-[26px]">
            <span className="hidden min-[1100px]:block">
              Complete
              <br />
              Memorial Solutions
            </span>
            <span className="hidden md:max-[1099px]:block">
              Complete Memorial Solutions
            </span>
            <span className="block md:hidden">
              Complete Memorial
              <br />
              Solutions
            </span>
          </h1>
          <p className="mt-[36px] max-w-[430px] font-manrope text-[17px] font-medium leading-[24.65px] text-[var(--muted)] max-[1099px]:mt-[22px] max-[1099px]:max-w-[750px] max-[1099px]:text-[15px] max-[1099px]:leading-[22px] max-md:mt-[22px] max-md:text-[13px] max-md:leading-[18px]">
            From custom design to final installation, we provide end-to-end
            memorial services with dedication and care.
          </p>
          <ArrowButton
            onClick={() =>
              document
                .getElementById("service-list")
                ?.scrollIntoView({ behavior: "smooth", block: "start" })
            }
            className="mt-[36px] h-[54px] w-[230px] rounded-[27px] text-[15px] max-[1099px]:mt-[15px] max-[1099px]:h-[48px] max-[1099px]:w-[210px] max-md:hidden"
          >
            Explore Services
          </ArrowButton>
        </section>

        <section
          id="service-list"
          aria-label="Memorial services"
          className="mt-[18px] grid grid-cols-2 gap-x-[24px] gap-y-[33px] max-[1099px]:mx-[9px] max-[1099px]:mt-[87px] max-[1099px]:grid-cols-[372px_372px] max-[1099px]:gap-x-[21px] max-[1099px]:gap-y-[32px] max-md:mx-0 max-md:mt-[28px] max-md:grid-cols-2 max-md:gap-x-[20px] max-md:gap-y-[16px]"
        >
          {services.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </section>

      </main>
    </PageSurface>
  );
}
