/** @type {import('next').NextConfig} */
const nextConfig = {
    async redirects() {
        return [
            { source: "/smart-habit", destination: "/getshitdone", permanent: true },
            { source: "/share/smart-habit", destination: "/share/getshitdone", permanent: true },
        ];
    },
    images: {
        unoptimized: true,
    },
    devIndicators: false,
    reactStrictMode: true,
};

export default nextConfig;
