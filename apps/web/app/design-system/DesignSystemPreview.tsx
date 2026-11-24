"use client";

import { useState } from "react";
import { Badge } from "@workspace/ui/components/cq/badge";
import { CqButton } from "@workspace/ui/components/cq/button";
import { Callout } from "@workspace/ui/components/cq/callout";
import {
    Card,
    CardBody,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
    cardLinkClassName,
} from "@workspace/ui/components/cq/card";
import { Checkbox, FormField, NumberInput, RadioGroup, Select, TextArea, TextInput } from "@workspace/ui/components/cq/form";
import { Container, Section } from "@workspace/ui/components/cq/layout";
import { ResultCard, ResultValue, StatList } from "@workspace/ui/components/cq/result";
import { Eyebrow, Heading, Text } from "@workspace/ui/components/cq/typography";
import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { EmptyState, LoadingState } from "@/components/layout/States";

/** PageHeader renders the page's <h1>; the preview shows the same layout without a second h1. */
function PageHeaderPreview() {
    return (
        <div className="flex flex-col gap-4 bg-cq-bg-subtle p-8">
            <Eyebrow>Finance</Eyebrow>
            <p className="text-cq-h1 text-cq-text">PageHeader title</p>
            <Text size="lg" tone="muted">
                Short description of what the page helps you do.
            </Text>
            <div className="flex gap-3">
                <CqButton>Primary action</CqButton>
                <CqButton variant="secondary">Secondary</CqButton>
            </div>
        </div>
    );
}

const colors = [
    ["navy", "--cq-navy", "13.13:1"],
    ["blue", "--cq-blue", "6.77:1"],
    ["blue-hover", "--cq-blue-hover", "8.82:1"],
    ["blue-subtle", "--cq-blue-subtle", "surface"],
    ["teal", "--cq-teal", "decorative"],
    ["teal-strong", "--cq-teal-strong", "5.63:1"],
    ["bg", "--cq-bg", "surface"],
    ["bg-subtle", "--cq-bg-subtle", "surface"],
    ["bg-muted", "--cq-bg-muted", "surface"],
    ["text", "--cq-text", "16.27:1"],
    ["text-muted", "--cq-text-muted", "5.48:1"],
    ["border", "--cq-border", "divider"],
    ["border-strong", "--cq-border-strong", "3.06:1 UI"],
    ["success", "--cq-success", "5.02:1"],
    ["warning", "--cq-warning", "5.02:1"],
    ["error", "--cq-error", "6.57:1"],
] as const;

const typeScale = [
    ["text-cq-display", "Display"],
    ["text-cq-h1", "Heading 1"],
    ["text-cq-h2", "Heading 2"],
    ["text-cq-h3", "Heading 3"],
    ["text-cq-body-lg", "Body large"],
    ["text-cq-body", "Body"],
    ["text-cq-small", "Small"],
    ["text-cq-label", "Label"],
    ["text-cq-caption", "Caption / metadata"],
] as const;

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

/** Small working example: standard amortizing payment, to exercise the form and result primitives. */
function DemoCalculator() {
    const [amount, setAmount] = useState("25000");
    const [rate, setRate] = useState("7");
    const [term, setTerm] = useState<"36" | "60" | "72">("60");
    const [showSchedule, setShowSchedule] = useState(false);

    const principal = Number(amount);
    const annualRate = Number(rate);
    const amountError = amount.trim() === "" || !Number.isFinite(principal) || principal <= 0 ? "Enter a loan amount greater than 0." : undefined;
    const rateError = rate.trim() === "" || !Number.isFinite(annualRate) || annualRate < 0 || annualRate > 50 ? "Enter a rate between 0 and 50." : undefined;
    const months = Number(term);
    const r = annualRate / 100 / 12;
    const payment = amountError || rateError ? null : r === 0 ? principal / months : (principal * r) / (1 - Math.pow(1 + r, -months));

    return (
        <div className="grid gap-6 lg:grid-cols-[1fr_minmax(0,22rem)]">
            <Card padding="lg">
                <CardHeader>
                    <CardTitle as="h3">Loan details</CardTitle>
                    <CardDescription>Inputs update the result automatically.</CardDescription>
                </CardHeader>
                <CardBody className="gap-5">
                    <FormField label="Loan amount ($)" hint="The amount you borrow." error={amountError} required>
                        <NumberInput prefix="$" value={amount} min={0} onChange={(e) => setAmount(e.target.value)} />
                    </FormField>
                    <FormField label="Interest rate (% per year)" error={rateError} required>
                        <NumberInput suffix="%" value={rate} min={0} max={50} onChange={(e) => setRate(e.target.value)} />
                    </FormField>
                    <RadioGroup
                        legend="Loan term"
                        name="demo-term"
                        appearance="segmented"
                        value={term}
                        onValueChange={setTerm}
                        options={[
                            { value: "36", label: "36 mo" },
                            { value: "60", label: "60 mo" },
                            { value: "72", label: "72 mo" },
                        ]}
                    />
                    <Checkbox label="Show summary rows" hint="Example of a checkbox with a hint." checked={showSchedule} onChange={(e) => setShowSchedule(e.target.checked)} />
                </CardBody>
                <CardFooter>
                    <CqButton
                        variant="secondary"
                        onClick={() => {
                            setAmount("25000");
                            setRate("7");
                            setTerm("60");
                        }}
                    >
                        Reset
                    </CqButton>
                </CardFooter>
            </Card>
            <ResultCard>
                <ResultValue
                    label="Monthly payment"
                    value={payment === null ? "—" : usd.format(payment)}
                    note={payment === null ? "Fix the highlighted inputs to see a result." : `${months} monthly payments`}
                />
                {payment !== null && showSchedule && (
                    <StatList
                        items={[
                            { label: "Total paid", value: usd.format(payment * months) },
                            { label: "Total interest", value: usd.format(payment * months - principal) },
                        ]}
                    />
                )}
            </ResultCard>
        </div>
    );
}

export function DesignSystemPreview() {
    const [mode, setMode] = useState("monthly");
    return (
        <div className="min-h-screen bg-cq-bg font-cq-sans text-cq-text">
            <Section tone="subtle" spacing="compact" aria-labelledby="ds-title">
                <Container size="lg" className="flex flex-col gap-3">
                    <Eyebrow>Internal · development only</Eyebrow>
                    <Heading as="h1" size="display" id="ds-title">
                        CalQuanta design system
                    </Heading>
                    <Text size="lg" tone="muted" className="max-w-cq-sm">
                        Tokens and primitives from Phase 1. Existing pages do not use them yet.
                    </Text>
                </Container>
            </Section>

            <Section spacing="compact" aria-labelledby="ds-colors">
                <Container size="lg" className="flex flex-col gap-6">
                    <Heading id="ds-colors">Colour</Heading>
                    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                        {colors.map(([name, token, note]) => (
                            <li key={name} className="overflow-hidden rounded-cq-md border border-cq-border">
                                <div className="h-14 border-b border-cq-border" style={{ background: `var(${token})` }} />
                                <div className="p-2.5">
                                    <p className="text-cq-small font-semibold">{name}</p>
                                    <p className="text-cq-caption text-cq-text-muted">{note}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </Container>
            </Section>

            <Section tone="subtle" spacing="compact" aria-labelledby="ds-type">
                <Container size="lg" className="flex flex-col gap-6">
                    <Heading id="ds-type">Typography</Heading>
                    <div className="flex flex-col gap-4">
                        {typeScale.map(([cls, label]) => (
                            <div key={cls} className="grid items-baseline gap-1 border-b border-cq-border pb-3 sm:grid-cols-[10rem_1fr]">
                                <code className="font-cq-mono text-cq-caption text-cq-text-muted">{cls}</code>
                                <p className={cls}>{label}: Calculate smarter</p>
                            </div>
                        ))}
                    </div>
                </Container>
            </Section>

            <Section spacing="compact" aria-labelledby="ds-buttons">
                <Container size="lg" className="flex flex-col gap-6">
                    <Heading id="ds-buttons">Buttons and badges</Heading>
                    <div className="flex flex-wrap items-center gap-3">
                        <CqButton>Explore calculators</CqButton>
                        <CqButton variant="secondary">Browse categories</CqButton>
                        <CqButton variant="subtle">Copy result</CqButton>
                        <CqButton variant="ghost">Reset</CqButton>
                        <CqButton variant="link">Read the methodology</CqButton>
                        <CqButton disabled>Disabled</CqButton>
                        <CqButton size="sm">Small</CqButton>
                        <CqButton size="lg">Large</CqButton>
                        <CqButton asChild variant="secondary">
                            <Link href="/tools">Link styled as button</Link>
                        </CqButton>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <Badge>Neutral</Badge>
                        <Badge tone="blue">Finance</Badge>
                        <Badge tone="teal">Technology</Badge>
                        <Badge tone="success">New</Badge>
                        <Badge tone="warning">Estimate</Badge>
                    </div>
                </Container>
            </Section>

            <Section tone="subtle" spacing="compact" aria-labelledby="ds-cards">
                <Container size="lg" className="flex flex-col gap-6">
                    <Heading id="ds-cards">Cards</Heading>
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        <Card variant="interactive">
                            <Badge tone="blue">Finance</Badge>
                            <CardTitle>
                                <Link href="/tools/mortgage-calculator" className={cardLinkClassName}>
                                    Mortgage Calculator
                                </Link>
                            </CardTitle>
                            <CardDescription>Monthly payment with taxes, insurance, PMI and an amortization schedule.</CardDescription>
                        </Card>
                        <Card>
                            <CardTitle>Default card</CardTitle>
                            <CardDescription>Static content panel with a subtle border and shadow.</CardDescription>
                        </Card>
                        <Card variant="muted">
                            <CardTitle>Muted card</CardTitle>
                            <CardDescription>For secondary information such as methodology notes.</CardDescription>
                        </Card>
                    </div>
                </Container>
            </Section>

            <Section spacing="compact" aria-labelledby="ds-forms">
                <Container size="lg" className="flex flex-col gap-6">
                    <Heading id="ds-forms">Forms and results</Heading>
                    <DemoCalculator />
                    <div className="grid gap-5 sm:grid-cols-2">
                        <FormField label="Search calculators">
                            <TextInput type="search" placeholder="e.g. mortgage" />
                        </FormField>
                        <FormField label="Compounding" hint="Native select for the best mobile support.">
                            <Select defaultValue="monthly">
                                <option value="monthly">Monthly</option>
                                <option value="quarterly">Quarterly</option>
                                <option value="annually">Annually</option>
                            </Select>
                        </FormField>
                        <RadioGroup
                            legend="Payment frequency (list style)"
                            name="demo-frequency"
                            value={mode}
                            onValueChange={setMode}
                            options={[
                                { value: "monthly", label: "Monthly", hint: "12 payments a year" },
                                { value: "biweekly", label: "Biweekly", hint: "26 payments a year" },
                            ]}
                        />
                        <FormField label="Notes">
                            <TextArea placeholder="Multi-line input" />
                        </FormField>
                    </div>
                </Container>
            </Section>

            <Section spacing="compact" aria-labelledby="ds-layout">
                <Container size="lg" className="flex flex-col gap-6">
                    <Heading id="ds-layout">Layout components (Phase 2)</Heading>
                    <Breadcrumbs
                        items={[
                            { name: "Home", href: "/" },
                            { name: "Calculators", href: "/tools" },
                            { name: "Mortgage Calculator", href: "/tools/mortgage-calculator" },
                        ]}
                    />
                    <div className="overflow-hidden rounded-cq-lg border border-cq-border">
                        <PageHeaderPreview />
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                        <Card padding="none">
                            <LoadingState label="Loading calculators…" />
                        </Card>
                        <Card padding="none">
                            <EmptyState
                                title="No calculators match “xyz”"
                                description="Try a shorter or more general term."
                                action={<CqButton variant="secondary" size="sm">Browse all calculators</CqButton>}
                            />
                        </Card>
                    </div>
                </Container>
            </Section>

            <Section tone="subtle" spacing="compact" aria-labelledby="ds-callouts">
                <Container size="lg" className="flex flex-col gap-4">
                    <Heading id="ds-callouts">Callouts</Heading>
                    <Callout title="Assumption">Interest compounds monthly and payments are made at the end of each month.</Callout>
                    <Callout tone="note" title="Tip">Change one input at a time to see how it affects the result.</Callout>
                    <Callout tone="warning" title="Important">
                        This estimate is not financial advice. Confirm figures with your lender.
                    </Callout>
                    <Callout tone="success" title="Done">Your result was copied.</Callout>
                    <Callout tone="error" title="Check your inputs">The payment must be greater than the monthly interest.</Callout>
                </Container>
            </Section>
        </div>
    );
}
