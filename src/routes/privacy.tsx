import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, LegalSection } from "../components/legal-page";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Draft Privacy Policy | Reita Learning Studio" },
      {
        name: "description",
        content:
          "Draft privacy policy for Reita Learning Studio, provided for owner review and not yet approved.",
      },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Draft Privacy Policy | Reita Learning Studio" },
      {
        property: "og:description",
        content:
          "Draft privacy policy for owner review. This is not a final or legally approved document.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PrivacyPolicyPage,
});

function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      summary="This draft explains how Reita Learning Studio may collect, use and protect information from parents and website visitors. It is provided for review and is not a final or legally approved policy."
    >
      <LegalSection title="1. Information we collect">
        <p>
          The information described below may be collected when a parent contacts us, arranges
          educational support or uses this website.
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong className="text-foreground">Parent contact details:</strong> your name, email
            address, WhatsApp or telephone number, and the contents of your messages.
          </li>
          <li>
            <strong className="text-foreground">Children's learning information:</strong> your
            child's age, reading or literacy needs, learning goals, assessment information and
            progress notes that you provide or that arise during educational support.
          </li>
          <li>
            <strong className="text-foreground">Website information:</strong> technical and usage
            information described in the visitor analytics section below.
          </li>
        </ul>
        <p>
          Please provide only information that is relevant to your enquiry or your child's learning
          support.
        </p>
      </LegalSection>

      <LegalSection title="2. How we collect information">
        <p>
          We may collect information directly from parents through email, WhatsApp, conversations
          and booking or assessment arrangements. Learning information may also be recorded during
          lessons or other educational support.
        </p>
        <p>
          Some website information is collected automatically through hosting and visitor analytics
          when you visit the site.
        </p>
      </LegalSection>

      <LegalSection title="3. How we use information">
        <ul className="list-disc space-y-2 pl-5">
          <li>To respond to enquiries and communicate with parents.</li>
          <li>To arrange bookings and provide agreed educational services.</li>
          <li>To understand a child's learning needs and personalise literacy instruction.</li>
          <li>To keep appropriate learning and progress records.</li>
          <li>To operate, protect and improve the website and our services.</li>
        </ul>
      </LegalSection>

      <LegalSection title="4. Storage, protection and retention">
        <p>
          Parent messages may be kept in the email or WhatsApp accounts used by Reita Learning
          Studio. Children's learning information should be kept only in the teaching or
          administrative records used to provide the service, with access limited to people who need
          it for those purposes.
        </p>
        <p>
          Information should be retained only for as long as needed to provide services, maintain
          appropriate records, respond to enquiries and resolve disputes. The owner must confirm the
          actual storage systems, safeguards and retention periods before this policy is finalised.
        </p>
      </LegalSection>

      <LegalSection title="5. Third-party services">
        <p>
          When you contact us through WhatsApp or email, your message and contact details are sent
          through the relevant communication provider. That provider's own privacy terms also apply.
        </p>
        <p>
          The website uses Netlify for hosting and Google Fonts for font delivery. These providers
          receive the technical requests needed to deliver the website and its fonts. Their own
          privacy terms apply, and this draft does not make additional claims about their retention
          practices.
        </p>
        <p>
          Children's learning information should not be shared with unrelated third parties unless
          it is needed to provide an agreed service, is required by law, or the parent has given
          permission.
        </p>
      </LegalSection>

      <LegalSection title="6. Lovable visitor analytics">
        <p>
          Lovable's visitor analytics uses no cookies, stores nothing on the visitor's device,
          doesn't keep IP addresses and doesn't identify visitors.
        </p>
        <p>
          Lovable collects this data for us.{" "}
          <a
            href="https://lovable.dev/privacy"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-forest underline"
          >
            Lovable's privacy policy
          </a>{" "}
          explains how it handles it.
        </p>
        <p>
          It records the pages visited, where visitors came from, their country, browser, operating
          system and device type, how long they stay, how fast pages load, errors, and which buttons
          and links visitors click.
        </p>
        <p>Detailed data is kept for 90 days and daily summaries for a year.</p>
        <p>
          We record clicks and other actions for every visitor, unless your browser sends a Global
          Privacy Control signal.
        </p>
        <p>
          We count basic visit statistics for every visitor: pages visited, time on page, page speed
          and errors. This uses no cookies and doesn't identify you.
        </p>
      </LegalSection>

      <LegalSection title="7. Hosting cookie">
        <p>
          Our hosting provider sets one strictly necessary cookie. It makes sure every page you load
          comes from the same version of the site. It holds no information about you and expires
          within 7 days.
        </p>
      </LegalSection>

      <LegalSection title="8. Children's privacy">
        <p>
          Parents or guardians should provide children's information and make privacy requests on
          their behalf. This website does not ask children to create accounts or submit their own
          information.
        </p>
      </LegalSection>

      <LegalSection title="9. Access, correction and deletion requests">
        <p>
          Parents may request access to, correction of or deletion of their information or their
          child's learning information by contacting Reita Learning Studio. We may need to confirm
          that the request comes from the parent or guardian before completing it.
        </p>
        <p>
          Some information may need to be retained where necessary for legitimate service records or
          legal reasons. The final policy should explain any specific retention obligations that
          apply.
        </p>
      </LegalSection>

      <LegalSection title="10. Privacy contact">
        <p>
          For privacy questions or requests, email{" "}
          <a
            href="mailto:ReitaLearningStudio@gmail.com"
            className="font-semibold text-forest underline"
          >
            ReitaLearningStudio@gmail.com
          </a>{" "}
          or contact Reita Learning Studio on WhatsApp at{" "}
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
          <li>
            Confirm the systems used to store parent messages, assessments and learning records.
          </li>
          <li>Confirm the safeguards and retention periods for each type of information.</li>
          <li>
            Confirm whether any additional service providers receive parent or children's
            information.
          </li>
          <li>
            Add the final effective date after the owner has reviewed and approved the document.
          </li>
        </ul>
      </LegalSection>
    </LegalPage>
  );
}
