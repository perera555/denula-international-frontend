import type { Metadata } from "next";
import Leadership from "@/components/Leadership";
import { PageHeader } from "@/components/ui";
import { COMPANY } from "@/lib/company";

export const metadata: Metadata = { title: "Directors & Team" };

export default function TeamPage() {
  return (
    <>
      <PageHeader
        image="about"
        eyebrow="Directors & team"
        title={<>The people who <span className="text-metal">lead Denula</span></>}
        intro={`${COMPANY.name} is led by its directors from our head office at ${COMPANY.address}, with a dedicated team in every division.`}
      />
      <Leadership />
    </>
  );
}
