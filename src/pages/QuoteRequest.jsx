import { useState } from "react";
import ArrowButton from "../components/ArrowButton.jsx";
import { SelectField, TextField } from "../components/FormField.jsx";
import PageSurface from "../components/PageSurface.jsx";
import SiteHeader from "../components/SiteHeader.jsx";

const memorialTypes = [
  "Upright Monument",
  "Flat Marker",
  "Bevel",
  "Slant",
  "Custom Memorial",
];
const materials = [
  "Georgia Gray",
  "India Black",
  "Dakota Mahogany",
  "Carolina Mahogany",
  "Morning Rose",
];

export default function QuoteRequestPage() {
  const [values, setValues] = useState({
    memorialType: "",
    materialPreference: "",
    name: "",
    phone: "",
    email: "",
  });
  const [status, setStatus] = useState("");

  const update = (key) => (event) => {
    setValues((current) => ({ ...current, [key]: event.target.value }));
    setStatus("");
  };

  const submit = (event) => {
    event.preventDefault();
    setStatus("This preview does not send quote requests.");
  };

  return (
    <PageSurface>
      <SiteHeader />
      <main className="grid grid-cols-[370px_1fr] gap-[70px] px-[72px] pr-[64px] pt-[57px] max-[1099px]:grid-cols-[260px_1fr] max-[1099px]:gap-[24px] max-[1099px]:pl-[46px] max-[1099px]:pr-[34px] max-[1099px]:pt-[79px] max-md:block max-md:px-[20px] max-md:pt-[10px]">
        <div className="relative mt-[5px] h-[482px] w-[370px] max-[1099px]:mt-[33px] max-[1099px]:h-[390px] max-[1099px]:w-[260px] max-md:mx-auto max-md:mt-0 max-md:h-[296px] max-md:w-[230px]">
          <div className="absolute left-[-39px] top-[37px] h-[482px] w-[370px] rounded-[24px] bg-[var(--image-backdrop)] max-[1099px]:left-[-34px] max-[1099px]:top-[26px] max-[1099px]:h-[390px] max-[1099px]:w-[260px] max-md:hidden" />
          <img
            src="/assets/service-assets/quote-cross-white-background.png"
            alt="A white granite cross memorial"
            className="relative z-10 h-full w-full rounded-[22px] object-contain max-md:rounded-[20px]"
          />
        </div>

        <section className="min-w-0 max-md:mt-[16px]">
          <p className="font-manrope text-[13px] font-extrabold leading-[18px] tracking-[3px] text-[var(--label)] max-md:text-[11px] max-md:leading-[15px] max-md:tracking-[2.4px]">
            REQUEST A QUOTE
          </p>
          <h1 className="mt-[11px] font-manrope text-[43px] font-extrabold leading-[59px] tracking-[-1.6px] text-[var(--ink)] max-[1099px]:text-[34px] max-[1099px]:leading-[46px] max-md:mt-[8px] max-md:text-[27px] max-md:leading-[37px]">
            Get a Custom Quote
          </h1>
          <p className="mt-[1px] font-manrope text-[15px] font-medium leading-[20px] text-[var(--muted)] max-[1099px]:text-[13px] max-[1099px]:leading-[18px] max-md:mt-[6px] max-md:text-[12px] max-md:leading-[16px]">
            Tell us about your memorial needs and we’ll provide a personalized
            quote.
          </p>

          <form onSubmit={submit}>
            <div className="mt-[36px] grid grid-cols-2 gap-x-[28px] gap-y-[14px] max-[1099px]:mt-[38px] max-[1099px]:grid-cols-[200px_200px] max-[1099px]:gap-x-[42px] max-[1099px]:gap-y-[12px] max-md:mt-[14px] max-md:grid-cols-1 max-md:gap-y-[8px]">
              <SelectField
                id="memorialType"
                label="Memorial Type"
                value={values.memorialType}
                onChange={update("memorialType")}
                options={memorialTypes}
              />
              <SelectField
                id="materialPreference"
                label="Material Preference"
                value={values.materialPreference}
                onChange={update("materialPreference")}
                options={materials}
              />
              <TextField
                id="quoteName"
                label="Your Name"
                placeholder="Your Name"
                value={values.name}
                onChange={update("name")}
              />
              <TextField
                id="quotePhone"
                label="Phone Number"
                placeholder="Phone Number"
                type="tel"
                value={values.phone}
                onChange={update("phone")}
              />
              <TextField
                id="quoteEmail"
                label="Email Address"
                placeholder="Email Address"
                type="email"
                value={values.email}
                onChange={update("email")}
                className="col-span-2 max-md:col-span-1"
              />
            </div>
            <ArrowButton
              type="submit"
              className="mt-[28px] h-[50px] w-[220px] text-[14px] max-[1099px]:mt-[22px] max-[1099px]:h-[48px] max-[1099px]:w-[200px] max-md:mx-auto max-md:mt-[20px] max-md:flex max-md:h-[48px] max-md:w-[226px]"
            >
              Request Quote
            </ArrowButton>
          </form>

          <p
            role="status"
            aria-live="polite"
            className="ml-[2px] mt-[20px] font-manrope text-[12px] font-medium leading-[16px] text-[var(--subtle)] max-[1099px]:mt-[20px] max-[1099px]:text-[11px] max-md:ml-0 max-md:mt-[16px] max-md:text-center"
          >
            {status || (
              <>
                <span className="max-md:hidden">
                  A member of our team will be in touch to help you choose the right
                  memorial.
                </span>
                <span className="hidden max-md:inline">
                  We’ll follow up to discuss the details with you.
                </span>
              </>
            )}
          </p>
        </section>
      </main>
    </PageSurface>
  );
}
