/** @type {import('next').NextConfig} */
const nextConfig = {
    transpilePackages: [
        "@workspace/ui",
        "@workspace/financial-engines",
        "@workspace/health-fitness-engines",
        "@workspace/computing-engines",
        "@workspace/date-time-engines",
        "@workspace/physics-engines",
    ],
};

export default nextConfig;
