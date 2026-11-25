import Link from "next/link";
import {
  CalculatorCallout,
  GuideArticle,
  GuideTable,
  getGuideMetadata,
} from "@/components/tools/GuideArticle";

const slug = "mbps-vs-mb-per-second-download-time";
export const metadata = getGuideMetadata(slug);

const TOC = [
    {
        id: "mbps-is-12-5-mb-s-before-overhead",
        label: "100 Mbps is 12.5 MB/s before overhead"
    },
    {
        id: "the-formula-file-bits-divided-by-bits-per-second",
        label: "The formula: file bits divided by bits per second"
    },
    {
        id: "why-1-gib-takes-about-85-9-seconds-instead",
        label: "Why 1 GiB takes about 85.9 seconds instead"
    },
    {
        id: "how-the-calquanta-file-size-inputs-work",
        label: "How the CalQuanta file-size inputs work"
    },
    {
        id: "why-an-actual-download-can-take-longer",
        label: "Why an actual download can take longer"
    }
];

export default function Page() {
  return (
    <GuideArticle slug={slug} toc={TOC}>
      <section>
        <h2 id="mbps-is-12-5-mb-s-before-overhead">100 Mbps is 12.5 MB/s before overhead</h2>
        <p>
          The lowercase <strong>b</strong> in Mbps means bits. The uppercase{" "}
          <strong>B</strong> in MB/s means bytes. There are eight bits in a
          byte, so a 100-megabit-per-second connection has an ideal decimal
          transfer rate of 12.5 megabytes per second: 100 divided by eight.
        </p>
        <p>
          Mixing these units can make a download estimate eight times too
          optimistic or pessimistic. Before comparing a connection-speed label
          with a download application&apos;s display, check both the letter case
          and whether the application uses decimal or binary units.
        </p>
      </section>
      <CalculatorCallout
        href="/tools/bandwidth-calculator"
        label="Estimate a file transfer time"
      >
        Enter a file size and connection speed in the bandwidth calculator.
        Check the file-size convention described below when comparing the result
        with a storage label.
      </CalculatorCallout>
      <section>
        <h2 id="the-formula-file-bits-divided-by-bits-per-second">The formula: file bits divided by bits per second</h2>
        <p>
          For a decimal 1 GB file, the size is 1,000,000,000 bytes. Multiply by
          eight to get 8,000,000,000 bits. At 100,000,000 bits per second, the
          ideal time is 80 seconds. Equivalently, divide 1,000 MB by 12.5 MB/s.
        </p>
        <GuideTable
          caption="Ideal times for decimal file sizes, ignoring transfer overhead"
          headers={["File size", "At 25 Mbps", "At 100 Mbps", "At 1,000 Mbps"]}
          rows={[
            ["100 MB", "32 seconds", "8 seconds", "0.8 seconds"],
            ["1 GB", "320 seconds", "80 seconds", "8 seconds"],
            ["10 GB", "3,200 seconds", "800 seconds", "80 seconds"],
          ]}
        />
        <p>
          At the same sustained speed, doubling the file size doubles the ideal
          time. Doubling the sustained speed halves it. These comparisons are
          useful for checking whether a result has the right scale before
          considering real-network conditions.
        </p>
      </section>
      <section>
        <h2 id="why-1-gib-takes-about-85-9-seconds-instead">Why 1 GiB takes about 85.9 seconds instead</h2>
        <p>
          Binary sizes use powers of 1,024. One gibibyte, written GiB, contains
          1,073,741,824 bytes. At 100 Mbps, its ideal transfer time is
          85.89934592 seconds. It is a larger file than a decimal 1 GB file,
          even though software sometimes labels both with GB.
        </p>
        <p>
          <a href="https://physics.nist.gov/cuu/Units/binary.html">
            NIST&apos;s binary-prefix reference
          </a>{" "}
          distinguishes decimal mega and giga from binary mebi and gibi. The
          numerical difference is a unit convention, not lost bandwidth.
        </p>
        <GuideTable
          caption="Unit check for a 100 Mbps link"
          headers={[
            "Quantity",
            "Decimal interpretation",
            "Binary interpretation",
          ]}
          rows={[
            ["Byte rate", "12.5 MB/s", "About 11.92 MiB/s"],
            [
              "One file-size unit",
              "1 GB = 1,000,000,000 bytes",
              "1 GiB = 1,073,741,824 bytes",
            ],
            ["Ideal time for that file", "80 seconds", "About 85.9 seconds"],
          ]}
        />
      </section>
      <section>
        <h2 id="how-the-calquanta-file-size-inputs-work">How the CalQuanta file-size inputs work</h2>
        <p>
          Connection-speed inputs use decimal multiples: 1 Mbps is 1,000,000
          bits per second. The current file-size options labeled KB, MB, and GB
          use powers of 1,024. In other words, selecting a file size of 1 GB in
          this tool models a GiB-sized file.
        </p>
        <p>
          To reproduce the 85.9-second model, choose file size 1 GB and speed
          100 Mbps; the rounded display is about 1 minute 26 seconds. To model
          an exact decimal 1 GB file, enter approximately 0.9313225746 in the
          tool&apos;s GB field with the same speed. That represents
          1,000,000,000 bytes and produces about 80 seconds. Stating the unit
          convention makes the two calculations consistent.
        </p>
      </section>
      <section>
        <h2 id="why-an-actual-download-can-take-longer">Why an actual download can take longer</h2>
        <p>
          The table assumes a constant useful transfer rate for the entire file.
          Real transfers may share capacity with other activity, pause,
          negotiate a connection, or be limited by the sending service, local
          network, or storage. A connection&apos;s advertised rate is not a
          measurement of the sustained speed of one particular download.
        </p>
        <p>
          For a planning scenario, replace the headline rate with a sustained
          rate you have actually observed under similar conditions. For example,
          at 60 Mbps, an exact decimal 1 GB file has an ideal time of
          approximately 133.3 seconds. That is a changed input to the same
          formula, not a separate conversion rule.
        </p>
        <h3>Does upload use a different formula?</h3>
        <p>
          No. Use the upload rate available for the transfer rather than
          substituting the download rate. The same size-divided-by-rate
          calculation applies.
        </p>
        <p>
          For more unit examples, see the{" "}
          <Link href="/blog/understanding-bandwidth-internet-speed-guide">
            bandwidth and internet speed guide
          </Link>
          , or try the{" "}
          <Link href="/tools/bandwidth-calculator">
            download-time calculator
          </Link>{" "}
          with a different file size.
        </p>
      </section>
    </GuideArticle>
  );
}
