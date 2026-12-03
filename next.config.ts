import type { NextConfig } from "next";

/** Old image URLs (renamed to descriptive, compressed files) → new paths. */
const RENAMED_IMAGES: [string, string][] = [
  ["/Biochemistry.jpg.jpg", "/images/biochemistry-lab-tests.jpg"],
  ["/Corporate%20Health%20Checkup.jpg.jpg", "/images/corporate-health-checkup.jpg"],
  ["/Diabetic%20Consultation.jpg.jpg", "/images/diabetology-consultation.jpg"],
  ["/ECG.jpg.jpg", "/images/ecg-test.jpg"],
  ["/Echo.jpg.jpg", "/images/echo-test.jpg"],
  ["/Hormone%20Essay.jpg.jpg", "/images/hormone-assay.jpg"],
  ["/Microbiology.jpg.jpg", "/images/microbiology-testing.jpg"],
  ["/PFT.jpg.jpg", "/images/pft-lung-function-test.jpg"],
  ["/Pathology.jpg.jpg", "/images/pathology-lab.jpg"],
  ["/Technology.jpg.jpg", "/images/diagnostic-technology.jpg"],
  ["/about-logo.png", "/images/jen-multispeciality-clinic-logo.png"],
  ...[1, 2, 3, 4, 5, 6, 7].map((n): [string, string] => [
    `/awards%20and%20recognitions/${n}.jpg`,
    `/images/awards/qualigen-award-${n}.jpg`,
  ]),
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    // Images are pre-compressed in /public/images, so they are served as-is.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  async redirects() {
    return RENAMED_IMAGES.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  async headers() {
    return [
      {
        // Let browsers and CDNs cache images; file names change when images change.
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }],
      },
    ];
  },
};

export default nextConfig;
