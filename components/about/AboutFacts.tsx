import { siteConfig, telLink, waLink } from "@/lib/site-config";

/**
 * "At a glance" facts in plain text. Short, factual answers like these are what
 * Google AI Overviews, ChatGPT and other answer engines lift and cite.
 */
export default function AboutFacts() {
  const facts: { label: string; value: React.ReactNode }[] = [
    { label: "Business", value: `${siteConfig.brandName}, an electrical contractor` },
    { label: "Registration", value: `Registered with the Corporate Affairs Commission (CAC), ${siteConfig.cacNumber}` },
    { label: "CEO", value: `${siteConfig.ownerName}` },
    { label: "Based in", value: siteConfig.address },
    { label: "Areas served", value: "Ajah, Lekki and the wider Lagos area" },
    {
      label: "Services",
      value:
        "Electrical installation and house wiring, solar and inverter systems, wireless CCTV, interior lighting, earthing and lightning protection, automation, industrial conduit work and maintenance",
    },
    { label: "Clients", value: "Homes, offices, shops and industrial sites" },
    { label: "How quotes work", value: "Site inspection first, then an itemised written quote" },
    {
      label: "Contact",
      value: (
        <>
          <a href={telLink()}>{siteConfig.phoneDisplay}</a> (call or{" "}
          <a href={waLink()} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
          ), <a href={telLink(siteConfig.phone2Raw)}>{siteConfig.phone2Display}</a>,{" "}
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
        </>
      ),
    },
  ];

  return (
    <section className="section-padding bg-alt" aria-labelledby="about-facts-title">
      <div className="container about-facts">
        <h2 id="about-facts-title" className="section-title">
          {siteConfig.shortName} at a glance
        </h2>
        <dl className="about-facts-list">
          {facts.map((f) => (
            <div key={f.label} className="about-facts-row">
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
