import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@workspace/ui/components/accordion";

export function IpSubnetCalculatorContent() {
    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 text-slate-700 dark:text-slate-300">
            <section className="space-y-6">
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
                    Understanding IP Subnetting
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                    <p>
                        Subnetting is the practice of dividing a network into
                        two or more smaller networks. It increases routing
                        efficiency, enhances network security, and reduces
                        broadcast domain size.
                    </p>
                    <p>
                        <strong>IPv4:</strong> An address consists of 32 bits,
                        divided into a **Network ID** and a **Host ID**. The
                        **Subnet Mask** (e.g., 255.255.255.0) determines where
                        the split occurs.
                    </p>
                    <p>
                        <strong>IPv6:</strong> An address consists of 128 bits.
                        Subnetting is simpler because there is no
                        variable-length subnet mask in the same way as IPv4.
                        Instead, a **Prefix Length** (e.g., `/64`) is used to
                        denote the network portion. Standard subnetting in IPv6
                        almost always uses a `/64` prefix for end-user networks.
                    </p>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Common IPv4 CIDR Reference
                </h2>
                <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
                            <tr>
                                <th className="px-6 py-4 font-bold text-slate-900 dark:text-white">
                                    CIDR
                                </th>
                                <th className="px-6 py-4 font-bold text-slate-900 dark:text-white">
                                    Subnet Mask
                                </th>
                                <th className="px-6 py-4 font-bold text-slate-900 dark:text-white">
                                    Total Hosts
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                            <tr className="bg-white dark:bg-slate-900">
                                <td className="px-6 py-4 font-mono">/32</td>
                                <td className="px-6 py-4 font-mono">
                                    255.255.255.255
                                </td>
                                <td className="px-6 py-4">1 (Single Host)</td>
                            </tr>
                            <tr className="bg-slate-50/50 dark:bg-slate-800/50">
                                <td className="px-6 py-4 font-mono">/30</td>
                                <td className="px-6 py-4 font-mono">
                                    255.255.255.252
                                </td>
                                <td className="px-6 py-4">4 (2 Usable)</td>
                            </tr>
                            <tr className="bg-white dark:bg-slate-900">
                                <td className="px-6 py-4 font-mono">/24</td>
                                <td className="px-6 py-4 font-mono">
                                    255.255.255.0
                                </td>
                                <td className="px-6 py-4">256 (254 Usable)</td>
                            </tr>
                            <tr className="bg-slate-50/50 dark:bg-slate-800/50">
                                <td className="px-6 py-4 font-mono">/16</td>
                                <td className="px-6 py-4 font-mono">
                                    255.255.0.0
                                </td>
                                <td className="px-6 py-4">
                                    65,536 (65,534 Usable)
                                </td>
                            </tr>
                            <tr className="bg-white dark:bg-slate-900">
                                <td className="px-6 py-4 font-mono">/8</td>
                                <td className="px-6 py-4 font-mono">
                                    255.0.0.0
                                </td>
                                <td className="px-6 py-4">16.7 Million</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Common IPv6 Prefixes
                </h2>
                <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
                            <tr>
                                <th className="px-6 py-4 font-bold text-slate-900 dark:text-white">
                                    Prefix
                                </th>
                                <th className="px-6 py-4 font-bold text-slate-900 dark:text-white">
                                    Typical Usage
                                </th>
                                <th className="px-6 py-4 font-bold text-slate-900 dark:text-white">
                                    Address Count
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                            <tr className="bg-white dark:bg-slate-900">
                                <td className="px-6 py-4 font-mono">/128</td>
                                <td className="px-6 py-4">
                                    Single Host (Loopback, etc.)
                                </td>
                                <td className="px-6 py-4">1</td>
                            </tr>
                            <tr className="bg-slate-50/50 dark:bg-slate-800/50">
                                <td className="px-6 py-4 font-mono">/64</td>
                                <td className="px-6 py-4">
                                    Standard LAN Subnet
                                </td>
                                <td className="px-6 py-4">
                                    18 Quintillion (2^64)
                                </td>
                            </tr>
                            <tr className="bg-white dark:bg-slate-900">
                                <td className="px-6 py-4 font-mono">/56</td>
                                <td className="px-6 py-4">
                                    Typical Home/Small Business Assignment
                                </td>
                                <td className="px-6 py-4">256 x /64 Subnets</td>
                            </tr>
                            <tr className="bg-slate-50/50 dark:bg-slate-800/50">
                                <td className="px-6 py-4 font-mono">/48</td>
                                <td className="px-6 py-4">
                                    Large Organization Assignment
                                </td>
                                <td className="px-6 py-4">
                                    65,536 x /64 Subnets
                                </td>
                            </tr>
                            <tr className="bg-white dark:bg-slate-900">
                                <td className="px-6 py-4 font-mono">/32</td>
                                <td className="px-6 py-4">ISP Allocation</td>
                                <td className="px-6 py-4">
                                    4 Billion x /64 Subnets
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Frequently Asked Questions
                </h2>
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger>
                            What is a Subnet Mask (IPv4)?
                        </AccordionTrigger>
                        <AccordionContent>
                            A subnet mask is a 32-bit number that masks an IP
                            address, and divides the IP address into network
                            address and host address. It is made by setting
                            network bits to all &quot;1&quot;s and setting host
                            bits to all &quot;0&quot;s.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger>
                            Does IPv6 use Subnet Masks?
                        </AccordionTrigger>
                        <AccordionContent>
                            Strictly speaking, IPv6 does not use &quot;subnet
                            masks&quot;. Instead, it uses **Prefix Length**
                            notation (e.g., `/64`). While the concept is similar
                            (defining which bits are network vs host), you
                            won&apos;t see decimal masks like 255.255.255.0 in
                            IPv6.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger>
                            Why subtract 2 from total IPv4 hosts?
                        </AccordionTrigger>
                        <AccordionContent>
                            For most IPv4 subnets, two addresses are reserved:
                            <ul className="list-disc list-inside mt-2 space-y-1">
                                <li>
                                    <strong>Network Address:</strong> The first
                                    address identifies the subnet itself.
                                </li>
                                <li>
                                    <strong>Broadcast Address:</strong> The last
                                    address is used to communicate with all
                                    devices in that subnet.
                                </li>
                            </ul>
                            Note: IPv6 does not have a broadcast address (it
                            uses Multicast instead), so you don&apos;t always
                            strictly subtract 2, though the first address
                            (Subnet Router Anycast) is often reserved.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-4">
                        <AccordionTrigger>
                            What are Private IP Ranges?
                        </AccordionTrigger>
                        <AccordionContent>
                            <strong>IPv4:</strong> Private ranges (RFC 1918)
                            are:
                            <ul className="list-disc list-inside mt-2 space-y-1 font-mono text-xs sm:text-sm mb-4">
                                <li>10.0.0.0 - 10.255.255.255 (/8)</li>
                                <li>172.16.0.0 - 172.31.255.255 (/12)</li>
                                <li>192.168.0.0 - 192.168.255.255 (/16)</li>
                            </ul>
                            <strong>IPv6:</strong> The equivalent concept is
                            **Unique Local Addresses (ULA)**, which start with
                            `fc00::/7` (usually `fd00::/8`). Link-Local
                            addresses (`fe80::/10`) are also private to a
                            specific physical link.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </section>
        </div>
    );
}
