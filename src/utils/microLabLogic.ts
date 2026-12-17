export type SqlStepId = 'all' | 'filter' | 'aggregate' | 'insight';
export type ExcelFormulaId = 'xlookup' | 'sumifs' | 'if';
export type MicroLabTab = 'sql' | 'excel' | 'mece';

export interface WorkforceRow {
  employee: string;
  department: 'Operations' | 'Analytics' | 'Sales' | 'People Ops';
  tenureYrs: number;
  engagementPct: number;
  attritionRisk: 'High' | 'Low';
  riskScore: number;
}

export const WORKFORCE_DATASET: WorkforceRow[] = [
  { employee: 'A. Wanjiku', department: 'Operations', tenureYrs: 3.2, engagementPct: 78, attritionRisk: 'Low', riskScore: 32 },
  { employee: 'D. Omondi', department: 'Operations', tenureYrs: 0.9, engagementPct: 54, attritionRisk: 'High', riskScore: 84 },
  { employee: 'M. Muthoni', department: 'Analytics', tenureYrs: 2.4, engagementPct: 82, attritionRisk: 'Low', riskScore: 28 },
  { employee: 'K. Kiprop', department: 'Sales', tenureYrs: 1.1, engagementPct: 49, attritionRisk: 'High', riskScore: 89 },
  { employee: 'S. Achieng', department: 'Sales', tenureYrs: 0.7, engagementPct: 52, attritionRisk: 'High', riskScore: 86 },
  { employee: 'R. Otieno', department: 'People Ops', tenureYrs: 4.1, engagementPct: 88, attritionRisk: 'Low', riskScore: 19 }
];

export interface SqlStepResult {
  id: SqlStepId;
  label: string;
  query: string;
  explanation: string;
  columns: { key: string; label: string; align?: 'left' | 'right' }[];
  rows: Record<string, string | number>[];
}

export function runWorkforceSqlStep(
  step: SqlStepId,
  dataset: WorkforceRow[] = WORKFORCE_DATASET
): SqlStepResult {
  if (step === 'filter') {
    const filtered = dataset
      .filter((r) => r.attritionRisk === 'High')
      .sort((a, b) => b.riskScore - a.riskScore)
      .map((r) => ({
        employee: r.employee,
        department: r.department,
        tenureYrs: r.tenureYrs.toFixed(1),
        engagementPct: `${r.engagementPct}%`,
        attritionRisk: r.attritionRisk,
        riskScore: r.riskScore
      }));

    return {
      id: 'filter',
      label: 'Filter High Risk',
      query: [
        'SELECT employee, department, tenure_yrs, engagement_pct, risk_score',
        'FROM `carch_hr.workforce_pulse`',
        "WHERE attrition_risk = 'High'",
        'ORDER BY risk_score DESC;'
      ].join('\n'),
      explanation:
        'Isolates early-tenure flight risk (all under 1.2 years) before department averages mask acute attrition pockets.',
      columns: [
        { key: 'employee', label: 'Employee' },
        { key: 'department', label: 'Department' },
        { key: 'tenureYrs', label: 'Tenure (Yrs)', align: 'right' },
        { key: 'engagementPct', label: 'Engagement', align: 'right' },
        { key: 'attritionRisk', label: 'Risk Tier' },
        { key: 'riskScore', label: 'Risk Score', align: 'right' }
      ],
      rows: filtered
    };
  }

  if (step === 'aggregate') {
    const byDept = new Map<string, WorkforceRow[]>();
    for (const row of dataset) {
      const group = byDept.get(row.department) || [];
      group.push(row);
      byDept.set(row.department, group);
    }

    const aggregated = Array.from(byDept.entries())
      .map(([department, rows]) => {
        const avgEngagement =
          rows.reduce((sum, item) => sum + item.engagementPct, 0) / rows.length;
        const highRiskCount = rows.filter((item) => item.attritionRisk === 'High').length;
        return {
          department,
          headcount: rows.length,
          avgEngagement: `${avgEngagement.toFixed(1)}%`,
          highRiskCount
        };
      })
      .sort((a, b) => b.highRiskCount - a.highRiskCount || a.department.localeCompare(b.department));

    return {
      id: 'aggregate',
      label: 'Aggregate by Dept',
      query: [
        'SELECT department,',
        '       COUNT(*) AS headcount,',
        '       ROUND(AVG(engagement_pct), 1) AS avg_engagement,',
        "       COUNTIF(attrition_risk = 'High') AS high_risk_count",
        'FROM `carch_hr.workforce_pulse`',
        'GROUP BY department',
        'ORDER BY high_risk_count DESC;'
      ].join('\n'),
      explanation:
        'Reveals Sales (100% high-risk concentration) and Operations (50%) as immediate intervention priorities over broad HR initiatives.',
      columns: [
        { key: 'department', label: 'Department' },
        { key: 'headcount', label: 'Headcount', align: 'right' },
        { key: 'avgEngagement', label: 'Avg Engagement', align: 'right' },
        { key: 'highRiskCount', label: 'High-Risk Count', align: 'right' }
      ],
      rows: aggregated
    };
  }

  if (step === 'insight') {
    const highRiskByDept = new Map<string, WorkforceRow[]>();
    for (const row of dataset) {
      if (row.attritionRisk === 'High') {
        const group = highRiskByDept.get(row.department) || [];
        group.push(row);
        highRiskByDept.set(row.department, group);
      }
    }

    const insights = Array.from(highRiskByDept.entries())
      .map(([department, rows]) => {
        const avgTenure = rows.reduce((sum, item) => sum + item.tenureYrs, 0) / rows.length;
        return {
          department,
          highRiskStaff: rows.length,
          avgRiskTenure: `${avgTenure.toFixed(2)} yrs`,
          recommendedAction:
            rows.length >= 2
              ? '90-Day Cohort Onboarding Redesign'
              : 'Structured Manager Check-In Cadence'
        };
      })
      .sort((a, b) => b.highRiskStaff - a.highRiskStaff);

    return {
      id: 'insight',
      label: 'Executive Insight',
      query: [
        'SELECT department,',
        '       COUNT(*) AS high_risk_staff,',
        '       ROUND(AVG(tenure_yrs), 2) AS avg_risk_tenure,',
        "       CASE WHEN COUNT(*) >= 2 THEN '90-Day Cohort Onboarding Redesign'",
        "            ELSE 'Structured Manager Check-In Cadence' END AS recommended_action",
        'FROM `carch_hr.workforce_pulse`',
        "WHERE attrition_risk = 'High'",
        'GROUP BY department;'
      ].join('\n'),
      explanation:
        'Converts raw pulse scores into targeted 90-day Sales onboarding redesign instead of unfocused company-wide perks.',
      columns: [
        { key: 'department', label: 'Department' },
        { key: 'highRiskStaff', label: 'At-Risk Staff', align: 'right' },
        { key: 'avgRiskTenure', label: 'Avg Risk Tenure', align: 'right' },
        { key: 'recommendedAction', label: 'Recommended Executive Action' }
      ],
      rows: insights
    };
  }

  return {
    id: 'all',
    label: 'All Rows',
    query: [
      'SELECT employee, department, tenure_yrs, engagement_pct, attrition_risk, risk_score',
      'FROM `carch_hr.workforce_pulse`',
      'LIMIT 6;'
    ].join('\n'),
    explanation:
      'Baseline 6-row workforce telemetry table—select a transformation step above to filter, aggregate, or synthesize executive actions.',
    columns: [
      { key: 'employee', label: 'Employee' },
      { key: 'department', label: 'Department' },
      { key: 'tenureYrs', label: 'Tenure (Yrs)', align: 'right' },
      { key: 'engagementPct', label: 'Engagement', align: 'right' },
      { key: 'attritionRisk', label: 'Risk Tier' },
      { key: 'riskScore', label: 'Risk Score', align: 'right' }
    ],
    rows: dataset.map((r) => ({
      employee: r.employee,
      department: r.department,
      tenureYrs: r.tenureYrs.toFixed(1),
      engagementPct: `${r.engagementPct}%`,
      attritionRisk: r.attritionRisk,
      riskScore: r.riskScore
    }))
  };
}

export interface ExcelSampleRow {
  rowNum: number;
  employee: string;
  department: string;
  tenureYrs: number;
  engagementPct: number;
  riskTier: 'Low' | 'High';
}

export const EXCEL_SAMPLE_ROWS: ExcelSampleRow[] = [
  { rowNum: 2, employee: 'A. Wanjiku', department: 'Operations', tenureYrs: 3.2, engagementPct: 78, riskTier: 'Low' },
  { rowNum: 3, employee: 'D. Omondi', department: 'Operations', tenureYrs: 0.9, engagementPct: 54, riskTier: 'High' },
  { rowNum: 4, employee: 'M. Muthoni', department: 'Analytics', tenureYrs: 2.4, engagementPct: 82, riskTier: 'Low' },
  { rowNum: 5, employee: 'K. Kiprop', department: 'Sales', tenureYrs: 1.1, engagementPct: 49, riskTier: 'High' },
  { rowNum: 6, employee: 'S. Achieng', department: 'Sales', tenureYrs: 0.7, engagementPct: 52, riskTier: 'High' }
];

export interface ExcelFormulaSpec {
  id: ExcelFormulaId;
  label: string;
  formula: string;
  resultLabel: string;
  resultValue: string;
  explanation: string;
  highlightedCells: { rowNum: number; colKey: keyof ExcelSampleRow; role: 'lookup' | 'result' }[];
}

export function getExcelFormulaSpec(formulaId: ExcelFormulaId): ExcelFormulaSpec {
  if (formulaId === 'xlookup') {
    return {
      id: 'xlookup',
      label: 'XLOOKUP',
      formula: '=XLOOKUP("K. Kiprop", A2:A6, E2:E6, "Not Found")',
      resultLabel: 'Returned Risk Tier (E5)',
      resultValue: 'High',
      explanation:
        'Replaces fragile column-index VLOOKUP formulas when reconciling employee IDs across disconnected HR and payroll exports.',
      highlightedCells: [
        { rowNum: 5, colKey: 'employee', role: 'lookup' },
        { rowNum: 5, colKey: 'riskTier', role: 'result' }
      ]
    };
  }

  if (formulaId === 'sumifs') {
    return {
      id: 'sumifs',
      label: 'SUMIFS',
      formula: '=SUMIFS(C2:C6, B2:B6, "Sales", E2:E6, "High")',
      resultLabel: 'Combined At-Risk Sales Tenure',
      resultValue: '1.8 yrs',
      explanation:
        'Multi-criteria summation isolates combined tenure exposure inside high-risk Sales cohorts without manual pivot table copies.',
      highlightedCells: [
        { rowNum: 5, colKey: 'department', role: 'lookup' },
        { rowNum: 5, colKey: 'riskTier', role: 'lookup' },
        { rowNum: 5, colKey: 'tenureYrs', role: 'result' },
        { rowNum: 6, colKey: 'department', role: 'lookup' },
        { rowNum: 6, colKey: 'riskTier', role: 'lookup' },
        { rowNum: 6, colKey: 'tenureYrs', role: 'result' }
      ]
    };
  }

  return {
    id: 'if',
    label: 'IF',
    formula: '=IF(AND(C3<1.5, D3<60), "Priority Onboarding", "Standard Track")',
    resultLabel: 'Intervention Flag (Row 3 · D. Omondi)',
    resultValue: 'Priority Onboarding',
    explanation:
      'Encodes deterministic threshold rules directly into automated audit workbooks so operations leads trigger early check-ins consistently.',
    highlightedCells: [
      { rowNum: 3, colKey: 'tenureYrs', role: 'lookup' },
      { rowNum: 3, colKey: 'engagementPct', role: 'lookup' },
      { rowNum: 3, colKey: 'riskTier', role: 'result' }
    ]
  };
}

export interface MeceTreeBranch {
  id: string;
  code: string;
  title: string;
  kpiLabel: string;
  kpiValue: string;
  drivers: string[];
}

export const MECE_DROP_OFF_TREE: {
  title: string;
  subtitle: string;
  branches: MeceTreeBranch[];
} = {
  title: 'Youth Cohort Drop-Off (BSM × Make What Matters)',
  subtitle:
    'Mutually Exclusive, Collectively Exhaustive diagnostic decomposition for 6-month Global Incubator execution.',
  branches: [
    {
      id: 'onboarding',
      code: 'Branch 01',
      title: 'Onboarding & Expectation Alignment',
      kpiLabel: 'Week-2 Activation Rate',
      kpiValue: 'Target ≥ 85%',
      drivers: [
        'Ambiguous sprint deliverables during Weeks 1–2 intake',
        'Schedule conflict between university coursework and incubator milestones',
        'Missing baseline founder readiness diagnostic at cohort entry'
      ]
    },
    {
      id: 'behavioral',
      code: 'Branch 02',
      title: 'Behavioral Safety & Cognitive Load',
      kpiLabel: 'Bi-Weekly Check-In & Confidence Delta',
      kpiValue: 'Target ≥ +18%',
      drivers: [
        'Hesitation to share early-stage prototypes in peer critiques',
        'Relational uncertainty inside small accountability pods',
        'Unstructured feedback loops triggering silent disengagement'
      ]
    },
    {
      id: 'ops',
      code: 'Branch 03',
      title: 'Operational Cadence & Tooling Friction',
      kpiLabel: 'Mentor Touchpoint SLA & Deliverable Cadence',
      kpiValue: 'SLA ≤ 48 hrs',
      drivers: [
        'Fragmented WhatsApp updates instead of centralized milestone tracking',
        'Uneven mentor follow-up frequency across challenge tracks',
        'Connectivity constraints during extended synchronous studio sessions'
      ]
    }
  ]
};
