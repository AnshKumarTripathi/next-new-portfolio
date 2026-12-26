/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "project.anshkumartripathi.space",
        pathname: "/projects/**",
      },
      {
        protocol: "https",
        hostname: "project-display-murex.vercel.app",
        pathname: "/projects/**",
      },
    ],
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60,
  },
  async headers() {
    return [
      {
        source: "/ansh-kumar-tripathi-resume.pdf",
        headers: [
          {
            key: "Content-Disposition",
            value: 'inline; filename="Ansh Kumar Tripathi - Resume.pdf"',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
