export interface PageRange {
  book: string;
  pdf: string;
}

export interface Analogy {
  title: string;
  story: string;
}

export interface VisualDiagram {
  image: string;
  title: string;
  caption: string;
  source_url?: string;
  source_name?: string;
}

export interface Overview {
  analogy: Analogy;
  what_it_is: string;
  diagram_mermaid: string;
  additional_diagrams_mermaid?: string[];
  visual_diagrams?: VisualDiagram[];
  deep_dive_markdown: string;
  exam_traps: string[];
  key_takeaways: string[];
}

export interface McqItem {
  id: string;
  source: string;
  question: string;
  multi_select: boolean;
  exhibit_image: string | null;
  code_block: string | null;
  options: Record<string, string>;
  correct_options: string[];
  why_correct: string;
  why_others_fail: Record<string, string>;
}

export interface EvaluationRubric {
  expected_commands: string[] | Record<string, string[]>;
  required_syntax_elements: string[];
  verification_commands: string[];
  common_mistakes_to_penalize: string[];
  grading_instructions: string;
}

export interface ChapterTestResult {
  bestPct: number;
  lastPct: number;
  bestCorrect: number;
  total: number;
  passed: boolean;
  attempts: number;
  updatedAt: string;
}

export interface PracticalLab {
  id: string;
  title: string;
  difficulty: string;
  scenario: string;
  topology_mermaid: string;
  task_requirements: string[];
  evaluation_rubric: EvaluationRubric;
}

export interface Subsection {
  id: string;
  title: string;
  page_range: PageRange;
  exam_domain: string;
  practical_applicable: boolean;
  topics_covered: string[];
  overview: Overview;
  mcqs: McqItem[];
  practical: PracticalLab[] | null;
}

export interface ChapterData {
  chapter_id: string;
  part: string;
  title: string;
  page_range: PageRange;
  exam_blueprint: {
    v1_2_in_scope: boolean;
    track?: string;
    domains: string[];
  };
  notes_reference: string[];
  subsections: Subsection[];
}

export interface ManifestSubsectionMeta {
  id: string;
  title: string;
  page_range: PageRange;
  exam_domain: string;
  practical_applicable: boolean;
  topics_covered: string[];
  mcq_count?: number;
  practical_count?: number;
}

export interface ManifestChapterMeta {
  chapter_id: string;
  title: string;
  file: string;
  page_range: PageRange;
  v1_2_in_scope: boolean;
  track?: string;
  exam_domains: string[];
  notes_reference: string[];
  subsection_count: number;
  subsections: ManifestSubsectionMeta[];
}

export interface ManifestPart {
  part_id: string;
  title: string;
  v1_2_in_scope: boolean;
  chapters: ManifestChapterMeta[];
}

export interface Manifest {
  project: string;
  exam: string;
  schema_version: string;
  stats: Record<string, unknown>;
  parts: ManifestPart[];
  legacy_reference: {
    title: string;
    file: string;
    v1_2_in_scope: boolean;
    note: string;
  };
  bonus_modules: ManifestChapterMeta[];
}

export interface FlatNavItem {
  kind: 'subsection' | 'legacy';
  id: string;
  title: string;
  chapterId: string;
  chapterTitle: string;
  partTitle: string;
  isBonus: boolean;
  pageRange?: PageRange;
}
