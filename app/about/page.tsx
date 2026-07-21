import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "about",
  description:
    "ETHKochi 2026 is Kerala's premier Ethereum conference and hackathon — two days of learning, building, and connecting, organized by Web3 Kerala.",
};

const PARAGRAPHS = [
  "ETHKochi 2026 is Kerala's premier Ethereum conference and hackathon, bringing together developers, founders, researchers, students, creators, and blockchain enthusiasts for two days of learning, collaboration, and meaningful conversations.",
  "Organized by Web3 Kerala, ETHKochi is a community initiative that celebrates the people building the future of Ethereum. It is a place where ideas are shared openly, new connections are formed, and builders come together to solve real problems using decentralized technologies.",
  "The event features keynote sessions, technical talks, panel discussions, workshops, networking opportunities, and an exciting 18 hour hackathon where participants can turn ideas into working projects with guidance from experienced mentors. Whether you are writing your first smart contract or already contributing to the ecosystem, ETH Kochi offers an environment to learn, build, and grow alongside a passionate community.",
  "Throughout the event, attendees will explore topics including Ethereum, decentralized applications, smart contracts, Layer 2 networks, decentralized finance, public goods, privacy, security, open source development, developer tools, and digital identity. Every session is designed to encourage practical learning, thoughtful discussions, and collaboration between builders from different backgrounds.",
  "ETH Kochi is more than a conference. It is a meeting point for the open source community in Kerala and beyond. Our goal is to strengthen the local builder ecosystem by connecting talented individuals with global communities, encouraging collaboration, supporting open innovation, and helping more people contribute to the larger open source and privacy centric ecosystem.",
  "Whether you are a developer, student, entrepreneur, researcher, designer, or simply curious about Ethereum, ETH Kochi is an opportunity to meet inspiring people, exchange ideas, build meaningful projects, and become part of a growing community that is shaping the future of the decentralized web.",
  "Join us for two days of learning, building, and connecting with the Ethereum community.",
];

export default function AboutPage() {
  return (
    <main className="flex min-h-screen flex-col items-center gap-10 bg-white px-6 py-16 md:flex-row md:items-start md:gap-12 md:px-10 lg:px-16">
      {/* Wordmark — pinned to the far left (~30% column), sticky on desktop */}
      <div className="flex w-full shrink-0 justify-center md:sticky md:top-16 md:w-[30%] md:justify-start">
        <Image
          src="/assets/eatkochi-logo.png"
          alt="ethKochi"
          width={2928}
          height={3100}
          priority
          sizes="(max-width: 768px) 50vw, 30vw"
          className="h-auto w-full max-w-[200px] drop-shadow-2xl md:max-w-[320px]"
        />
      </div>

      {/* Copy */}
      <div className="w-full md:flex-1">
        <div className="mx-auto max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#f0a010]">
            about
          </p>

          <h1 className="mt-5 text-3xl font-bold leading-tight text-black md:text-4xl">
            Kerala&apos;s premier Ethereum conference &amp; hackathon.
          </h1>

          {PARAGRAPHS.map((text, i) => (
            <p
              key={i}
              className="mt-6 text-base leading-relaxed text-black/70 md:text-lg"
            >
              {text}
            </p>
          ))}

          {/* Registration CTAs */}
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="https://ethkochi.devfolio.co"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#f0a010] px-6 py-3 text-sm font-semibold text-black shadow-lg shadow-[#f0a010]/30 transition-all hover:bg-[#ffb733]"
            >
              Hackathon Registration
            </a>
            <a
              href="https://makemypass.com/event/ethkochi"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-[#f0a010]/40 bg-[#f0a010]/10 px-6 py-3 text-sm font-semibold text-[#f0a010] transition-all hover:bg-[#f0a010]/20"
            >
              Conference Registration
            </a>
          </div>

          <Link
            href="/"
            className="mt-10 inline-block text-sm text-black/40 underline underline-offset-4 transition-colors hover:text-black"
          >
            ← back home
          </Link>
        </div>
      </div>
    </main>
  );
}
