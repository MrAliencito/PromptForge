"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check, CopyCheck, GitCompareArrows, Sparkles, WandSparkles } from "lucide-react";
import Link from "next/link";

import { DemoAccessButton } from "@/components/forms/demo-access-button";
import { localizePath } from "@/lib/i18n";
import { useI18n } from "@/components/providers/i18n-provider";

import { Badge, Button, Card } from "@promptforge/ui";

export function LandingPage() {
  const { locale, messages } = useI18n();
  const { landing } = messages;

  return (
    <main className="relative mx-auto max-w-7xl px-6 pb-24 pt-20 md:pt-28">
      <section className="grid gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <Badge>{landing.badge}</Badge>
          <h1 className="mt-8 text-5xl font-semibold leading-[0.95] text-white md:text-7xl">
            {landing.title}
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-300">
            {landing.description}
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href={localizePath("/register", locale)}>
              <Button size="lg">
                {landing.primaryCta}
                <ArrowRight className="ml-2 size-4" />
              </Button>
            </Link>
            <DemoAccessButton className="h-12 px-5" />
          </div>
          <div className="mt-10 space-y-3">
            {landing.proofPoints.map((point) => (
              <div key={point} className="flex items-center gap-3 text-sm text-slate-300">
                <Check className="size-4 text-cyan-200" />
                {point}
              </div>
            ))}
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.1 }}
          className="relative"
        >
          <div className="absolute inset-0 animate-float rounded-[40px] bg-cyan-400/10 blur-3xl" />
          <Card className="relative overflow-hidden rounded-[36px] border-white/12 bg-slate-950/70 p-6 shadow-glow">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/10 via-transparent to-fuchsia-400/10" />
            <div className="relative rounded-[28px] border border-white/10 bg-slate-950/60 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-500">{landing.demoCard.eyebrow}</p>
                  <p className="mt-2 text-xl font-semibold text-white">{landing.demoCard.title}</p>
                </div>
                <Badge>{landing.demoCard.badge}</Badge>
              </div>
              <div className="mt-6 grid gap-4 lg:grid-cols-2">
                <div className="rounded-[24px] border border-white/10 bg-white/[0.04] p-4">
                  <div className="mb-3 flex items-center gap-2 text-sm text-white">
                    <WandSparkles className="size-4 text-cyan-200" />
                    {landing.demoCard.editor}
                  </div>
                  <pre className="whitespace-pre-wrap font-mono text-xs leading-6 text-slate-300">{`System: You are a helpful support lead.

User: Draft a premium response that calms the customer, offers two recovery paths, and asks for the order id.`}</pre>
                </div>
                <div className="rounded-[24px] border border-white/10 bg-white/[0.04] p-4">
                  <div className="mb-3 flex items-center gap-2 text-sm text-white">
                    <GitCompareArrows className="size-4 text-cyan-200" />
                    {landing.demoCard.comparison}
                  </div>
                  <div className="space-y-3 text-xs leading-6 text-slate-300">
                    <div className="rounded-2xl border border-cyan-300/20 bg-cyan-400/10 p-3">
                      Mock Synth: calm, structured, action-first response.
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
                      GPT-compatible: higher detail, stronger recovery framing, slightly longer output.
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between rounded-[24px] border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-slate-300">
                <span>{landing.demoCard.footer}</span>
                <CopyCheck className="size-4 text-cyan-200" />
              </div>
            </div>
          </Card>
        </motion.div>
      </section>
      <section className="mt-24 grid gap-6 md:grid-cols-3">
        {landing.featureCards.map((feature, index) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: index * 0.08 }}
          >
            <Card className="h-full rounded-[32px]">
              <Sparkles className="size-5 text-cyan-200" />
              <h2 className="mt-6 text-2xl font-semibold text-white">{feature.title}</h2>
              <p className="mt-4 text-sm leading-7 text-slate-300">{feature.description}</p>
            </Card>
          </motion.div>
        ))}
      </section>
    </main>
  );
}
