import { useState } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import ArrowButton from "../components/ArrowButton.jsx";
import { MessageField, TextField } from "../components/FormField.jsx";
import PageSurface from "../components/PageSurface.jsx";
import SiteHeader from "../components/SiteHeader.jsx";

const contactSets = {
  desktop: {
    phone: "(662) 257-0370",
    email: "cmmonuments@bellsouth.net",
    address: "60004 Dobbs Rd. Amory, Ms 38821",
  },
  compact: {
    phone: "+91 98765 43210",
    email: "info@cm-monument.com",
    address: "AB Road, Rau, Indore, Madhya Pradesh",
  },
};

function ContactDetails({ values, className = "" }) {
  const items = [
    { Icon: Phone, label: "Phone", value: values.phone, href: `tel:${values.phone.replace(/[^\d+]/g, "")}` },
    { Icon: Mail, label: "Email", value: values.email, href: `mailto:${values.email}` },
    { Icon: MapPin, label: "Address", value: values.address, href: `https://maps.google.com/?q=${encodeURIComponent(values.address)}` },
  ];

  return (
    <div className={className}>
      {items.map(({ Icon, label, value, href }) => (
        <div
          key={label}
          className="flex h-[34px] items-center gap-[15px] font-manrope text-[14px] font-semibold text-[var(--navy)] max-md:gap-[14px] max-md:text-[12px]"
        >
          <Icon
            aria-hidden="true"
            className="h-[20px] w-[20px] shrink-0 stroke-[1.8] text-[var(--slate-button)] max-md:h-[18px] max-md:w-[18px]"
          />
          <a
            href={href}
            target={label === "Address" ? "_blank" : undefined}
            rel={label === "Address" ? "noreferrer" : undefined}
            aria-label={`${label}: ${value}`}
            className="truncate hover:underline"
          >
            {value}
          </a>
        </div>
      ))}
    </div>
  );
}

export default function ContactPage() {
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  const update = (key) => (event) => {
    setValues((current) => ({ ...current, [key]: event.target.value }));
    setStatus("");
  };

  const submit = (event) => {
    event.preventDefault();
    setStatus("This preview does not send messages.");
  };

  return (
    <PageSurface>
      <SiteHeader active="Contact" />
      <main className="relative grid grid-cols-[497px_1px_620px] gap-x-[57px] px-[78px] pr-[84px] pt-[65px] max-[1099px]:grid-cols-[307px_1px_400px] max-[1099px]:gap-x-[27px] max-[1099px]:px-[36px] max-[1099px]:pt-[73px] max-md:block max-md:px-[20px] max-md:pt-[25px]">
        <section>
          <div className="relative flex h-[18px] items-center max-md:h-[15px]">
            <p className="font-manrope text-[13px] font-extrabold leading-[18px] tracking-[3px] text-[var(--label)] max-md:text-[11px] max-md:leading-[15px] max-md:tracking-[2.4px]">
              GET IN TOUCH
            </p>
            <span className="absolute left-[150px] top-[8px] h-[1px] w-[74px] bg-[#9AA8AD] max-[1099px]:left-[150px] max-md:hidden" />
          </div>
          <h1 className="mt-[13px] font-manrope text-[49px] font-extrabold leading-[67px] tracking-[-1.6px] text-[var(--ink)] max-[1099px]:text-[43px] max-[1099px]:leading-[59px] max-md:mt-[7px] max-md:text-[31px] max-md:leading-[42px]">
            Contact Us
          </h1>
          <p className="mt-[24px] max-w-[420px] font-manrope text-[16px] font-medium leading-[22px] text-[var(--muted)] max-[1099px]:max-w-[300px] max-[1099px]:text-[14px] max-[1099px]:leading-[19px] max-md:mt-[2px] max-md:max-w-[348px] max-md:text-[12px] max-md:leading-[16px]">
            We’re here to help you create a meaningful and lasting tribute for your
            loved one.
          </p>
          <ContactDetails
            values={contactSets.desktop}
            className="mt-[64px] hidden space-y-[38px] min-[1100px]:block"
          />
          <div className="hidden max-[1099px]:block">
            <ContactDetails
              values={contactSets.compact}
              className="mt-[64px] space-y-[33px] max-md:mt-[19px] max-md:space-y-[4px]"
            />
          </div>
        </section>

        <div className="mt-[5px] h-[500px] w-[1px] bg-[var(--line)] max-md:relative max-md:mt-[17px] max-md:h-[1px] max-md:w-full" />

        <section className="mt-[6px] max-md:mt-[21px]">
          <h2 className="font-manrope text-[23px] font-bold leading-[31px] text-[var(--ink)] max-md:text-[20px] max-md:leading-[27px]">
            Send us a message
          </h2>
          <form onSubmit={submit}>
            <div className="mt-[22px] max-[1099px]:mt-[21px] max-md:mt-[12px]">
              <TextField
                id="contactName"
                label="Your Name"
                placeholder="Your Name"
                value={values.name}
                onChange={update("name")}
                inputClassName="h-[50px] w-full rounded-[11px] border border-[var(--field-border)] bg-white px-[14px] font-manrope text-[13px] font-semibold text-[var(--field-text)] placeholder:text-[var(--field-text)] focus:border-[#9AA8AD] focus:outline-none max-[1099px]:h-[48px] max-md:h-[42px]"
              />
            </div>
            <div className="mt-[15px] max-md:mt-[8px]">
              <TextField
                id="contactEmail"
                label="Email Address"
                placeholder="Email Address"
                type="email"
                value={values.email}
                onChange={update("email")}
                inputClassName="h-[50px] w-full rounded-[11px] border border-[var(--field-border)] bg-white px-[14px] font-manrope text-[13px] font-semibold text-[var(--field-text)] placeholder:text-[var(--field-text)] focus:border-[#9AA8AD] focus:outline-none max-[1099px]:h-[48px] max-md:h-[42px]"
              />
            </div>
            <MessageField
              id="contactMessage"
              label="Your Message"
              placeholder="Your Message"
              value={values.message}
              onChange={update("message")}
              className="mt-[13px] max-md:mt-[10px]"
              fieldClassName="h-[156px] w-full resize-y rounded-[11px] border border-[var(--field-border)] bg-white px-[14px] py-[14px] font-manrope text-[13px] font-medium text-[var(--field-text)] placeholder:text-[var(--field-hint)] focus:border-[#9AA8AD] focus:outline-none max-[1099px]:h-[155px] max-md:h-[120px]"
            />
            <ArrowButton
              type="submit"
              variant="slate"
              className="mt-[22px] h-[50px] w-[210px] text-[14px] max-[1099px]:mt-[16px] max-[1099px]:h-[48px] max-[1099px]:w-[200px] max-md:mt-[16px] max-md:h-[50px] max-md:w-[210px]"
            >
              Send Message
            </ArrowButton>
          </form>
          <p
            role="status"
            aria-live="polite"
            className="mt-[20px] font-manrope text-[12px] font-medium leading-[16px] text-[var(--subtle)] max-[1099px]:mt-[20px] max-[1099px]:text-[11px] max-md:mt-[17px]"
          >
            {status || "We’ll get back to you as soon as possible."}
          </p>
        </section>
      </main>
    </PageSurface>
  );
}
