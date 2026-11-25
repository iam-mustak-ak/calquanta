import { CalculationMethod } from "@/components/tools/CalculationMethod";
import Link from "next/link";
import { BusinessDaysCalculator } from "@/components/calculators/BusinessDaysCalculator";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { ToolBreadcrumbs } from "@/components/tools/ToolBreadcrumbs";
import { generateToolPageJsonLd, getBaseSeoTags } from "@/data/seo";
import { toolsData } from "@/data/tools";

const path = "/tools/business-days-calculator";
const tool = toolsData.find((entry) => entry.href === path);
export const metadata = getBaseSeoTags(tool);

export default function BusinessDaysPage() {
    return (
        <div className="cq-page">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateToolPageJsonLd(tool)) }} />
            <Header />
            <main className="flex-1">
                <ToolBreadcrumbs path={path} title="Business Days Calculator" />
                <BusinessDaysCalculator />
                <CalculationMethod path="/tools/business-days-calculator" />
                <section className="cq-content space-y-4">
                    <h2 className="cq-heading">How to count working days between dates</h2>
                    <p>
                        A business day is a Monday through Friday under the selected calendar. Count mode includes both dates by default. Each boundary toggle controls whether that date can count. A one-day range counts as one business day when both boundaries are included and the date is a working day.
                    </p>
                    <h2 className="cq-heading">Example with an observed federal holiday</h2>
                    <p>
                        From Friday, July 2 to Tuesday, July 6, 2027, there are three weekdays including both dates. With U.S. federal holidays excluded, there are two business days because Independence Day is observed on Monday, July 5. Adding one business day to July 2 with holidays excluded lands on July 6.
                    </p>
                    <p>
                        The holiday option models recurring nationwide U.S. federal holidays for a standard Monday–Friday schedule from 2021 through 2099. Local holidays, Inauguration Day, one-off closures and future changes to holiday rules are outside this calendar. See the <a className="text-brand underline" href="https://www.opm.gov/policy-data-oversight/pay-leave/federal-holidays/">U.S. Office of Personnel Management holiday schedule</a>.
                    </p>
                    <p>
                        Use the <Link className="text-brand underline" href="/tools/date-calculator">Date Calculator</Link> to add calendar days, or <Link className="text-brand underline" href="/tools/date-duration-calculator">Days Between Dates</Link> to measure a calendar interval.
                    </p>
                </section>
                <RelatedTools currentPath={path} />
            </main>
            <Footer />
        </div>
    );
}
