import { Layers, Pencil, Settings, Truck } from "lucide-react";

const icons = {
  pencil: Pencil,
  layers: Layers,
  settings: Settings,
  truck: Truck,
};

export default function ServiceCard({ service }) {
  const Icon = icons[service.icon];

  return (
    <article className="relative h-[210px] overflow-hidden rounded-[19px] bg-white px-[24px] pt-[22px] shadow-[0_8px_20px_rgba(24,38,46,0.09)] max-[1099px]:h-[224px] max-md:h-[190px] max-md:px-[14px] max-md:pt-[20px]">
      <div className="relative z-10 max-w-[190px] max-md:max-w-[145px]">
        <Icon aria-hidden="true" className="h-[31px] w-[31px] stroke-[1.7] text-[var(--ink)] max-md:h-[22px] max-md:w-[22px]" />
        <h2 className="mt-[15px] font-manrope text-[18px] font-bold leading-[25px] text-[var(--ink)] max-md:mt-0 max-md:text-[11px] max-md:leading-[15px]">
          {service.title}
        </h2>
        <p className="mt-[8px] font-manrope text-[13px] font-medium leading-[18px] text-[var(--muted)] max-md:mt-[8px] max-md:max-w-[78px] max-md:text-[10px] max-md:leading-[14px]">
          <span className="max-md:hidden">{service.description}</span>
          <span className="hidden max-md:inline">{service.mobileDescription}</span>
        </p>
      </div>
      <img
        src={service.image}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute bottom-0 right-0 h-[198px] w-[146px] object-contain max-[1099px]:h-[212px] max-md:h-[92px] max-md:w-[80px]"
      />
    </article>
  );
}
