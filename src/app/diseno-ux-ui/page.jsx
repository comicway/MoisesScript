import LandingDisenoUxUiClient from "./LandingDisenoUxUiClient";

export const metadata = {
  title: "Servicios de Diseño UX/UI y Desarrollo de MVP | moises-script",
  description:
    "Diseño UX/UI y desarrollo de MVP para productos digitales. Investigación, prototipado, sistemas de diseño y desarrollo en producción para validar tu idea con usuarios reales.",
  keywords: [
    "diseño ux",
    "diseño ui",
    "diseño ux ui chile",
    "sistema de diseño",
    "desarrollo mvp",
    "investigación de usuarios",
  ],
  alternates: {
    canonical: "/diseno-ux-ui",
  },
  openGraph: {
    title: "Servicios de Diseño UX/UI y Desarrollo de MVP | moises-script",
    description:
      "Investigación, diseño de interfaces, sistemas de diseño y MVP en producción. De la idea al producto que tus usuarios entienden y usan.",
    url: "https://www.moises-script.cl/diseno-ux-ui",
    siteName: "Moises Script",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Moises Script - Servicios de Diseño UX/UI",
      },
    ],
    locale: "es_CL",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Servicios de Diseño UX/UI y Desarrollo de MVP | moises-script",
    description:
      "Investigación, diseño de interfaces, sistemas de diseño y MVP en producción.",
    images: ["/og-image.jpg"],
    creator: "@moises_script",
  },
};

export default function Page() {
  return <LandingDisenoUxUiClient />;
}
