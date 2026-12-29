import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, LegalSection } from "../components/legal-page";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Draft Terms & Conditions | Reita Learning Studio" },
      {
        name: "description",
        content:
          "Draft terms and conditions for Reita Learning Studio, provided for owner review and not yet approved.",
      },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Draft Terms & Conditions | Reita Learning Studio" },
      {
        property: "og:description",
        content:
          "Draft terms and conditions for owner review. This is not a final or legally approved document.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      summary="This draft sets out proposed terms for using the Reita Learning Studio website and educational services. It is provided for review and is not a final or legally approved document."
    >
      <LegalSection title="1. About these terms">
        <p>
          When finalised, these terms will govern the use of the Reita Learning Studio website and
          the educational services offered to parents and guardians for their children.
        </p>
        <p>
          Specific service information provided before a booking should be read together with these
          terms. This draft does not take effect as a final agreement.
        </p>
      </LegalSection>

      <LegalSection title="2. Educational services">
        <p>
          Reita Learning Studio provides online reading and literacy support for children aged 3–14.
          Services may include early literacy development, phonics, reading fluency, comprehension,
          vocabulary, spelling and personalised reading intervention.
        </p>
        <p>
          The lesson format, learning goals and service details should be discussed with the parent
          or guardian before lessons begin. Progress varies by child, and no particular reading
          level, grade or outcome is guaranteed.
        </p>
      </LegalSection>

      <LegalSection title="3. Parent and guardian responsibilities">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Provide accurate information about the child's learning needs and relevant
            circumstances.
          </li>
          <li>
            Make sure you have the authority to provide the child's information and arrange
            educational support.
          </li>
          <li>
            Provide a suitable learning environment and any supervision the child needs during
            online lessons.
          </li>
          <li>
            Tell us about changes that may affect lessons, communication or the child's learning
            support.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="4. Bookings and free assessments">
        <p>
          Parents first submit an assessment request through the website's WhatsApp or email links.
          Reita Learning Studio then contacts the parent to discuss and agree on a suitable date and
          time. A booking is confirmed only once both parties have agreed on the scheduled time;
          submitting a request does not automatically confirm a booking.
        </p>
        <p>
          The free reading assessment lasts 30 minutes and is tailored to the child's age, learning
          level and current reading ability. Depending on the child's level, it primarily covers
          phonics and letter sounds, reading comprehension, and writing, including spelling,
          sentence construction and general writing ability.
        </p>
        <p>
          The assessment identifies the child's current strengths, areas of difficulty and learning
          needs so that Reita Learning Studio can recommend the most appropriate learning support.
        </p>
      </LegalSection>

      <LegalSection title="5. Payments">
        <p>
          The service price, payment schedule, accepted payment method and what is included should
          be communicated to the parent before a paid booking is confirmed. Parents should make
          payments only through a method confirmed by Reita Learning Studio.
        </p>
        <p>
          This draft does not set prices, payment deadlines, deposits or refund amounts. Those
          details require owner confirmation and must be provided clearly before a parent pays.
        </p>
      </LegalSection>

      <LegalSection title="6. Cancellations and rescheduling">
        <p>
          If you need to cancel or reschedule a lesson or assessment, contact Reita Learning Studio
          as early as possible using the confirmed WhatsApp or email contact details.
        </p>
        <p>
          Any notice period, cancellation fee, credit, refund or rescheduling limit must be stated
          in the service information provided before booking. This draft does not set those details,
          and they require owner confirmation before publication.
        </p>
      </LegalSection>

      <LegalSection title="7. Appropriate use of the website">
        <p>
          You may use the website to learn about Reita Learning Studio and make genuine enquiries.
          You must not:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Attempt to disrupt the website or gain unauthorised access to non-public systems.</li>
          <li>
            Use the website to distribute malicious code, unlawful material or misleading
            information.
          </li>
          <li>Misrepresent yourself or submit information you have no right to share.</li>
          <li>Copy or reuse website content for commercial purposes without permission.</li>
        </ul>
      </LegalSection>

      <LegalSection title="8. Website content and intellectual property">
        <p>
          The website's text, branding and other original content may be viewed for personal,
          non-commercial use. No content may be presented as belonging to another business or
          reproduced for commercial use without permission.
        </p>
      </LegalSection>

      <LegalSection title="9. Third-party links and services">
        <p>
          The website provides links to services such as WhatsApp and email. When you use those
          services, their own terms and privacy policies also apply. Reita Learning Studio is not
          responsible for the independent operation of those third-party services.
        </p>
      </LegalSection>

      <LegalSection title="10. Changes and contact">
        <p>
          The final terms should include an effective date and explain how future changes will be
          communicated. Questions about services, bookings or these draft terms can be sent to{" "}
          <a
            href="mailto:ReitaLearningStudio@gmail.com"
            className="font-semibold text-forest underline"
          >
            ReitaLearningStudio@gmail.com
          </a>{" "}
          or WhatsApp{" "}
          <a
            href="https://wa.me/2347045928232"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-forest underline"
          >
            +234 704 5928 232
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection title="Owner review notes before publication">
        <ul className="list-disc space-y-2 pl-5">
          <li>Confirm prices, payment methods, payment deadlines and any deposit requirements.</li>
          <li>
            Confirm cancellation notice periods, rescheduling rules, credits and refund
            arrangements.
          </li>
          <li>
            Add the final effective date after the owner has reviewed and approved the document.
          </li>
        </ul>
      </LegalSection>
    </LegalPage>
  );
}
