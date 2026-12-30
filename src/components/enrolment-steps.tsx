import { SectionHeading } from "@/components/brand";

const STEPS = [
  { title: "Book", text: "Message us on WhatsApp to request a free reading assessment." },
  { title: "Assess", text: "We spend 30 minutes finding out how your child reads now." },
  { title: "Match", text: "We recommend One-on-One Reading Classes, Small Group Reading Classes or Upper Reading Classes, according to age and reading needs." },
  { title: "Read", text: "Lessons begin online, with a progress report every month." },
];

/* The enrolment journey, identical wherever it appears. */
export function EnrolmentSteps() {
  return (
    <section id="enrolment" className="bg-neutral py-16 sm:py-24">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading title="How to enrol, from any country" />
        <ol className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, index) => (
            <li key={step.title} className="border-t-2 border-navy pt-5">
              <h3 className="text-2xl text-navy">
                {index + 1}. {step.title}
              </h3>
              <p className="mt-2 leading-relaxed text-body">{step.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-10 max-w-2xl leading-relaxed text-body">
          Sending a message does not confirm an appointment. We contact you to agree a date and time
          that suits you.
        </p>
      </div>
    </section>
  );
}
