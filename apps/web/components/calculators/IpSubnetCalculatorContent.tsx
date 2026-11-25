export function IpSubnetCalculatorContent() {
    return (
        <div className="cq-content">
            <section className="space-y-6">
                <h2 className="cq-heading mb-4">
                    Understanding IP Subnetting
                </h2>
                <div className="cq-prose">
                    <p>
                        Subnetting is the practice of dividing a network into
                        two or more smaller networks. It increases routing
                        efficiency, enhances network security, and reduces
                        broadcast domain size.
                    </p>
                    <p>
                        <strong>IPv4:</strong> An address consists of 32 bits,
                        divided into a <strong>Network ID</strong> and a <strong>Host ID</strong>. The{" "}
                        <strong>Subnet Mask</strong> (e.g., 255.255.255.0) determines where
                        the split occurs.
                    </p>
                    <p>
                        <strong>IPv6:</strong> An address consists of 128 bits.
                        Subnetting is simpler because there is no
                        variable-length subnet mask in the same way as IPv4.
                        Instead, a <strong>Prefix Length</strong> (e.g., <code>/64</code>) is used to
                        denote the network portion. Standard subnetting in IPv6
                        almost always uses a <code>/64</code> prefix for end-user networks.
                    </p>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="cq-heading mb-4">
                    Common IPv4 CIDR Reference
                </h2>
                <div className="overflow-x-auto rounded-lg border border-cq-border">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-cq-bg-subtle border-b border-cq-border">
                            <tr>
                                <th className="px-6 py-4 font-bold text-cq-text">
                                    CIDR
                                </th>
                                <th className="px-6 py-4 font-bold text-cq-text">
                                    Subnet Mask
                                </th>
                                <th className="px-6 py-4 font-bold text-cq-text">
                                    Total Hosts
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            <tr className="bg-white">
                                <td className="px-6 py-4 font-mono">/32</td>
                                <td className="px-6 py-4 font-mono">
                                    255.255.255.255
                                </td>
                                <td className="px-6 py-4">1 (Single Host)</td>
                            </tr>
                            <tr className="bg-cq-bg-subtle/50">
                                <td className="px-6 py-4 font-mono">/30</td>
                                <td className="px-6 py-4 font-mono">
                                    255.255.255.252
                                </td>
                                <td className="px-6 py-4">4 (2 Usable)</td>
                            </tr>
                            <tr className="bg-white">
                                <td className="px-6 py-4 font-mono">/24</td>
                                <td className="px-6 py-4 font-mono">
                                    255.255.255.0
                                </td>
                                <td className="px-6 py-4">256 (254 Usable)</td>
                            </tr>
                            <tr className="bg-cq-bg-subtle/50">
                                <td className="px-6 py-4 font-mono">/16</td>
                                <td className="px-6 py-4 font-mono">
                                    255.255.0.0
                                </td>
                                <td className="px-6 py-4">
                                    65,536 (65,534 Usable)
                                </td>
                            </tr>
                            <tr className="bg-white">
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
                <h2 className="cq-heading mb-4">
                    Common IPv6 Prefixes
                </h2>
                <div className="overflow-x-auto rounded-lg border border-cq-border">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-cq-bg-subtle border-b border-cq-border">
                            <tr>
                                <th className="px-6 py-4 font-bold text-cq-text">
                                    Prefix
                                </th>
                                <th className="px-6 py-4 font-bold text-cq-text">
                                    Typical Usage
                                </th>
                                <th className="px-6 py-4 font-bold text-cq-text">
                                    Address Count
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            <tr className="bg-white">
                                <td className="px-6 py-4 font-mono">/128</td>
                                <td className="px-6 py-4">
                                    Single Host (Loopback, etc.)
                                </td>
                                <td className="px-6 py-4">1</td>
                            </tr>
                            <tr className="bg-cq-bg-subtle/50">
                                <td className="px-6 py-4 font-mono">/64</td>
                                <td className="px-6 py-4">
                                    Standard LAN Subnet
                                </td>
                                <td className="px-6 py-4">
                                    18 Quintillion (2^64)
                                </td>
                            </tr>
                            <tr className="bg-white">
                                <td className="px-6 py-4 font-mono">/56</td>
                                <td className="px-6 py-4">
                                    Typical Home/Small Business Assignment
                                </td>
                                <td className="px-6 py-4">256 x /64 Subnets</td>
                            </tr>
                            <tr className="bg-cq-bg-subtle/50">
                                <td className="px-6 py-4 font-mono">/48</td>
                                <td className="px-6 py-4">
                                    Large Organization Assignment
                                </td>
                                <td className="px-6 py-4">
                                    65,536 x /64 Subnets
                                </td>
                            </tr>
                            <tr className="bg-white">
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
                <h2 className="cq-heading mb-4">
                    Frequently Asked Questions
                </h2>
                <div className="content-faq w-full">
                    <details className="content-faq-item">
                        <summary className="content-faq-question">
                            What is a Subnet Mask (IPv4)?
                        </summary>
                        <div className="content-faq-answer">
                            A subnet mask is a 32-bit number that masks an IP
                            address, and divides the IP address into network
                            address and host address. It is made by setting
                            network bits to all &quot;1&quot;s and setting host
                            bits to all &quot;0&quot;s.
                        </div>
                    </details>
                    <details className="content-faq-item">
                        <summary className="content-faq-question">
                            Does IPv6 use Subnet Masks?
                        </summary>
                        <div className="content-faq-answer">
                            Strictly speaking, IPv6 does not use &quot;subnet
                            masks&quot;. Instead, it uses <strong>Prefix Length</strong>{" "}
                            notation (e.g., <code>/64</code>). While the concept is similar
                            (defining which bits are network vs host), you
                            won&apos;t see decimal masks like 255.255.255.0 in
                            IPv6.
                        </div>
                    </details>
                    <details className="content-faq-item">
                        <summary className="content-faq-question">
                            Why subtract 2 from total IPv4 hosts?
                        </summary>
                        <div className="content-faq-answer">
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
                        </div>
                    </details>
                    <details className="content-faq-item">
                        <summary className="content-faq-question">
                            What are Private IP Ranges?
                        </summary>
                        <div className="content-faq-answer">
                            <strong>IPv4:</strong> Private ranges (RFC 1918)
                            are:
                            <ul className="list-disc list-inside mt-2 space-y-1 font-mono text-xs sm:text-sm mb-4">
                                <li>10.0.0.0 - 10.255.255.255 (/8)</li>
                                <li>172.16.0.0 - 172.31.255.255 (/12)</li>
                                <li>192.168.0.0 - 192.168.255.255 (/16)</li>
                            </ul>
                            <strong>IPv6:</strong> The equivalent concept is{" "}
                            <strong>Unique Local Addresses (ULA)</strong>, which start with{" "}
                            <code>fc00::/7</code> (usually <code>fd00::/8</code>). Link-Local
                            addresses (<code>fe80::/10</code>) are also private to a
                            specific physical link.
                        </div>
                    </details>
                </div>
            </section>
        </div>
    );
}
