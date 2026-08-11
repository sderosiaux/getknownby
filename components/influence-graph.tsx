import type { CSSProperties } from "react";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

const CONCEPTS = [
  "Cross-platform authority",
  "Target-company penetration",
  "Audience seniority",
  "Topic credibility",
  "Independent voice detection",
  "Vendor and competitor exclusion",
  "Audience overlap",
  "Emerging voice detection",
];

type GraphNode = {
  id: string;
  x: number;
  y: number;
  label: string;
  type: "Person" | "Topic" | "Company" | "Platform" | "Audience";
};

const NODES: GraphNode[] = [
  { id: "person", x: 400, y: 200, label: "M. Lindqvist", type: "Person" },
  { id: "kafka", x: 215, y: 62, label: "Kafka", type: "Topic" },
  { id: "audience", x: 625, y: 95, label: "Staff+ engineers", type: "Audience" },
  { id: "company", x: 645, y: 315, label: "US enterprise", type: "Company" },
  { id: "github", x: 170, y: 310, label: "GitHub", type: "Platform" },
  { id: "newsletter", x: 400, y: 55, label: "Newsletter", type: "Platform" },
  { id: "person2", x: 105, y: 215, label: "D. Ferreira", type: "Person" },
];

const EDGES: Array<{
  from: string;
  to: string;
  label: string;
  delay: number;
}> = [
  { from: "person", to: "kafka", label: "writes about", delay: 0.1 },
  { from: "person", to: "audience", label: "reaches", delay: 0.4 },
  { from: "audience", to: "company", label: "works at", delay: 0.7 },
  { from: "person", to: "github", label: "maintains", delay: 1.0 },
  { from: "person", to: "newsletter", label: "publishes on", delay: 1.3 },
  { from: "person2", to: "kafka", label: "speaks about", delay: 1.6 },
  { from: "person2", to: "person", label: "followed by", delay: 1.9 },
];

const NODE_STYLE: Record<GraphNode["type"], { fill: string; opacity: number }> =
  {
    Person: { fill: "var(--color-ember)", opacity: 0.9 },
    Topic: { fill: "var(--color-ink)", opacity: 0.75 },
    Company: { fill: "var(--color-ink)", opacity: 0.45 },
    Platform: { fill: "var(--color-ink)", opacity: 0.3 },
    Audience: { fill: "var(--color-ink)", opacity: 0.6 },
  };

function nodeById(id: string): GraphNode {
  const node = NODES.find((candidate) => candidate.id === id);
  if (!node) throw new Error(`Unknown graph node: ${id}`);
  return node;
}

export function InfluenceGraph() {
  return (
    <section
      id="influence-graph"
      className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24 scroll-mt-20"
    >
      <Reveal viewEvent="influence_graph_section_view">
        <SectionHeading
          folio="03"
          kicker="The Influence Graph"
          title={
            <>
              Search the market, not a{" "}
              <span className="hl-ember">creator database</span>.
            </>
          }
          intro={
            <p>
              KnownBy models influence across systems, not one social network:{" "}
              <span className="font-mono text-[13px] text-ink">
                Person × Topic × Audience × Company × Independence × Authority
              </span>
              .
            </p>
          }
        />
      </Reveal>

      <div className="grid items-center gap-10 lg:grid-cols-[3fr_2fr]">
        <Reveal delay={0.1} className="constellation-lazy">
          <figure className="rounded-md border border-line bg-card p-4 sm:p-6">
            <svg
              viewBox="0 0 800 400"
              role="img"
              aria-label="Sample influence graph: a person connected to the Kafka topic, a staff-plus engineer audience, a US enterprise, GitHub, and a newsletter."
              className="w-full"
            >
              {EDGES.map((edge) => {
                const a = nodeById(edge.from);
                const b = nodeById(edge.to);
                const midX = (a.x + b.x) / 2;
                const midY = (a.y + b.y) / 2;
                return (
                  <g key={`${edge.from}-${edge.to}`}>
                    <line
                      x1={a.x}
                      y1={a.y}
                      x2={b.x}
                      y2={b.y}
                      className="edge"
                      style={{ "--edge-delay": `${edge.delay}s` } as CSSProperties}
                    />
                    <text
                      x={midX}
                      y={midY - 7}
                      textAnchor="middle"
                      className="fill-ink-faint font-mono text-[10px] uppercase tracking-wider"
                    >
                      {edge.label}
                    </text>
                  </g>
                );
              })}
              {NODES.map((node) => {
                const style = NODE_STYLE[node.type];
                return (
                  <g key={node.id}>
                    {node.type === "Person" && (
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={16}
                        fill="none"
                        stroke="var(--color-ember)"
                        strokeOpacity={0.35}
                        className="node-halo"
                      />
                    )}
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={node.type === "Person" ? 11 : 8}
                      fill={style.fill}
                      fillOpacity={style.opacity}
                    />
                    <text
                      x={node.x}
                      y={node.y + 28}
                      textAnchor="middle"
                      className="fill-ink font-mono text-[12px]"
                    >
                      {node.label}
                    </text>
                    <text
                      x={node.x}
                      y={node.y + 43}
                      textAnchor="middle"
                      className="fill-ink-faint font-mono text-[10px] uppercase tracking-wider"
                    >
                      {node.type}
                    </text>
                  </g>
                );
              })}
            </svg>
          </figure>
        </Reveal>

        <Reveal delay={0.2}>
          <blockquote className="border-l-2 border-ember pl-5">
            <p className="font-display text-2xl leading-snug text-ink">
              The best person for your market might have 8,000 followers, three
              major conference talks, strong GitHub authority, and the exact
              buyers you want.
            </p>
          </blockquote>
          <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-2">
            {CONCEPTS.map((concept) => (
              <li
                key={concept}
                className="flex items-baseline gap-2 text-sm text-ink-soft"
              >
                <span aria-hidden="true" className="text-ember">
                  ·
                </span>
                {concept}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
