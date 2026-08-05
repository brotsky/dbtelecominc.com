import { PAGE_HTML_TOP, PAGE_HTML_FOOTER } from "./content";
import ConsultationSection from "@/components/ConsultationSection";
import Interactions from "@/components/Interactions";

// The wrappers use display:contents so the extracted markup keeps the exact
// same box tree it had when the page was one HTML string.
const PASSTHROUGH = { display: "contents" } as const;

export default function Home() {
  return (
    <>
      <main id="top">
        <div style={PASSTHROUGH} dangerouslySetInnerHTML={{ __html: PAGE_HTML_TOP }} />
        <ConsultationSection />
        <div style={PASSTHROUGH} dangerouslySetInnerHTML={{ __html: PAGE_HTML_FOOTER }} />
      </main>
      <Interactions />
    </>
  );
}
