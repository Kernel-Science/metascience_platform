"use client";

import React from "react";
import Link from "next/link";
import { Card, CardBody, CardHeader } from "@heroui/card";
import { Chip } from "@heroui/chip";
import { Divider } from "@heroui/divider";
import {
  Eye,
  Shield,
  Database,
  Brain,
  Users,
  TriangleAlert,
  CheckCircle,
  FileText,
  GitBranch,
  Lock,
  Network,
  TrendingUp,
  GraduationCap,
  Building2,
  FlaskConical,
  LayoutGrid,
  ExternalLink,
  BarChart2,
  MessageCircle,
  Search,
  History,
  Code2,
  Server,
  Cpu,
  Layers,
  ArrowRight,
} from "lucide-react";
import ProtectedRoute from "@/components/auth/ProtectedRoute";

import { AppShell } from "@/components/app-shell";

export default function DocsPage() {
  return (
    <ProtectedRoute>
      <AppShell>
        <div className="container mx-auto max-w-6xl px-6 py-10">
          {/* Hero */}
          <div className="mb-12">
            <Chip className="mb-3" color="primary" size="sm" variant="flat">
              Documentation
            </Chip>
            <h1 className="mb-3 text-4xl font-bold text-foreground">
              How the Metascience Platform works
            </h1>
            <p className="max-w-3xl text-lg text-foreground/70">
              An open-source research platform that helps you search, map, and
              evaluate scientific literature with AI assistance. This page
              explains every feature, how the system is built, the data sources
              and AI models it uses, and how to interpret what it gives you.
            </p>
          </div>

          {/* What this system does */}
          <div className="mb-12">
            <Card className="border border-divider/50">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-3">
                  <Shield className="h-6 w-6 text-primary" />
                  <h2 className="text-2xl font-semibold text-foreground">
                    What this platform does
                  </h2>
                </div>
              </CardHeader>
              <CardBody>
                <p className="leading-relaxed text-foreground/80">
                  The platform acts as a research assistant that can read,
                  search, and analyse academic literature across millions of
                  papers. It unifies several scholarly databases behind one
                  interface, adds AI-driven understanding on top, and lets you
                  explore citation networks, spot research trends, and get a
                  structured peer-review style assessment of any paper. With
                  access to over <strong>2.3 million scientific papers</strong>,
                  it&apos;s designed for physics and the broader STEM fields.
                </p>
              </CardBody>
            </Card>
          </div>

          {/* Features / how to use */}
          <div className="mb-12">
            <h2 className="mb-8 text-center text-3xl font-bold text-foreground">
              Features &amp; how to use them
            </h2>

            <div className="grid gap-6 md:grid-cols-2">
              {/* Assistant */}
              <Card className="border border-divider/50">
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-3">
                    <MessageCircle className="h-5 w-5 text-primary" />
                    <h3 className="text-lg font-semibold text-foreground">
                      Assistant (chat)
                    </h3>
                  </div>
                </CardHeader>
                <CardBody className="space-y-2 text-sm text-foreground/70">
                  <p>
                    A conversational research assistant. Ask a question in plain
                    language and it searches the literature, builds citation
                    networks, analyses trends, and assesses papers for you —
                    rendering rich results inline as it works.
                  </p>
                  <p className="text-xs text-foreground/60">
                    <strong>How:</strong> open <em>Assistant</em>, type a
                    question (e.g. &quot;What are the leading approaches to the
                    black hole information paradox?&quot;), and follow up
                    conversationally. Your chats are saved to your account.
                  </p>
                </CardBody>
              </Card>

              {/* Search */}
              <Card className="border border-divider/50">
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-3">
                    <Search className="h-5 w-5 text-primary" />
                    <h3 className="text-lg font-semibold text-foreground">
                      Search
                    </h3>
                  </div>
                </CardHeader>
                <CardBody className="space-y-2 text-sm text-foreground/70">
                  <p>
                    Multi-source paper search. One query fans out to ArXiv,
                    OpenAlex, INSPIRE-HEP, and NASA ADS, then results are
                    deduplicated and reranked for relevance.
                  </p>
                  <p className="text-xs text-foreground/60">
                    <strong>How:</strong> type a topic or a precise query
                    (authors, date ranges, boolean terms). Sort by relevance or
                    citation impact and open any paper for details.
                  </p>
                </CardBody>
              </Card>

              {/* Analysis */}
              <Card className="border border-divider/50">
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-3">
                    <TrendingUp className="h-5 w-5 text-primary" />
                    <h3 className="text-lg font-semibold text-foreground">
                      Analysis (trends)
                    </h3>
                  </div>
                </CardHeader>
                <CardBody className="space-y-2 text-sm text-foreground/70">
                  <p>
                    Cluster a body of papers into themes and get an AI-written
                    synthesis of how a field is evolving — publication growth,
                    emerging topics, and research gaps.
                  </p>
                  <p className="text-xs text-foreground/60">
                    <strong>How:</strong> run a search, then open{" "}
                    <em>Analysis</em> to cluster and summarise the results.
                  </p>
                </CardBody>
              </Card>

              {/* Citation */}
              <Card className="border border-divider/50">
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-3">
                    <Network className="h-5 w-5 text-primary" />
                    <h3 className="text-lg font-semibold text-foreground">
                      Citation network
                    </h3>
                  </div>
                </CardHeader>
                <CardBody className="space-y-2 text-sm text-foreground/70">
                  <p>
                    Visualise how papers cite and reference each other to find
                    influential work and citation clusters, built on an OpenAlex
                    identifier backbone for reliable edges.
                  </p>
                  <p className="text-xs text-foreground/60">
                    <strong>How:</strong> open <em>Citation</em>, search for a
                    seed paper or paste a DOI, and expand the graph node by
                    node.
                  </p>
                </CardBody>
              </Card>

              {/* Paper assessment */}
              <Card className="border border-divider/50">
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5 text-primary" />
                    <h3 className="text-lg font-semibold text-foreground">
                      Paper assessment
                    </h3>
                  </div>
                </CardHeader>
                <CardBody className="space-y-2 text-sm text-foreground/70">
                  <p>
                    An automated peer-review assessment. Upload a paper and get
                    structured scores across scientific and communication
                    criteria, each with justifications referencing the text.
                  </p>
                  <p className="text-xs text-foreground/60">
                    <strong>How:</strong> open <em>Paper Assessment</em> and
                    upload a PDF, LaTeX, TXT, DOCX, or Markdown file.
                  </p>
                </CardBody>
              </Card>

              {/* History */}
              <Card className="border border-divider/50">
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-3">
                    <History className="h-5 w-5 text-primary" />
                    <h3 className="text-lg font-semibold text-foreground">
                      History
                    </h3>
                  </div>
                </CardHeader>
                <CardBody className="space-y-2 text-sm text-foreground/70">
                  <p>
                    Your past searches, analyses, and assessments are saved to
                    your account so you can revisit and continue earlier work.
                  </p>
                  <p className="text-xs text-foreground/60">
                    <strong>How:</strong> open <em>History</em> to browse and
                    reopen previous sessions.
                  </p>
                </CardBody>
              </Card>
            </div>
          </div>

          {/* Architecture overview */}
          <div className="mb-12">
            <Card className="border border-divider/50">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-3">
                  <Layers className="h-6 w-6 text-primary" />
                  <h2 className="text-2xl font-semibold text-foreground">
                    Architecture overview
                  </h2>
                </div>
              </CardHeader>
              <CardBody>
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="rounded-lg bg-default-100/50 p-4">
                    <div className="mb-2 flex items-center gap-2">
                      <LayoutGrid className="h-5 w-5 text-primary" />
                      <h4 className="font-semibold text-foreground">
                        Frontend
                      </h4>
                    </div>
                    <p className="text-xs text-foreground/70">
                      A Next.js 15 (App Router) web app with a HeroUI / Tailwind
                      interface. It also hosts thin API routes that proxy to the
                      engine and the public Developer API.
                    </p>
                  </div>
                  <div className="rounded-lg bg-default-100/50 p-4">
                    <div className="mb-2 flex items-center gap-2">
                      <Server className="h-5 w-5 text-primary" />
                      <h4 className="font-semibold text-foreground">Backend</h4>
                    </div>
                    <p className="text-xs text-foreground/70">
                      A Python / FastAPI engine that orchestrates the literature
                      sources, citation-network builder, trend clustering, and
                      AI paper review.
                    </p>
                  </div>
                  <div className="rounded-lg bg-default-100/50 p-4">
                    <div className="mb-2 flex items-center gap-2">
                      <Database className="h-5 w-5 text-primary" />
                      <h4 className="font-semibold text-foreground">
                        Auth &amp; data
                      </h4>
                    </div>
                    <p className="text-xs text-foreground/70">
                      Supabase handles authentication and stores per-user data —
                      chat history, saved reviews, and feedback — under
                      row-level security.
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-sm text-foreground/60">
                  Everything is open source. You can read the orchestration
                  code, the AI prompts, and the data connectors, and self-host
                  the whole stack.
                </p>
              </CardBody>
            </Card>
          </div>

          {/* Developer API */}
          <div className="mb-12">
            <Card className="border border-primary/30 bg-primary/5">
              <CardBody className="flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <Code2 className="mt-0.5 h-6 w-6 shrink-0 text-primary" />
                  <div>
                    <h2 className="text-xl font-semibold text-foreground">
                      Build on the platform
                    </h2>
                    <p className="mt-1 max-w-2xl text-sm text-foreground/70">
                      The same search, citation-network, trends, and
                      paper-assessment engines are available as a public API.
                      Create an API key and integrate them into your own
                      projects.
                    </p>
                  </div>
                </div>
                <Link
                  href="/developer"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                >
                  Developer portal
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </CardBody>
            </Card>
          </div>

          {/* Review System Details */}
          <div className="mb-12">
            <Card className="border border-divider/50">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-success" />
                  <h2 className="text-2xl font-semibold text-foreground">
                    Review system evaluation criteria
                  </h2>
                </div>
              </CardHeader>
              <CardBody>
                <div className="grid gap-6 md:grid-cols-2">
                  <div>
                    <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-foreground">
                      <Brain className="h-5 w-5 text-primary" />
                      Scientific Quality
                    </h3>
                    <div className="space-y-3">
                      <div className="rounded-lg bg-default-100/50 p-3">
                        <div className="mb-1 flex items-center justify-between">
                          <span className="text-sm font-medium text-foreground">
                            Formal Correctness
                          </span>
                          <Chip color="primary" size="sm" variant="flat">
                            1-4 scale
                          </Chip>
                        </div>
                        <p className="text-xs text-foreground/70">
                          Are the math and reasoning sound? Are there logical
                          errors?
                        </p>
                      </div>
                      <div className="rounded-lg bg-default-100/50 p-3">
                        <div className="mb-1 flex items-center justify-between">
                          <span className="text-sm font-medium text-foreground">
                            Reproducibility
                          </span>
                          <Chip color="secondary" size="sm" variant="flat">
                            1-4 scale
                          </Chip>
                        </div>
                        <p className="text-xs text-foreground/70">
                          Can other researchers repeat this work and get the
                          same results?
                        </p>
                      </div>
                      <div className="rounded-lg bg-default-100/50 p-3">
                        <div className="mb-1 flex items-center justify-between">
                          <span className="text-sm font-medium text-foreground">
                            Impact/Advance
                          </span>
                          <Chip color="success" size="sm" variant="flat">
                            1-3 scale
                          </Chip>
                        </div>
                        <p className="text-xs text-foreground/70">
                          How significant is this contribution to the field?
                        </p>
                      </div>
                      <div className="rounded-lg bg-default-100/50 p-3">
                        <div className="mb-1 flex items-center justify-between">
                          <span className="text-sm font-medium text-foreground">
                            Novelty
                          </span>
                          <Chip color="warning" size="sm" variant="flat">
                            1-5 scale
                          </Chip>
                        </div>
                        <p className="text-xs text-foreground/70">
                          How original and new is this research?
                        </p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-foreground">
                      <FileText className="h-5 w-5 text-secondary" />
                      Communication Quality
                    </h3>
                    <div className="space-y-3">
                      <div className="rounded-lg bg-default-100/50 p-3">
                        <div className="mb-1 flex items-center justify-between">
                          <span className="text-sm font-medium text-foreground">
                            Writing Clarity
                          </span>
                          <Chip color="primary" size="sm" variant="flat">
                            1-4 scale
                          </Chip>
                        </div>
                        <p className="text-xs text-foreground/70">
                          Is the paper easy to understand and well-organized?
                        </p>
                      </div>
                      <div className="rounded-lg bg-default-100/50 p-3">
                        <div className="mb-1 flex items-center justify-between">
                          <span className="text-sm font-medium text-foreground">
                            Grammar/Syntax
                          </span>
                          <Chip color="secondary" size="sm" variant="flat">
                            1-3 scale
                          </Chip>
                        </div>
                        <p className="text-xs text-foreground/70">
                          Are there writing errors or typos?
                        </p>
                      </div>
                      <div className="rounded-lg bg-default-100/50 p-3">
                        <div className="mb-1 flex items-center justify-between">
                          <span className="text-sm font-medium text-foreground">
                            Fairness
                          </span>
                          <Chip color="success" size="sm" variant="flat">
                            1-3 scale
                          </Chip>
                        </div>
                        <p className="text-xs text-foreground/70">
                          Do the authors make appropriate claims or do they
                          oversell their results?
                        </p>
                      </div>
                      <div className="rounded-lg bg-default-100/50 p-3">
                        <div className="mb-1 flex items-center justify-between">
                          <span className="text-sm font-medium text-foreground">
                            Interdisciplinarity
                          </span>
                          <Chip color="warning" size="sm" variant="flat">
                            1-4 scale
                          </Chip>
                        </div>
                        <p className="text-xs text-foreground/70">
                          Does the work connect multiple fields of study?
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Overall Score Formula */}
                <Divider className="my-6" />
                <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-foreground">
                  <BarChart2 className="h-5 w-5 text-primary" />
                  Overall Score Calculation
                </h3>
                <p className="mb-4 text-sm text-foreground/70">
                  The overall score is a <strong>weighted average</strong> of
                  all criteria, normalized to 100%. Each criterion is first
                  normalized to a 0–1 range (score ÷ max scale), then multiplied
                  by its weight:
                </p>
                <div className="mb-4 rounded-lg bg-default-100/60 px-4 py-3 font-mono text-sm text-foreground/80">
                  Overall = 100 × Σ(weight × score / max_scale)
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-divider">
                        <th className="py-2 pr-4 text-left font-semibold text-foreground">
                          Criterion
                        </th>
                        <th className="py-2 pr-4 text-center font-semibold text-foreground">
                          Scale
                        </th>
                        <th className="py-2 text-center font-semibold text-foreground">
                          Weight
                        </th>
                      </tr>
                    </thead>
                    <tbody className="text-foreground/70">
                      <tr className="border-b border-divider/40">
                        <td className="py-2 pr-4">Formal Correctness</td>
                        <td className="py-2 pr-4 text-center">1–4</td>
                        <td className="py-2 text-center font-medium text-foreground">
                          25%
                        </td>
                      </tr>
                      <tr className="border-b border-divider/40">
                        <td className="py-2 pr-4">Reproducibility</td>
                        <td className="py-2 pr-4 text-center">1–4</td>
                        <td className="py-2 text-center font-medium text-foreground">
                          20%
                        </td>
                      </tr>
                      <tr className="border-b border-divider/40">
                        <td className="py-2 pr-4">Impact/Advance</td>
                        <td className="py-2 pr-4 text-center">1–3</td>
                        <td className="py-2 text-center font-medium text-foreground">
                          15%
                        </td>
                      </tr>
                      <tr className="border-b border-divider/40">
                        <td className="py-2 pr-4">Novelty</td>
                        <td className="py-2 pr-4 text-center">1–5</td>
                        <td className="py-2 text-center font-medium text-foreground">
                          15%
                        </td>
                      </tr>
                      <tr className="border-b border-divider/40">
                        <td className="py-2 pr-4">Writing Clarity</td>
                        <td className="py-2 pr-4 text-center">1–4</td>
                        <td className="py-2 text-center font-medium text-foreground">
                          10%
                        </td>
                      </tr>
                      <tr className="border-b border-divider/40">
                        <td className="py-2 pr-4">Writing Grammar</td>
                        <td className="py-2 pr-4 text-center">1–3</td>
                        <td className="py-2 text-center font-medium text-foreground">
                          5%
                        </td>
                      </tr>
                      <tr className="border-b border-divider/40">
                        <td className="py-2 pr-4">Writing Fairness</td>
                        <td className="py-2 pr-4 text-center">1–3</td>
                        <td className="py-2 text-center font-medium text-foreground">
                          2.5%
                        </td>
                      </tr>
                      <tr>
                        <td className="py-2 pr-4">Interdisciplinarity</td>
                        <td className="py-2 pr-4 text-center">1–4</td>
                        <td className="py-2 text-center font-medium text-foreground">
                          2.5%
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="mt-3 text-xs text-foreground/50">
                  Weights are defined in the AI reviewer&apos;s system prompt
                  and reflect the relative importance of each dimension in
                  traditional peer review.
                </p>
              </CardBody>
            </Card>
          </div>

          {/* Data Sources */}
          <div className="mb-12">
            <Card className="border border-divider/50">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-3">
                  <Database className="h-6 w-6 text-primary" />
                  <h2 className="text-2xl font-semibold text-foreground">
                    Data sources
                  </h2>
                </div>
              </CardHeader>
              <CardBody className="space-y-6">
                <div>
                  <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-foreground/60">
                    Search &amp; discovery
                  </h3>
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <div>
                      <h4 className="mb-1 font-semibold text-foreground">
                        ArXiv
                      </h4>
                      <p className="text-xs text-foreground/70">
                        Preprint server for physics, math, and computer science.
                      </p>
                    </div>
                    <div>
                      <h4 className="mb-1 font-semibold text-foreground">
                        OpenAlex
                      </h4>
                      <p className="text-xs text-foreground/70">
                        Open catalog of scholarly papers, authors, and
                        institutions.
                      </p>
                    </div>
                    <div>
                      <h4 className="mb-1 font-semibold text-foreground">
                        INSPIRE-HEP
                      </h4>
                      <p className="text-xs text-foreground/70">
                        The high-energy physics literature database.
                      </p>
                    </div>
                    <div>
                      <h4 className="mb-1 font-semibold text-foreground">
                        NASA ADS
                      </h4>
                      <p className="text-xs text-foreground/70">
                        Astrophysics Data System for astronomy &amp; physics
                        (optional, key-gated).
                      </p>
                    </div>
                  </div>
                </div>
                <Divider />
                <div>
                  <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-foreground/60">
                    Citation data
                  </h3>
                  <div className="grid gap-4 md:grid-cols-3">
                    <div>
                      <h4 className="mb-1 font-semibold text-foreground">
                        Semantic Scholar
                      </h4>
                      <p className="text-xs text-foreground/70">
                        Citation counts and references, used in the citation
                        network.
                      </p>
                    </div>
                    <div>
                      <h4 className="mb-1 font-semibold text-foreground">
                        OpenAlex
                      </h4>
                      <p className="text-xs text-foreground/70">
                        The identifier backbone for reliable citation edges.
                      </p>
                    </div>
                    <div>
                      <h4 className="mb-1 font-semibold text-foreground">
                        OpenCitations
                      </h4>
                      <p className="text-xs text-foreground/70">
                        Open database of citation links.
                      </p>
                    </div>
                  </div>
                </div>
              </CardBody>
            </Card>
          </div>

          {/* AI Systems Used */}
          <div className="mb-12">
            <Card className="border border-divider/50">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-3">
                  <Cpu className="h-6 w-6 text-primary" />
                  <h2 className="text-2xl font-semibold text-foreground">
                    AI systems used
                  </h2>
                </div>
              </CardHeader>
              <CardBody>
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="rounded-lg bg-default-100/50 p-4">
                    <Chip
                      className="mb-1"
                      color="secondary"
                      size="sm"
                      variant="flat"
                    >
                      Claude (Sonnet 4.6)
                    </Chip>
                    <p className="text-sm text-foreground/70">
                      Powers the conversational Assistant, turns natural
                      language into structured search queries, and writes the
                      trend analyses.
                    </p>
                    <Divider className="my-2" />
                    <p className="text-xs text-foreground/60">
                      <strong>Why this choice:</strong> Claude excels at
                      understanding context, tool use, and producing structured
                      analysis. The exact model is configurable.
                    </p>
                  </div>

                  <div className="rounded-lg bg-default-100/50 p-4">
                    <Chip
                      className="mb-1"
                      color="primary"
                      size="sm"
                      variant="flat"
                    >
                      Gemini Flash
                    </Chip>
                    <p className="text-sm text-foreground/70">
                      Reads and assesses uploaded papers for the Paper
                      Assessment feature.
                    </p>
                    <Divider className="my-2" />
                    <p className="text-xs text-foreground/60">
                      <strong>Why this choice:</strong> Gemini handles multiple
                      file formats natively and reasons well over long academic
                      documents.
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-xs text-foreground/60">
                  Relevance reranking uses Gemini embeddings (with an Anthropic
                  LLM-rerank fallback). An optional integration with the
                  Reviewer3 service provides multi-reviewer peer review. Model
                  choices are set in the backend configuration and can be
                  overridden by self-hosters.
                </p>
              </CardBody>
            </Card>
          </div>

          {/* How We Ensure Fairness and Accuracy */}
          <div className="mb-12">
            <Card className="border border-divider/50">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-success" />
                  <h2 className="text-2xl font-semibold text-foreground">
                    How we ensure fairness and accuracy
                  </h2>
                </div>
              </CardHeader>
              <CardBody>
                <h3 className="mb-4 text-lg font-semibold text-foreground">
                  Objective review process
                </h3>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                  <div className="rounded-lg bg-default-100/50 p-3">
                    <div className="text-sm font-medium text-foreground">
                      Standardized Criteria
                    </div>
                    <div className="text-xs text-foreground/70">
                      All papers are evaluated using the same scientific
                      standards used in traditional peer review
                    </div>
                  </div>

                  <div className="rounded-lg bg-default-100/50 p-3">
                    <div className="text-sm font-medium text-foreground">
                      No Identity Information
                    </div>
                    <div className="text-xs text-foreground/70">
                      The AI doesn&apos;t see author names, institutions, or
                      other identifying information during review
                    </div>
                  </div>

                  <div className="rounded-lg bg-default-100/50 p-3">
                    <div className="text-sm font-medium text-foreground">
                      Multiple Perspectives
                    </div>
                    <div className="text-xs text-foreground/70">
                      The system doesn&apos;t rely on a single metric but
                      evaluates multiple dimensions of quality
                    </div>
                  </div>

                  <div className="rounded-lg bg-default-100/50 p-3">
                    <div className="text-sm font-medium text-foreground">
                      Transparent Scoring
                    </div>
                    <div className="text-xs text-foreground/70">
                      Each score includes specific justifications with
                      references to paper sections
                    </div>
                  </div>
                </div>

                <Divider className="my-6" />

                <h3 className="mb-4 text-lg font-semibold text-foreground">
                  Transparency measures
                </h3>
                <div className="space-y-4">
                  <div className="text-sm text-foreground/80">
                    <strong className="mb-1 block text-foreground">
                      Code Transparency:
                    </strong>
                    All algorithms and processes are visible in this open-source
                    codebase. You can inspect, fork, and contribute on GitHub:
                    <a
                      href="https://github.com/Kernel-Science/metascience_platform"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-1 inline-flex items-center gap-1 text-primary hover:underline"
                    >
                      kernel-science/metascience_platform
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                  <div className="text-sm text-foreground/80">
                    <strong className="mb-1 block text-foreground">
                      Configuration Access:
                    </strong>
                    The exact prompts and instructions given to AI systems are
                    publicly available in the repository under{" "}
                    <code className="rounded bg-default-100 px-1 py-0.5 text-xs">
                      backend/app/services/config/
                    </code>
                  </div>
                </div>
              </CardBody>
            </Card>
          </div>

          {/* Data Privacy and Storage */}
          <div className="mb-12">
            <Card className="border border-divider/50">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-3">
                  <Lock className="h-6 w-6 text-primary" />
                  <h2 className="text-2xl font-semibold text-foreground">
                    Data privacy and storage
                  </h2>
                </div>
              </CardHeader>
              <CardBody>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                  <div className="rounded-lg bg-default-100/50 p-3">
                    <div className="text-sm font-medium text-foreground">
                      Account Data in Supabase
                    </div>
                    <div className="text-xs text-foreground/70">
                      Your chat history, saved reviews, and feedback are tied to
                      your account and protected by row-level security
                    </div>
                  </div>

                  <div className="rounded-lg bg-default-100/50 p-3">
                    <div className="text-sm font-medium text-foreground">
                      Transient Uploads
                    </div>
                    <div className="text-xs text-foreground/70">
                      Papers you upload for assessment are processed to generate
                      a review and are not stored permanently
                    </div>
                  </div>

                  <div className="rounded-lg bg-default-100/50 p-3">
                    <div className="text-sm font-medium text-foreground">
                      Public Metadata
                    </div>
                    <div className="text-xs text-foreground/70">
                      Search and citation data come from public scholarly
                      databases
                    </div>
                  </div>

                  <div className="rounded-lg bg-default-100/50 p-3">
                    <div className="text-sm font-medium text-foreground">
                      You Stay in Control
                    </div>
                    <div className="text-xs text-foreground/70">
                      Delete your chats and revoke API keys at any time from the
                      app
                    </div>
                  </div>
                </div>
              </CardBody>
            </Card>
          </div>

          {/* How to Interpret Results */}
          <div className="mb-12">
            <Card className="border border-divider/50">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-3">
                  <Eye className="h-6 w-6 text-primary" />
                  <h2 className="text-2xl font-semibold text-foreground">
                    How to interpret results
                  </h2>
                </div>
              </CardHeader>
              <CardBody>
                <h3 className="mb-3 text-lg font-semibold text-foreground">
                  Review scores
                </h3>
                <div className="mb-4 space-y-2">
                  <div>
                    • <strong>Scores are relative:</strong> A score of 3/4 means
                    &quot;good&quot; in the context of academic standards, not
                    perfect
                  </div>
                  <div>
                    • <strong>Multiple dimensions matter:</strong> A paper might
                    score high on novelty but lower on reproducibility - both
                    are important
                  </div>
                  <div>
                    • <strong>Context is key:</strong> Different fields have
                    different standards and expectations
                  </div>
                </div>

                <div className="mb-6 grid gap-3 md:grid-cols-2">
                  <div className="space-y-1 rounded-lg bg-default-100/50 p-3 text-xs text-foreground/70">
                    <div className="text-sm font-semibold text-foreground">
                      Formal Correctness (1–4)
                    </div>
                    <div>1 = Unsound/fallacious reasoning</div>
                    <div>2 = Flawed or weak arguments</div>
                    <div>3 = Coherent and valid</div>
                    <div>4 = Fully sound and correct</div>
                  </div>
                  <div className="space-y-1 rounded-lg bg-default-100/50 p-3 text-xs text-foreground/70">
                    <div className="text-sm font-semibold text-foreground">
                      Reproducibility (1–4)
                    </div>
                    <div>1 = Not reproducible</div>
                    <div>2 = Flawed/weak documentation</div>
                    <div>3 = Partially reproducible</div>
                    <div>4 = Entirely reproducible</div>
                  </div>
                  <div className="space-y-1 rounded-lg bg-default-100/50 p-3 text-xs text-foreground/70">
                    <div className="text-sm font-semibold text-foreground">
                      Impact/Advance (1–3)
                    </div>
                    <div>1 = Small incremental advance</div>
                    <div>2 = Significant leap (new approach)</div>
                    <div>3 = Disruptive discovery</div>
                  </div>
                  <div className="space-y-1 rounded-lg bg-default-100/50 p-3 text-xs text-foreground/70">
                    <div className="text-sm font-semibold text-foreground">
                      Novelty (1–5)
                    </div>
                    <div>1 = Non-novel (redundant)</div>
                    <div>2 = Mostly non-novel</div>
                    <div>3 = Partially novel</div>
                    <div>4 = Mostly novel</div>
                    <div>5 = Fully original</div>
                  </div>
                </div>

                <Divider className="my-4" />

                <h3 className="mb-3 text-lg font-semibold text-foreground">
                  Citation analysis
                </h3>
                <div className="mb-4 space-y-2">
                  <div>
                    • <strong>Citation count isn&apos;t everything:</strong>{" "}
                    High citations don&apos;t always mean high quality, and low
                    citations don&apos;t mean poor quality
                  </div>
                  <div>
                    • <strong>Time matters:</strong> Newer papers haven&apos;t
                    had time to accumulate citations
                  </div>
                  <div>
                    • <strong>Field differences:</strong> Some fields cite more
                    heavily than others
                  </div>
                  <div>
                    • <strong>Network visualization:</strong> Node size reflects
                    a composite score (citation count + reference count +
                    recency). Edge thickness represents citation relationships
                    between papers.
                  </div>
                </div>
              </CardBody>
            </Card>
          </div>

          {/* Limitations and Biases */}
          <div className="mb-12">
            <Card className="border border-divider/50">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-3">
                  <TriangleAlert className="h-6 w-6 text-warning" />
                  <h2 className="text-2xl font-semibold text-foreground">
                    Limitations and biases
                  </h2>
                </div>
              </CardHeader>
              <CardBody>
                <div className="grid gap-6 md:grid-cols-2">
                  <div>
                    <h3 className="mb-4 text-lg font-semibold text-warning">
                      Current limitations
                    </h3>
                    <div className="space-y-3">
                      <div className="rounded-lg bg-default-100/50 p-3">
                        <div className="text-sm font-medium text-foreground">
                          Language
                        </div>
                        <div className="text-xs text-foreground/70">
                          Primarily designed for English-language papers
                        </div>
                      </div>
                      <div className="rounded-lg bg-default-100/50 p-3">
                        <div className="text-sm font-medium text-foreground">
                          Scope
                        </div>
                        <div className="text-xs text-foreground/70">
                          Best suited for STEM fields, with a focus on physics
                        </div>
                      </div>
                      <div className="rounded-lg bg-default-100/50 p-3">
                        <div className="text-sm font-medium text-foreground">
                          AI Limitations
                        </div>
                        <div className="text-xs text-foreground/70">
                          AI analysis, while sophisticated, may miss nuances
                          that human experts would catch
                        </div>
                      </div>
                      <div className="rounded-lg bg-default-100/50 p-3">
                        <div className="text-sm font-medium text-foreground">
                          Data Coverage
                        </div>
                        <div className="text-xs text-foreground/70">
                          Limited to papers available in public databases
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="mb-4 text-lg font-semibold text-danger">
                      Potential biases
                    </h3>
                    <div className="space-y-3">
                      <div className="rounded-lg bg-default-100/50 p-3">
                        <div className="text-sm font-medium text-foreground">
                          Database Bias
                        </div>
                        <div className="text-xs text-foreground/70">
                          Results depend on what&apos;s available in the source
                          databases
                        </div>
                      </div>
                      <div className="rounded-lg bg-default-100/50 p-3">
                        <div className="text-sm font-medium text-foreground">
                          Language Model Bias
                        </div>
                        <div className="text-xs text-foreground/70">
                          AI systems may reflect biases present in their
                          training data
                        </div>
                      </div>
                      <div className="rounded-lg bg-default-100/50 p-3">
                        <div className="text-sm font-medium text-foreground">
                          Recency Bias
                        </div>
                        <div className="text-xs text-foreground/70">
                          Newer papers may be better represented in databases
                          than older ones
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardBody>
            </Card>
          </div>

          {/* Who Is This For? */}
          <div className="mb-12">
            <h2 className="mb-8 text-center text-3xl font-bold text-foreground">
              Who is this for?
            </h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              <Card className="border-none bg-primary/5 shadow-none">
                <CardBody className="flex flex-col items-center p-6 text-center">
                  <GraduationCap className="mb-4 h-10 w-10 text-primary" />
                  <h4 className="mb-2 font-semibold text-foreground">
                    PhD Students
                  </h4>
                  <p className="text-xs text-foreground/70">
                    Conduct deep literature reviews and find gaps in your thesis
                    field
                  </p>
                </CardBody>
              </Card>

              <Card className="border-none bg-secondary/5 shadow-none">
                <CardBody className="flex flex-col items-center p-6 text-center">
                  <Building2 className="mb-4 h-10 w-10 text-secondary" />
                  <h4 className="mb-2 font-semibold text-foreground">
                    Institutions
                  </h4>
                  <p className="text-xs text-foreground/70">
                    Track faculty impact and build collaboration networks across
                    departments
                  </p>
                </CardBody>
              </Card>

              <Card className="border-none bg-success/5 shadow-none">
                <CardBody className="flex flex-col items-center p-6 text-center">
                  <FlaskConical className="mb-4 h-10 w-10 text-success" />
                  <h4 className="mb-2 font-semibold text-foreground">
                    R&amp;D Teams
                  </h4>
                  <p className="text-xs text-foreground/70">
                    Monitor emerging technology trends and perform competitive
                    intelligence
                  </p>
                </CardBody>
              </Card>

              <Card className="border-none bg-warning/5 shadow-none">
                <CardBody className="flex flex-col items-center p-6 text-center">
                  <LayoutGrid className="mb-4 h-10 w-10 text-warning" />
                  <h4 className="mb-2 font-semibold text-foreground">
                    Developers
                  </h4>
                  <p className="text-xs text-foreground/70">
                    Integrate search, citations, and assessment into your own
                    tools via the API
                  </p>
                </CardBody>
              </Card>
            </div>
          </div>

          {/* Our Commitment to Transparency */}
          <div className="mb-12">
            <Card className="border border-divider/50">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-3">
                  <GitBranch className="h-6 w-6 text-primary" />
                  <h2 className="text-2xl font-semibold text-foreground">
                    Our commitment to transparency
                  </h2>
                </div>
              </CardHeader>
              <CardBody>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                  <div className="space-y-2">
                    <div className="text-sm font-medium text-foreground">
                      Open Source
                    </div>
                    <div className="text-xs text-foreground/70">
                      All code is publicly available for inspection and
                      improvement
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-sm font-medium text-foreground">
                      Clear Methodology
                    </div>
                    <div className="text-xs text-foreground/70">
                      Every analysis method is documented and explained
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-sm font-medium text-foreground">
                      No Hidden Algorithms
                    </div>
                    <div className="text-xs text-foreground/70">
                      All AI prompts and evaluation criteria are public
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-sm font-medium text-foreground">
                      Community Input
                    </div>
                    <div className="text-xs text-foreground/70">
                      We welcome feedback and contributions to improve the
                      system
                    </div>
                  </div>
                </div>
              </CardBody>
            </Card>
          </div>

          {/* Contact and Contributions */}
          <div>
            <Card className="border border-divider/50">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-3">
                  <Users className="h-6 w-6 text-primary" />
                  <h2 className="text-2xl font-semibold text-foreground">
                    Contact and contributions
                  </h2>
                </div>
              </CardHeader>
              <CardBody>
                <p className="mb-4 leading-relaxed text-foreground/80">
                  This platform is designed to be a public good for the research
                  community. If you find issues, have suggestions, or want to
                  contribute improvements, please engage with our open-source
                  repository.
                </p>

                <p className="text-sm italic text-foreground/60">
                  <strong>Disclaimer:</strong> This system is provided as-is for
                  research and educational purposes. While we strive for
                  accuracy and fairness, all AI-generated analyses should be
                  considered as one perspective among many in the research
                  evaluation process.
                </p>
              </CardBody>
            </Card>
          </div>

          {/* spacing */}
          <div className="pb-12" />
        </div>
      </AppShell>
    </ProtectedRoute>
  );
}
