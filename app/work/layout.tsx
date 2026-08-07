import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected AI systems, agent protocols, trading dashboards, research experiments, and frontend products by Prajwal Ghadge.",
  alternates: {
    canonical: "/work",
  },
  openGraph: {
    title: "Work | Prajwal Ghadge",
    description:
      "Selected AI systems, agent protocols, trading dashboards, research experiments, and frontend products by Prajwal Ghadge.",
    url: "/work",
    images: [
      {
        url: "/media/Godboy.png",
        width: 1200,
        height: 630,
        alt: "Selected work by Prajwal Ghadge",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Work | Prajwal Ghadge",
    description:
      "Selected AI systems, agent protocols, trading dashboards, research experiments, and frontend products.",
    images: ["/media/Godboy.png"],
  },
};

export default function WorkLayout({ children }: { children: React.ReactNode }) {
  return children;
}
