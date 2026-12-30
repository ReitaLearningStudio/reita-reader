import { createFileRoute } from "@tanstack/react-router";
import { SectionHeading } from "@/components/brand";
import { ClassOptions } from "@/components/class-options";
import { EnrolmentSteps } from "@/components/enrolment-steps";
import { PageHero, PageShell } from "@/components/page-shell";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/classes")({
  head: () =>
    pageHead(
      "/classes",
      "Online Reading Classes for Ages 3–20 | Reita Learning Studio",
      "Compare One-on-One Reading Classes and Small Group Reading Classes for ages 3–14, and Upper Reading Classes for learners aged 15–20.",
    ),
  component: ClassesPage,
});

const COMPARISON = [
  { label: "Age group", solo: "3–14 years", club: "3–14 years, grouped by reading level" },
  { label: "Who is in the class", solo: "Just your child", club: "3–4 children" },
  {
    label: "How lessons are planned",
    solo: "Around your child's level, needs, pace and goals",
    club: "Around the reading level of the group",
  },
  {
    label: "A good fit if your child",
    solo: "Needs focused, individual support",
    club: "Enjoys learning and taking part with others",
  },
  { label: "Where", solo: "Live online", club: "Live online" },
  { label: "First step", solo: "Free assessment", club: "Free assessment" },
];

function ClassesPage() {
  return (
    <PageShell>
      <PageHero
        title="Reading classes that fit your child"
        text="One-on-One Reading Classes and Small Group Reading Classes for ages 3–14. Upper Reading Classes for ages 15–20."
        photo="online-teacher"
        alt="A girl with braids listening to her teacher on a laptop during a live lesson"
      />

      <section className="bg-neutral pt-14 pb-16 sm:pt-20 sm:pb-24">
        <div className="container-px mx-auto max-w-7xl">
          <SectionHeading title="Choose how your child learns" />
          <ClassOptions />
        </div>
      </section>

      <section className="container-px mx-auto max-w-7xl py-16 sm:py-24">
        <SectionHeading title="One-on-one or group?">
          <p>You don't need to decide alone. We recommend the best fit after the assessment.</p>
        </SectionHeading>
        <table className="mt-10 block w-full text-left text-navy md:table md:table-fixed">
          <thead className="max-md:sr-only">
            <tr className="border-b-2 border-navy">
              <td className="w-1/4" />
              <th scope="col" className="px-6 py-4 font-display text-2xl font-medium">
                One-on-one
              </th>
              <th scope="col" className="px-6 py-4 font-display text-2xl font-medium">
                Small Group Reading Classes
              </th>
            </tr>
          </thead>
          <tbody className="max-md:block">
            {COMPARISON.map((row) => (
              <tr
                key={row.label}
                className="border-b border-rule max-md:grid max-md:grid-cols-2 max-md:gap-x-5 max-md:py-4"
              >
                <th
                  scope="row"
                  className="py-5 pr-4 font-semibold max-md:col-span-2 max-md:py-1 max-md:text-lg"
                >
                  {row.label}
                </th>
                {[
                  { name: "One-on-one", value: row.solo },
                  { name: "Small Group Reading Classes", value: row.club },
                ].map((cell) => (
                  <td key={cell.name} className="py-5 leading-snug text-body max-md:py-1 md:px-6">
                    <span aria-hidden className="mb-0.5 block text-sm font-semibold md:hidden">
                      {cell.name}
                    </span>
                    {cell.value}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <EnrolmentSteps />
    </PageShell>
  );
}
