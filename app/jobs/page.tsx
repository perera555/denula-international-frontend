import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { InlineAds } from "@/components/Ads";
import GridSkeleton from "@/components/Skeleton";
import { EmptyState, Grid, ListingCard, PageHeader, Section, enquireHref } from "@/components/ui";
import { getList } from "@/lib/api";
import { date, imageUrl } from "@/lib/format";
import type { Vacancy } from "@/lib/types";

export const metadata: Metadata = { title: "Overseas Jobs" };

function salary(job: Vacancy) {
  const fmt = (value: unknown) => Number(value).toLocaleString("en-US", { maximumFractionDigits: 0 });
  if (job.salaryMin == null && job.salaryMax == null) return "Salary on request";
  const range = [job.salaryMin, job.salaryMax].filter((v) => v != null).map(fmt).join(" – ");
  return `${job.salaryCurrency} ${range} / ${job.salaryPeriod}`;
}

async function Vacancies() {
  const { data, ok } = await getList<Vacancy>("/api/jobs/vacancies?pageSize=30&view=public");
  if (data.length == 0) return <EmptyState what="vacancies" ok={ok} />;
  return (
    <Grid>
      {data.map((job) => (
        <ListingCard
          key={job.id}
          image={imageUrl(job.images[0])}
          badge={job.featured ? "★ Featured" : job.category}
          title={job.title}
          subtitle={`${job.city ? `${job.city}, ` : ""}${job.country}`}
          body={job.description}
          meta={[
            `${job.positions} position${job.positions == 1 ? "" : "s"}`,
            ...(job.deadline ? [`Apply by ${date(job.deadline)}`] : []),
            ...job.benefits.slice(0, 2),
          ]}
          priceText={salary(job)}
          href={enquireHref("TRAVEL", `Job application: ${job.title} (${job.reference})`, "JOB_VACANCY", job.id)}
        />
      ))}
    </Grid>
  );
}

export default function JobsPage() {
  return (
    <>
      <PageHeader image="jobs"
        eyebrow="Foreign employment"
        title={<>Your career, <span className="text-metal">worldwide</span></>}
        intro="Licensed recruitment for verified employers in the Middle East, Europe and Asia — with visa, medical, and ticketing support all the way."
      >
        <Link href="/stories" className="btn-3d btn-gold">Read success stories</Link>
      </PageHeader>
      <Section>
        <Suspense fallback={<GridSkeleton />}>
          <Vacancies />
        </Suspense>
      </Section>
      <Section className="mt-24">
        <Suspense fallback={null}>
          <InlineAds />
        </Suspense>
      </Section>
    </>
  );
}
