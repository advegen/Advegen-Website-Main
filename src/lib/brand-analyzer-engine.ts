/**
 * BrandAnalyzer 2026 Scoring Engine (v2.1 — Pure, Zero-Network)
 * Source: brandvegen_brandanalyzer_pack_v3
 * - 4 Pillars (35% / 25% / 25% / 15%), 17 Criteria, 0–5 Scale
 * - Mode normalization: 'logo' | 'brand_kit' | 'creative_collateral'
 * - Hard compliance gates (caps): WCAG 2.2 AA (68), 16px Logo (72), Hopkins (70)
 * - Kotler's 5 Positioning Errors + Ries & Trout's 3 Mental-Share Traps
 * - Priority-ordered Diagnostic Archetype Routing
 */

export type AuditMode = 'logo' | 'brand_kit' | 'creative_collateral';

export type PillarId = 'positioning' | 'visual' | 'creative' | 'technical';

export type CriterionDef = {
  id: string;
  label: string;
  pillar: PillarId;
  weight: number;
  modes: readonly AuditMode[];
  anchor: string;
};

export type UploadedAsset = {
  name: string;
  size: number;
  ext: string;
};

export type PillarResult = {
  id: PillarId;
  label: string;
  weightLabel: string;
  percent: number | null;
  activeWeight: number;
};

export type GateFlag = {
  id: string;
  label: string;
  cap: number;
  reason: string;
};

export type ErrorFlag = {
  id: string;
  source: string;
  label: string;
  diagnosis: string;
};

export type ArchetypeResult = {
  name: string;
  diagnosis: string;
  sprint: string;
};

export type AnalysisReport = {
  mode: AuditMode;
  rawScore: number;
  finalScore: number;
  pillars: PillarResult[];
  gates: GateFlag[];
  errorFlags: ErrorFlag[];
  archetype: ArchetypeResult;
  scores: Record<string, number>;
};

export const PILLAR_META: Record<PillarId, { label: string; weightLabel: string }> = {
  positioning: { label: 'Strategic Positioning & Mind-Share', weightLabel: '35%' },
  visual: { label: 'Visual Identity & Distinctive Assets', weightLabel: '25%' },
  creative: { label: 'Scientific Creative & Conversion', weightLabel: '25%' },
  technical: { label: '2026 Technical Craft & Readiness', weightLabel: '15%' },
};

export const CRITERIA: readonly CriterionDef[] = [
  // Pillar 1 — Strategic Positioning (35%)
  { id: 'pos_frame_and_pod', label: 'Frame of Reference, POPs & PODs', pillar: 'positioning', weight: 10, modes: ['logo', 'brand_kit', 'creative_collateral'], anchor: 'Kotler & Keller' },
  { id: 'pos_sacrifice_and_focus', label: 'Sacrifice Law & Focus', pillar: 'positioning', weight: 7, modes: ['brand_kit', 'creative_collateral'], anchor: 'Ries & Trout' },
  { id: 'pos_brand_mantra_and_name', label: 'Name, Mantra & Hierarchy', pillar: 'positioning', weight: 8, modes: ['logo', 'brand_kit', 'creative_collateral'], anchor: 'Neumeier / Keller' },
  { id: 'pos_cep_mental_availability', label: 'Category Entry Points (CEPs)', pillar: 'positioning', weight: 5, modes: ['brand_kit', 'creative_collateral'], anchor: 'Ehrenberg-Bass' },
  { id: 'pos_signature_narrative', label: 'Signature Story & Identity', pillar: 'positioning', weight: 5, modes: ['brand_kit', 'creative_collateral'], anchor: 'Aaker' },

  // Pillar 2 — Visual Identity (25%)
  { id: 'vis_swap_test_uniqueness', label: 'Swap Test & DBA Uniqueness', pillar: 'visual', weight: 8, modes: ['logo', 'brand_kit', 'creative_collateral'], anchor: 'Neumeier / Ehrenberg-Bass' },
  { id: 'vis_six_brand_element_criteria', label: '6 Brand Element Criteria', pillar: 'visual', weight: 7, modes: ['logo', 'brand_kit'], anchor: 'Kotler & Keller' },
  { id: 'vis_hand_test_recognition', label: 'Hand Test & 4-Layer Stack', pillar: 'visual', weight: 5, modes: ['brand_kit', 'creative_collateral'], anchor: 'Neumeier' },
  { id: 'vis_system_consistency', label: 'System Restraint & Consistency', pillar: 'visual', weight: 5, modes: ['brand_kit', 'creative_collateral'], anchor: 'System1 / IPA' },

  // Pillar 3 — Scientific Creative (25%)
  { id: 'mkt_hopkins_headline_and_specificity', label: 'Headline Targeting & Specificity', pillar: 'creative', weight: 8, modes: ['creative_collateral'], anchor: 'Claude Hopkins' },
  { id: 'mkt_first_3s_hook_and_linkage', label: 'First-3s Hook & Brand Linkage', pillar: 'creative', weight: 6, modes: ['creative_collateral'], anchor: 'Lumen / Kantar' },
  { id: 'mkt_tone_individuality', label: 'Tone Individuality & Trust', pillar: 'creative', weight: 5, modes: ['brand_kit', 'creative_collateral'], anchor: 'Hopkins / Kotler' },
  { id: 'mkt_keyed_measurement_and_synergy', label: 'Keyed Attribution & GEO', pillar: 'creative', weight: 6, modes: ['brand_kit', 'creative_collateral'], anchor: 'Hopkins / Kantar' },

  // Pillar 4 — 2026 Technical Craft (15%)
  { id: 'tech_wcag_contrast_and_type', label: 'WCAG 2.2 AA Contrast & Type', pillar: 'technical', weight: 5, modes: ['brand_kit', 'creative_collateral'], anchor: 'W3C WCAG 2.2' },
  { id: 'tech_responsive_logo_tiers', label: '3-Tier Responsive SVG & Favicon', pillar: 'technical', weight: 5, modes: ['logo', 'brand_kit'], anchor: 'NN/g' },
  { id: 'tech_dark_mode_and_tokens', label: 'Dark-Mode Variants & Tokens', pillar: 'technical', weight: 3, modes: ['logo', 'brand_kit'], anchor: 'Visual Identity 2026' },
  { id: 'tech_non_color_and_motion', label: 'Non-Color Signaling & Motion', pillar: 'technical', weight: 2, modes: ['brand_kit', 'creative_collateral'], anchor: 'W3C WCAG 2.2' },
] as const;

export function inferAuditMode(files: UploadedAsset[]): AuditMode {
  if (files.length === 0) return 'brand_kit';
  const joined = files.map((f) => f.name.toLowerCase()).join(' ');
  const exts = files.map((f) => f.ext);
  const hasGuide = /guide|book|manual|kit|handbook|style/.test(joined) || exts.some((e) => ['pdf', 'doc', 'docx', 'ppt', 'pptx'].includes(e));
  const hasCollateral = /post|banner|story|ad|deck|social|template|flyer|campaign/.test(joined);
  if (hasGuide || files.length >= 3) return 'brand_kit';
  if (hasCollateral) return 'creative_collateral';
  return 'logo';
}

export function deriveScoresFromFiles(files: UploadedAsset[]): Record<string, number> {
  const names = files.map((f) => f.name.toLowerCase()).join(' ');
  const exts = files.map((f) => f.ext);
  const hasLogo = /logo|mark|wordmark|icon/.test(names) || exts.some((e) => ['svg', 'png', 'jpg', 'jpeg', 'webp', 'ai', 'eps'].includes(e));
  const hasSvg = exts.includes('svg') || exts.includes('ai') || exts.includes('eps');
  const hasGuide = /guide|book|brand|manual|kit|style|positioning|strategy/.test(names) || exts.some((e) => ['pdf', 'doc', 'docx', 'ppt', 'pptx', 'md', 'txt'].includes(e));
  const hasColor = /colou?r|palette|swatch|token|theme/.test(names) || exts.includes('json') || exts.includes('css');
  const hasFont = /font|type|typeface|specimen/.test(names) || exts.some((e) => ['ttf', 'otf', 'woff', 'woff2'].includes(e));
  const hasDarkVariant = /dark|white|reverse|invert|mono|black/.test(names);
  const hasFavicon = /favicon|icon|16|32|mark|symbol/.test(names);
  const hasCreative = /post|banner|story|ad|deck|social|template|campaign|flyer/.test(names);
  const hasMultiple = files.length >= 2;
  const hasRichKit = files.length >= 4;

  if (files.length === 0) {
    return Object.fromEntries(CRITERIA.map((c) => [c.id, 0]));
  }

  return {
    pos_frame_and_pod: hasGuide ? 4 : hasLogo ? 3 : 2,
    pos_sacrifice_and_focus: hasGuide ? 4 : 2,
    pos_brand_mantra_and_name: hasGuide && hasLogo ? 4 : hasLogo ? 3 : 2,
    pos_cep_mental_availability: hasGuide && hasCreative ? 4 : hasCreative ? 3 : 2,
    pos_signature_narrative: hasGuide ? 3 : 2,

    vis_swap_test_uniqueness: hasSvg ? 4 : hasLogo ? 3 : 2,
    vis_six_brand_element_criteria: hasSvg && hasGuide ? 4 : hasLogo ? 3 : 1,
    vis_hand_test_recognition: hasColor && hasFont ? 4 : hasMultiple ? 3 : 2,
    vis_system_consistency: hasRichKit && hasColor && hasFont ? 4 : hasColor || hasFont ? 3 : 2,

    mkt_hopkins_headline_and_specificity: hasCreative && hasGuide ? 3 : hasCreative ? 2 : 1,
    mkt_first_3s_hook_and_linkage: hasCreative ? 3 : 2,
    mkt_tone_individuality: hasGuide ? 3 : 2,
    mkt_keyed_measurement_and_synergy: hasGuide && hasCreative ? 3 : 2,

    tech_wcag_contrast_and_type: hasColor && hasFont ? 4 : hasColor || hasFont ? 3 : 2,
    tech_responsive_logo_tiers: hasSvg && hasFavicon ? 5 : hasSvg ? 4 : hasLogo ? 2 : 1,
    tech_dark_mode_and_tokens: hasDarkVariant && hasColor ? 5 : hasDarkVariant || hasColor ? 3 : 1,
    tech_non_color_and_motion: hasGuide ? 3 : 2,
  };
}

export function runBrandAnalysis(files: UploadedAsset[], overrideMode?: AuditMode): AnalysisReport {
  const mode = overrideMode ?? inferAuditMode(files);
  const scores = deriveScoresFromFiles(files);
  const active = CRITERIA.filter((c) => c.modes.includes(mode));

  const pillars: PillarResult[] = (['positioning', 'visual', 'creative', 'technical'] as PillarId[]).map((pid) => {
    const pActive = active.filter((c) => c.pillar === pid);
    const activeWeight = pActive.reduce((s, c) => s + c.weight, 0);
    if (activeWeight === 0) {
      return { id: pid, label: PILLAR_META[pid].label, weightLabel: PILLAR_META[pid].weightLabel, percent: null, activeWeight: 0 };
    }
    const weighted = pActive.reduce((s, c) => s + ((scores[c.id] ?? 0) / 5) * c.weight, 0);
    return {
      id: pid,
      label: PILLAR_META[pid].label,
      weightLabel: PILLAR_META[pid].weightLabel,
      percent: Math.round((weighted / activeWeight) * 100),
      activeWeight,
    };
  });

  const totalActiveWeight = active.reduce((s, c) => s + c.weight, 0);
  const rawScore = totalActiveWeight
    ? Math.round((active.reduce((s, c) => s + ((scores[c.id] ?? 0) / 5) * c.weight, 0) / totalActiveWeight) * 100)
    : 0;

  // Hard Compliance Gates (Score Caps)
  const gates: GateFlag[] = [];
  if ((mode === 'brand_kit' || mode === 'creative_collateral') && (scores.tech_wcag_contrast_and_type ?? 0) <= 1) {
    gates.push({
      id: 'gate_wcag_contrast',
      label: 'WCAG 2.2 AA Contrast & Type',
      cap: 68,
      reason: 'Contrast or web body type floor missing creates accessibility and usability liability.',
    });
  }
  if ((mode === 'logo' || mode === 'brand_kit') && (scores.tech_responsive_logo_tiers ?? 0) <= 1) {
    gates.push({
      id: 'gate_16px_logo',
      label: '16px Logo Legibility',
      cap: 72,
      reason: 'Unsimplified logo at small mobile sizes loses up to 40% recognition speed (NN/g).',
    });
  }
  if (mode === 'creative_collateral' && (scores.mkt_hopkins_headline_and_specificity ?? 0) <= 1) {
    gates.push({
      id: 'gate_hopkins_specificity',
      label: 'Hopkins Specificity Gate',
      cap: 70,
      reason: 'Creative relies on unsubstantiated generalities instead of concrete proof.',
    });
  }

  const lowestCap = gates.length ? Math.min(...gates.map((g) => g.cap)) : 100;
  const finalScore = Math.min(rawScore, lowestCap);

  // Forefather Error Flags
  const errorFlags: ErrorFlag[] = [];
  if ((scores.pos_frame_and_pod ?? 0) <= 2) {
    errorFlags.push({ id: 'err_underpositioning', source: 'Kotler', label: 'Underpositioning', diagnosis: 'Buyers see a vague offer with no clear reason to choose you over competitors.' });
  }
  if ((scores.pos_frame_and_pod ?? 0) >= 3 && (scores.pos_sacrifice_and_focus ?? 0) >= 4 && (scores.pos_cep_mental_availability ?? 0) <= 2) {
    errorFlags.push({ id: 'err_overpositioning', source: 'Kotler', label: 'Overpositioning', diagnosis: 'Brand image feels too narrow, risking missed buying occasions.' });
  }
  if ((scores.pos_brand_mantra_and_name ?? 0) <= 2 && (scores.vis_system_consistency ?? 0) <= 2) {
    errorFlags.push({ id: 'err_confused', source: 'Kotler / Ries & Trout', label: 'Confused Positioning', diagnosis: 'Conflicting cues or visual drift weaken recall in the buyer mind.' });
  }
  if ((scores.pos_cep_mental_availability ?? 0) <= 1) {
    errorFlags.push({ id: 'err_irrelevant', source: 'Kotler', label: 'Irrelevant Positioning', diagnosis: 'Claims do not connect to real buying occasions or triggers.' });
  }
  if ((scores.mkt_hopkins_headline_and_specificity ?? 0) <= 2 && mode === 'creative_collateral') {
    errorFlags.push({ id: 'err_doubtful', source: 'Kotler / Hopkins', label: 'Doubtful Positioning', diagnosis: 'Claims lack specific factual substantiators.' });
  }
  if ((scores.pos_sacrifice_and_focus ?? 0) <= 2 && mode !== 'logo') {
    errorFlags.push({ id: 'err_line_ext', source: 'Ries & Trout', label: 'Line-Extension Trap', diagnosis: 'Trying to serve too many audiences dilutes the core mental position.' });
  }
  if (((scores.vis_system_consistency ?? 0) <= 2 || (scores.mkt_tone_individuality ?? 0) <= 2) && mode !== 'logo') {
    errorFlags.push({ id: 'err_fwmts', source: 'Ries & Trout', label: 'F.W.M.T.S. Consistency Drift', diagnosis: 'Inconsistent voice or visual cues weaken long-term compounding.' });
  }

  // Diagnostic Archetype Routing (Strict Priority 1 -> 5)
  const p1 = pillars.find((p) => p.id === 'positioning')?.percent ?? 100;
  const p2 = pillars.find((p) => p.id === 'visual')?.percent ?? 100;
  const p3 = pillars.find((p) => p.id === 'creative')?.percent;
  const p4 = pillars.find((p) => p.id === 'technical')?.percent ?? 100;
  const techGateFailed = gates.some((g) => g.id === 'gate_wcag_contrast' || g.id === 'gate_16px_logo');

  let archetype: ArchetypeResult;
  if (p1 < 60 && (scores.vis_swap_test_uniqueness ?? 0) <= 2) {
    archetype = {
      name: 'Invisible Commodity',
      diagnosis: 'No defensible mental niche and weak Swap Test distinctiveness. Marketing spend risks subsidizing category leaders.',
      sprint: 'Start with a Brand Strategy & Positioning Sprint.',
    };
  } else if (p1 >= 70 && p2 < 60) {
    archetype = {
      name: 'Brand-Gap Disconnect',
      diagnosis: 'Strong strategic foundation undermined by weak visual distinctiveness or consistency.',
      sprint: 'Prioritise a Visual Identity & Distinctive Assets Sprint.',
    };
  } else if (p3 !== null && p3 !== undefined && p3 < 60) {
    archetype = {
      name: 'Unmeasured Creative Drift',
      diagnosis: 'Creative lacks Hopkins specificity, strong early brand linkage, or clear conversion tracking.',
      sprint: 'Focus on Creative Messaging & Conversion Architecture.',
    };
  } else if (p4 < 60 || techGateFailed) {
    archetype = {
      name: '2026 Digital & Accessibility Liability',
      diagnosis: 'Missing SVG logo tiers, dark-mode tokens, or WCAG 2.2 AA contrast floors.',
      sprint: 'Run a Responsive Identity & Technical Hygiene Upgrade.',
    };
  } else if (finalScore >= 80 && pillars.every((p) => p.percent === null || p.percent >= 75) && gates.length === 0) {
    archetype = {
      name: 'Charismatic Compounder',
      diagnosis: 'Grounded in primary brand theory and 2026 technical readiness. Ready to compound equity.',
      sprint: 'Scale cross-channel consistency and ongoing content.',
    };
  } else {
    const activePillars = pillars.filter((p) => p.percent !== null) as Array<PillarResult & { percent: number }>;
    const lowest = activePillars.sort((a, b) => a.percent - b.percent)[0];
    archetype = {
      name: 'Mixed-Profile Brand',
      diagnosis: lowest
        ? `Strong baseline in parts, with ${lowest.label} (${lowest.percent}%) as your highest-leverage upgrade.`
        : 'Upload at least one asset to generate a full profile diagnosis.',
      sprint: 'Book a discovery call to turn these findings into a focused scope.',
    };
  }

  return { mode, rawScore, finalScore, pillars, gates, errorFlags, archetype, scores };
}
