"use client";

import { mockCalisthenicsSkills } from "@/constants/physical-data";
import { usePhysicalTrainingStore } from "@/stores/physical-training-store";

export function CalisthenicsSkills() {
  const trainingMode = usePhysicalTrainingStore((s) => s.trainingMode);

  if (trainingMode !== "calisthenics") {
    return (
      <section className="phys-section-gap-tight" aria-labelledby="skills-heading">
        <div className="phys-container">
          <p className="phys-eyebrow mb-2" id="skills-heading">
            Calisthenics skills
          </p>
          <p className="text-sm text-[var(--phys-text-secondary)]">
            Switch to calisthenics mode in the exercise library to track skill progression.
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {mockCalisthenicsSkills.slice(0, 3).map((skill) => (
              <SkillRow key={skill.id} skill={skill} compact />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="phys-section-gap-tight" aria-labelledby="skills-heading">
      <div className="phys-container">
        <p className="phys-eyebrow mb-4" id="skills-heading">
          Calisthenics skills
        </p>
        <div className="divide-y divide-[var(--phys-border)] border border-[var(--phys-border)]">
          {mockCalisthenicsSkills.map((skill) => (
            <SkillRow key={skill.id} skill={skill} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillRow({
  skill,
  compact,
}: {
  skill: (typeof mockCalisthenicsSkills)[number];
  compact?: boolean;
}) {
  return (
    <div
      className={`bg-[var(--phys-bg-panel)] ${compact ? "phys-panel px-4 py-4" : "px-4 py-5 sm:px-5"}`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-display text-sm uppercase tracking-wide">{skill.name}</p>
          <p className="phys-meta mt-1">{skill.level}</p>
        </div>
        <p className="phys-meta tabular-nums">{skill.progress}%</p>
      </div>
      <div className="phys-skill-track mt-3">
        <div className="phys-skill-fill" style={{ width: `${skill.progress}%` }} />
      </div>
      <div className="mt-2 flex gap-4">
        {skill.reps != null && <span className="phys-meta">{skill.reps} reps</span>}
        {skill.holdSeconds != null && (
          <span className="phys-meta">{skill.holdSeconds}s hold</span>
        )}
      </div>
    </div>
  );
}
