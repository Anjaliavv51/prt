/* eslint-disable @next/next/no-img-element */
"use client";

import React from "react";
import Link from "next/link";
import { FaAward, FaBookOpen, FaArrowRight, FaFilePdf } from "react-icons/fa6";

const researchPapers = [
  {
    id: 1,
    conference: "MICA 2025 · Springer",
    title: "International Conference on Machine Intelligence and Connected Autonomous Systems",
    status: "Oral Presentation Certificate",
    paperTitle: "TODO(owner): confirm MICA 2025 paper title",
    date: "February 2025",
    credentialId: "Paper ID: 56",
    issuer: "Springer & MICA 2025",
    image: "/certificates/mica-2025-springer.png",
    pdfUrl: "/api/admin/documents/mica-2025-springer.pdf",
    description:
      "Oral presentation awarded for presenting peer-reviewed research on machine intelligence, autonomous systems, and advanced deep learning representations.",
    tags: ["Springer", "Machine Intelligence", "Autonomous Systems", "Oral Presentation"],
  },
  {
    id: 2,
    conference: "ICDMB 2026 · MANIT Bhopal & ANRF",
    title: "International Conference on Data Science, Machine Learning and Blockchain Technology",
    status: "Oral Presentation Certificate",
    paperTitle: "TODO(owner): confirm ICDMB 2026 paper title",
    date: "February 20-21, 2026",
    credentialId: "ICDMB-2026-PRES-318",
    issuer: "MANIT Bhopal & Anusandhan National Research Foundation (ANRF)",
    image: "/certificates/icdmb-2026-manit.png",
    pdfUrl: "/api/admin/documents/icdmb-2026-manit.pdf",
    description:
      "Successfully delivered oral paper presentation at MANIT Bhopal for peer-reviewed research sponsored by India's Anusandhan National Research Foundation (ANRF).",
    tags: ["ANRF Sponsored", "MANIT Bhopal", "Data Science", "Machine Learning"],
  },
  {
    id: 3,
    conference: "Research Project · Brain-Computer Interfaces",
    title: "CDHAT-Net: Motor Imagery EEG Classification",
    status: "Current Research & Architecture",
    paperTitle: "Cross-Frequency Dynamic Graph & Dual-Branch Hybrid Attention Network for Motor Imagery EEG Decoding. TODO(owner): confirm details.",
    date: "2024 – Present",
    credentialId: "BCI-MI-2025",
    issuer: "Academic Research",
    image: "/b5.svg",
    description:
      "Novel deep learning architecture combining cross-frequency dynamic graphs with dual-branch attention mechanisms for state-of-the-art EEG motor imagery classification in Brain-Computer Interfaces.",
    tags: ["Brain-Computer Interface", "EEG Decoding", "Graph Neural Networks", "Attention Mechanisms"],
  },
];

export default function ResearchSection() {
  return (
    <section className="py-20 w-full" id="research">
      <div className="flex flex-col items-center text-center mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple/10 border border-purple/30 text-purple text-xs font-semibold mb-4">
          <FaBookOpen className="text-xs" />
          <span>Academic & Industry Research</span>
        </div>
        <h1 className="heading">
          Research & <span className="text-purple">Publications</span>
        </h1>
        <p className="text-white-200 text-sm md:text-base mt-3 max-w-2xl">
          Peer-reviewed international conference presentations and research architectures in Machine Intelligence, Deep Learning, and Brain-Computer Interfaces.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {researchPapers.map((item) => (
          <div
            key={item.id}
            className="flex flex-col rounded-3xl bg-black-200/90 border border-white/[0.1] hover:border-purple/40 p-6 transition-all duration-300 hover:shadow-[0_0_30px_rgba(203,172,249,0.15)] group"
          >
            {/* Top conference badge */}
            <div className="flex items-center justify-between mb-4">
              <span className="text-[11px] font-bold uppercase tracking-wider text-purple bg-purple/10 px-2.5 py-1 rounded-full border border-purple/20">
                {item.conference}
              </span>
              <span className="text-xs text-neutral-400 font-mono">
                {item.date}
              </span>
            </div>

            {/* Certificate Preview Image */}
            <div className="relative w-full h-44 rounded-2xl overflow-hidden mb-5 bg-[#090d24] border border-white/[0.06] flex items-center justify-center">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                onError={(e) => {
                  e.currentTarget.src = "/b5.svg";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090d24] via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                <span className="text-[11px] font-medium text-white/90 bg-black/60 px-2 py-0.5 rounded-md backdrop-blur-sm">
                  {item.credentialId}
                </span>
                <span className="text-[11px] text-emerald-400 font-semibold bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded-md">
                  {item.status}
                </span>
              </div>
            </div>

            {/* Content */}
            <h2 className="text-lg font-bold text-white group-hover:text-purple transition-colors line-clamp-2">
              {item.title}
            </h2>

            <div className="mt-2.5 p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.05]">
              <p className="text-[11px] text-neutral-400 font-medium uppercase tracking-wider">
                Paper Title:
              </p>
              <p className="text-xs text-purple-200/90 font-medium italic mt-0.5">
                &ldquo;{item.paperTitle}&rdquo;
              </p>
            </div>

            <p className="text-xs text-neutral-300 mt-3 leading-relaxed flex-1">
              {item.description}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 mt-4 pt-4 border-t border-white/[0.08]">
              {item.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="text-[10px] px-2 py-0.5 rounded-md bg-white/[0.04] text-neutral-400 border border-white/[0.06]"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Actions */}
            {item.pdfUrl && (
              <div className="mt-4 pt-3 flex items-center justify-between">
                <Link
                  href="/certificates"
                  className="text-xs text-purple hover:underline inline-flex items-center gap-1 font-semibold"
                >
                  <FaFilePdf className="text-xs" />
                  <span>View Presentation Document</span>
                </Link>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* View All Certificates CTA */}
      <div className="mt-12 flex justify-center">
        <Link
          href="/certificates"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0c102a] hover:bg-[#151c42] border border-purple/40 text-sm font-semibold text-white shadow-[0_0_20px_rgba(203,172,249,0.25)] transition-all hover:scale-105"
        >
          <FaAward className="text-yellow-400 text-base" />
          <span>See all certificates & publications</span>
          <FaArrowRight className="text-xs text-neutral-400" />
        </Link>
      </div>
    </section>
  );
}
