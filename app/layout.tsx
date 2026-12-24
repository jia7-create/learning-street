import type { Metadata } from "next";
import "./globals.css";
import { LearningProvider } from "@/components/LearningProvider";
import BackButton from "@/components/BackButton";
import { ScrollMotionRuntime } from "@/components/ScrollMotion";

export const metadata: Metadata = {
  title: "Learning Street — Revision is a game on Study Street",
  description:
    "An illustrated Indian neighbourhood for active revision across Maths, Science, English, and Social Science.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <LearningProvider>
          <ScrollMotionRuntime />
          {children}
          <BackButton />
        </LearningProvider>
      </body>
    </html>
  );
}
