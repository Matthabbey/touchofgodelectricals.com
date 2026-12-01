import { jsonLdString } from "@/lib/schema";

/** Renders one or more JSON-LD blocks. Data comes from our own typed config, not user input. */
export default function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(data) }} />;
}
