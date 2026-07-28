import { PAGE_HTML } from "./content";
import Interactions from "@/components/Interactions";

export default function Home() {
  return (
    <>
      <main id="top" dangerouslySetInnerHTML={{ __html: PAGE_HTML }} />
      <Interactions />
    </>
  );
}
