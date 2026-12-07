import LegalPageShell from "@/components/LegalPageShell";

export const metadata = {
  title: "Disclaimer | Loan Vidhi",
  description:
    "Important legal disclaimer regarding the use of Loan Vidhi (www.loanvidhi.com), warranties, and limitation of liability.",
};

export default function DisclaimerPage() {
  return (
    <LegalPageShell
      title="Disclaimer"
      subtitle="Important disclosures regarding website availability, warranties, and liability for Loan Vidhi."
      activeHref="/disclaimer"
    >
      <h2 className="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight">
        Disclaimer
      </h2>
      <p>
        The User expressly agree that the use of the website is at the user&apos;s sole risk. The
        Website, service, content, user account and any third party content are provided by{" "}
        LoanVidhi on an &quot;as is&quot; and &quot;as available&quot; basis
        without any representation or warranty of any kind, express, implied, statutory or otherwise
        including the implied warranties of title, non-infringement, accuracy, suitability,
        reliability, timelines, completeness, safety, performance, merchantability or fitness for a
        particular purpose permitted by applicable Indian law. Without prejudice to the forgoing
        paragraph, LoanVidhi does not warrant that :
      </p>
      <ul className="list-disc pl-6 space-y-2 text-slate-700">
        <li>i. The website or the services will be uninterrupted, timely, secure or error-free,</li>
        <li>ii. This Website will be constantly available, or available at all;</li>
        <li>
          iii. The information on this Website is complete, true, accurate or non-misleading,
        </li>
        <li>iv. Any errors or defects in the website or services will be corrected.</li>
      </ul>
      <p>
        No advice or information, whether oral or written, obtained by you from{" "}
        LoanVidhi or through the website / content or from use of the services
        shall create any warranty not expressly stated in these Terms of Use
      </p>
      <p>
        You expressly understand and agree that, to the maximum extent permitted by applicable law{" "}
        LoanVidhi will not be liable to You in any way or in relation to the
        Contents of, or unauthorised use of your account or account information in connection with
        the Website or any services, either with or without your knowledge.{" "}
        LoanVidhi does not warrant that this site; nor makes any representations
        regarding the quality, accuracy or completeness of any data, information, Contents, materials
        or services included on or otherwise made available to You through the Website; their
        servers; or electronic communication sent from Us are free of viruses or other harmful
        components.
      </p>
      <p>
        LoanVidhi shall not be responsible for the delay, or inability to use the
        website or related functionalities, the provision of or failure to provide functionalities,
        or for any information, software, products, functionalities and related graphics obtained
        through the website or otherwise arising out of the use of website, whether based on
        contract, tort, negligence, strict liability.
      </p>
    </LegalPageShell>
  );
}
