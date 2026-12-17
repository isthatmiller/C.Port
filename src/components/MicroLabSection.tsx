import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronRight, Database, GitBranch, Table2 } from 'lucide-react';
import {
  EXCEL_SAMPLE_ROWS,
  ExcelFormulaId,
  ExcelSampleRow,
  getExcelFormulaSpec,
  MECE_DROP_OFF_TREE,
  MicroLabTab,
  runWorkforceSqlStep,
  SqlStepId
} from '../utils/microLabLogic';

const TAB_ITEMS: { id: MicroLabTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'sql', label: 'SQL & BigQuery', icon: Database },
  { id: 'excel', label: 'Excel Logic', icon: Table2 },
  { id: 'mece', label: 'MECE Issue Tree', icon: GitBranch }
];

const SQL_BUTTONS: { id: Exclude<SqlStepId, 'all'>; label: string }[] = [
  { id: 'filter', label: 'Filter High Risk' },
  { id: 'aggregate', label: 'Aggregate by Dept' },
  { id: 'insight', label: 'Executive Insight' }
];

const EXCEL_BUTTONS: { id: ExcelFormulaId; label: string }[] = [
  { id: 'xlookup', label: 'XLOOKUP' },
  { id: 'sumifs', label: 'SUMIFS' },
  { id: 'if', label: 'IF' }
];

interface MicroLabSectionProps {
  activeTab?: MicroLabTab;
  onTabChange?: (tab: MicroLabTab) => void;
  isTourHighlighted?: boolean;
  highlightExcelControls?: boolean;
}

export function MicroLabSection({
  activeTab: controlledTab,
  onTabChange,
  isTourHighlighted = false,
  highlightExcelControls = false
}: MicroLabSectionProps) {
  const [internalTab, setInternalTab] = useState<MicroLabTab>('sql');
  const activeTab = controlledTab ?? internalTab;
  const setActiveTab = (tab: MicroLabTab) => {
    setInternalTab(tab);
    onTabChange?.(tab);
  };

  const [sqlStep, setSqlStep] = useState<SqlStepId>('all');
  const [excelFormula, setExcelFormula] = useState<ExcelFormulaId>('xlookup');
  const [expandedBranches, setExpandedBranches] = useState<Record<string, boolean>>({
    onboarding: true,
    behavioral: false,
    ops: false
  });

  const sqlResult = useMemo(() => runWorkforceSqlStep(sqlStep), [sqlStep]);
  const excelSpec = useMemo(() => getExcelFormulaSpec(excelFormula), [excelFormula]);

  const toggleBranch = (branchId: string) => {
    setExpandedBranches((prev) => ({
      ...prev,
      [branchId]: !prev[branchId]
    }));
  };

  const getCellHighlight = (rowNum: number, colKey: keyof ExcelSampleRow) => {
    const match = excelSpec.highlightedCells.find(
      (cell) => cell.rowNum === rowNum && cell.colKey === colKey
    );
    if (!match) return '';
    if (match.role === 'result') {
      return 'bg-[#047857]/12 dark:bg-[#10B981]/15 text-[#047857] dark:text-[#10B981] font-semibold ring-1 ring-inset ring-[#047857]/40 dark:ring-[#10B981]/40';
    }
    return 'bg-[#141313]/5 dark:bg-[#e5e2e1]/10 text-[#141313] dark:text-[#e5e2e1] font-medium ring-1 ring-inset ring-[#141313]/25 dark:ring-[#e5e2e1]/25';
  };

  return (
    <section
      id="micro-lab"
      className={`scroll-mt-20 max-w-6xl mx-auto px-4 sm:px-6 py-20 space-y-10 border-t border-[#ded9d0] dark:border-[#262626] transition-all duration-300 ${
        isTourHighlighted
          ? 'rounded-2xl ring-2 ring-[#047857]/60 dark:ring-[#10B981]/60 ring-offset-4 ring-offset-[#FAF8F5] dark:ring-offset-[#0e0e0e]'
          : ''
      }`}
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-3">
          <div className="text-xs font-mono uppercase tracking-[0.18em] text-[#047857] dark:text-[#10B981]">
            Hands-On Workbench // Interactive Micro-Lab
          </div>
          <h2
            style={{ fontFamily: 'var(--font-serif)' }}
            className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#141313] dark:text-[#e5e2e1]"
          >
            Interactive Technical Micro-Lab
          </h2>
          <div className="w-12 h-px bg-[#141313]/30 dark:bg-[#e5e2e1]/30" />
        </div>

        {/* Minimalist 3-Tab Segmented Switcher */}
        <div
          role="tablist"
          aria-label="Technical Micro-Lab Tabs"
          className="inline-grid grid-cols-3 gap-1 p-1 rounded-lg border border-[#ded9d0] dark:border-[#262626] bg-[#f2eee7] dark:bg-[#121212] self-start md:self-auto"
        >
          {TAB_ITEMS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 sm:px-4 py-2 rounded-md text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-[#141313] dark:bg-[#e5e2e1] text-[#FAF8F5] dark:text-[#0e0e0e]'
                    : 'text-[#55524e] dark:text-[#c4c7c8] hover:text-[#141313] dark:hover:text-[#e5e2e1]'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Panel */}
      <div className="rounded-xl border border-[#ded9d0] dark:border-[#262626] bg-white dark:bg-[#121212] overflow-hidden">
        {/* TAB 1: SQL & BigQuery */}
        {activeTab === 'sql' && (
          <div className="p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#ded9d0] dark:border-[#262626] pb-5">
              <div>
                <h3
                  style={{ fontFamily: 'var(--font-serif)' }}
                  className="text-xl font-semibold text-[#141313] dark:text-[#e5e2e1]"
                >
                  Workforce Attrition Pulse — SQL &amp; BigQuery Studio
                </h3>
                <p className="text-xs text-[#55524e] dark:text-[#c4c7c8] mt-1">
                  Click any transformation step below to execute the query and inspect the live result set.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {SQL_BUTTONS.map((btn) => {
                  const isActive = sqlStep === btn.id;
                  return (
                    <button
                      key={btn.id}
                      type="button"
                      onClick={() => setSqlStep(btn.id)}
                      className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap ${
                        isActive
                          ? 'bg-[#141313] dark:bg-[#e5e2e1] text-[#FAF8F5] dark:text-[#0e0e0e] border-transparent'
                          : 'border-[#ded9d0] dark:border-[#262626] bg-[#FAF8F5] dark:bg-[#0e0e0e] text-[#141313] dark:text-[#e5e2e1] hover:border-[#141313]/40 dark:hover:border-[#e5e2e1]/40'
                      }`}
                    >
                      {btn.label}
                    </button>
                  );
                })}
                {sqlStep !== 'all' && (
                  <button
                    type="button"
                    onClick={() => setSqlStep('all')}
                    className="px-2.5 py-2 text-xs text-[#55524e] dark:text-[#c4c7c8] underline hover:text-[#141313] dark:hover:text-[#e5e2e1]"
                  >
                    Reset 6 Rows
                  </button>
                )}
              </div>
            </div>

            {/* Highlighted SQL Code Block + 1-Line Consulting Explanation */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-5 space-y-4">
                <div className="rounded-lg border border-[#ded9d0] dark:border-[#262626] bg-[#FAF8F5] dark:bg-[#0e0e0e] p-4 space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-mono text-[#047857] dark:text-[#10B981]">
                    <span>BIGQUERY SQL</span>
                    <span>{sqlResult.rows.length} ROW{sqlResult.rows.length === 1 ? '' : 'S'}</span>
                  </div>
                  <pre className="text-xs font-mono leading-relaxed text-[#141313] dark:text-[#e5e2e1] overflow-x-auto whitespace-pre-wrap">
                    <code>{sqlResult.query}</code>
                  </pre>
                </div>

                <div className="rounded-lg border border-[#047857]/30 dark:border-[#10B981]/30 bg-[#047857]/5 dark:bg-[#10B981]/10 p-4 space-y-1">
                  <div className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#047857] dark:text-[#10B981]">
                    Consulting Takeaway
                  </div>
                  <p className="text-sm leading-relaxed text-[#141313] dark:text-[#e5e2e1]">
                    {sqlResult.explanation}
                  </p>
                </div>
              </div>

              {/* Live Result Table */}
              <div className="lg:col-span-7 overflow-x-auto rounded-lg border border-[#ded9d0] dark:border-[#262626]">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-[#ded9d0] dark:border-[#262626] bg-[#FAF8F5] dark:bg-[#0e0e0e]">
                      {sqlResult.columns.map((col) => (
                        <th
                          key={col.key}
                          className={`py-3 px-3.5 font-mono text-[11px] uppercase tracking-wider text-[#55524e] dark:text-[#c4c7c8] whitespace-nowrap ${
                            col.align === 'right' ? 'text-right' : 'text-left'
                          }`}
                        >
                          {col.label}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#ded9d0] dark:divide-[#262626]">
                    {sqlResult.rows.map((row, rowIdx) => (
                      <tr
                        key={rowIdx}
                        className="hover:bg-[#FAF8F5]/70 dark:hover:bg-[#0e0e0e]/60 transition-colors"
                      >
                        {sqlResult.columns.map((col) => {
                          const val = row[col.key];
                          const isHighRisk = col.key === 'attritionRisk' && val === 'High';
                          return (
                            <td
                              key={col.key}
                              className={`py-3 px-3.5 tabular-nums whitespace-nowrap ${
                                col.align === 'right' ? 'text-right' : 'text-left'
                              } ${
                                isHighRisk
                                  ? 'font-semibold text-[#047857] dark:text-[#10B981]'
                                  : 'text-[#141313] dark:text-[#e5e2e1]'
                              }`}
                            >
                              {val}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: Excel Logic */}
        {activeTab === 'excel' && (
          <div className="p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#ded9d0] dark:border-[#262626] pb-5">
              <div>
                <h3
                  style={{ fontFamily: 'var(--font-serif)' }}
                  className="text-xl font-semibold text-[#141313] dark:text-[#e5e2e1]"
                >
                  Automated HR Reconciliation — Formula Inspector
                </h3>
                <p className="text-xs text-[#55524e] dark:text-[#c4c7c8] mt-1">
                  Toggle between spreadsheet functions to trace syntax, highlighted target cells, and computed output.
                </p>
              </div>

              <div
                className={`flex items-center gap-2 transition-all duration-300 ${
                  highlightExcelControls
                    ? 'rounded-xl p-1.5 ring-2 ring-[#047857] dark:ring-[#10B981] bg-[#047857]/5 dark:bg-[#10B981]/10'
                    : ''
                }`}
              >
                {EXCEL_BUTTONS.map((btn) => {
                  const isActive = excelFormula === btn.id;
                  return (
                    <button
                      key={btn.id}
                      type="button"
                      onClick={() => setExcelFormula(btn.id)}
                      className={`px-4 py-2 rounded-lg text-xs font-mono font-semibold border transition-colors whitespace-nowrap ${
                        isActive
                          ? 'bg-[#141313] dark:bg-[#e5e2e1] text-[#FAF8F5] dark:text-[#0e0e0e] border-transparent'
                          : 'border-[#ded9d0] dark:border-[#262626] bg-[#FAF8F5] dark:bg-[#0e0e0e] text-[#141313] dark:text-[#e5e2e1] hover:border-[#141313]/40 dark:hover:border-[#e5e2e1]/40'
                      }`}
                    >
                      {btn.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Formula Bar + Resulting Value */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-8 rounded-lg border border-[#ded9d0] dark:border-[#262626] bg-[#FAF8F5] dark:bg-[#0e0e0e] px-4 py-3 flex items-center gap-3 overflow-x-auto">
                <span className="font-mono text-xs italic text-[#55524e] dark:text-[#c4c7c8] shrink-0">
                  fx
                </span>
                <code className="font-mono text-xs sm:text-sm text-[#141313] dark:text-[#e5e2e1] whitespace-nowrap">
                  {excelSpec.formula}
                </code>
              </div>

              <div className="lg:col-span-4 rounded-lg border border-[#047857]/35 dark:border-[#10B981]/35 bg-[#047857]/5 dark:bg-[#10B981]/10 px-4 py-3 flex items-center justify-between gap-3">
                <span className="text-xs text-[#55524e] dark:text-[#c4c7c8]">
                  {excelSpec.resultLabel}
                </span>
                <span className="font-mono text-sm font-semibold text-[#047857] dark:text-[#10B981] tabular-nums whitespace-nowrap">
                  {excelSpec.resultValue}
                </span>
              </div>
            </div>

            {/* Sample HR Spreadsheet Grid */}
            <div className="overflow-x-auto rounded-lg border border-[#ded9d0] dark:border-[#262626]">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-[#ded9d0] dark:border-[#262626] bg-[#FAF8F5] dark:bg-[#0e0e0e] font-mono text-[11px] text-[#55524e] dark:text-[#c4c7c8]">
                    <th className="py-2.5 px-3 border-r border-[#ded9d0] dark:border-[#262626] w-10 text-center">
                      #
                    </th>
                    <th className="py-2.5 px-3.5">A · Employee</th>
                    <th className="py-2.5 px-3.5">B · Department</th>
                    <th className="py-2.5 px-3.5 text-right">C · Tenure (Yrs)</th>
                    <th className="py-2.5 px-3.5 text-right">D · Engagement</th>
                    <th className="py-2.5 px-3.5">E · Risk Tier</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ded9d0] dark:divide-[#262626]">
                  {EXCEL_SAMPLE_ROWS.map((row) => (
                    <tr key={row.rowNum}>
                      <td className="py-3 px-3 border-r border-[#ded9d0] dark:border-[#262626] bg-[#FAF8F5] dark:bg-[#0e0e0e] font-mono text-[11px] text-[#55524e] dark:text-[#c4c7c8] text-center tabular-nums">
                        {row.rowNum}
                      </td>
                      <td className={`py-3 px-3.5 whitespace-nowrap ${getCellHighlight(row.rowNum, 'employee')}`}>
                        {row.employee}
                      </td>
                      <td className={`py-3 px-3.5 whitespace-nowrap ${getCellHighlight(row.rowNum, 'department')}`}>
                        {row.department}
                      </td>
                      <td className={`py-3 px-3.5 text-right tabular-nums whitespace-nowrap ${getCellHighlight(row.rowNum, 'tenureYrs')}`}>
                        {row.tenureYrs.toFixed(1)}
                      </td>
                      <td className={`py-3 px-3.5 text-right tabular-nums whitespace-nowrap ${getCellHighlight(row.rowNum, 'engagementPct')}`}>
                        {row.engagementPct}%
                      </td>
                      <td className={`py-3 px-3.5 whitespace-nowrap ${getCellHighlight(row.rowNum, 'riskTier')}`}>
                        {row.riskTier}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-sm leading-relaxed text-[#55524e] dark:text-[#c4c7c8]">
              {excelSpec.explanation}
            </p>
          </div>
        )}

        {/* TAB 3: MECE Issue Tree */}
        {activeTab === 'mece' && (
          <div className="p-6 sm:p-8 space-y-6">
            <div className="border-b border-[#ded9d0] dark:border-[#262626] pb-5 space-y-1.5">
              <div className="text-xs font-mono text-[#047857] dark:text-[#10B981]">
                ROOT PROBLEM NODE
              </div>
              <h3
                style={{ fontFamily: 'var(--font-serif)' }}
                className="text-xl sm:text-2xl font-semibold text-[#141313] dark:text-[#e5e2e1]"
              >
                {MECE_DROP_OFF_TREE.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#55524e] dark:text-[#c4c7c8]">
                {MECE_DROP_OFF_TREE.subtitle}
              </p>
            </div>

            <div className="space-y-4">
              {MECE_DROP_OFF_TREE.branches.map((branch) => {
                const isOpen = Boolean(expandedBranches[branch.id]);
                return (
                  <div
                    key={branch.id}
                    className="rounded-xl border border-[#ded9d0] dark:border-[#262626] bg-[#FAF8F5] dark:bg-[#0e0e0e] overflow-hidden"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggleBranch(branch.id)}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-white/60 dark:hover:bg-[#121212]/80 transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        {isOpen ? (
                          <ChevronDown className="w-4 h-4 text-[#047857] dark:text-[#10B981] shrink-0" />
                        ) : (
                          <ChevronRight className="w-4 h-4 text-[#55524e] dark:text-[#c4c7c8] shrink-0" />
                        )}
                        <div className="min-w-0">
                          <span className="text-[11px] font-mono uppercase tracking-wider text-[#047857] dark:text-[#10B981] block">
                            {branch.code}
                          </span>
                          <span
                            style={{ fontFamily: 'var(--font-serif)' }}
                            className="text-base sm:text-lg font-semibold text-[#141313] dark:text-[#e5e2e1]"
                          >
                            {branch.title}
                          </span>
                        </div>
                      </div>

                      <span className="text-xs font-mono text-[#55524e] dark:text-[#c4c7c8] shrink-0 hidden sm:inline">
                        {isOpen ? 'Hide Drivers' : 'Inspect Drivers & KPI'}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="px-5 pb-5 pt-2 border-t border-[#ded9d0] dark:border-[#262626] grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
                        <div className="md:col-span-8 space-y-2">
                          <div className="text-[11px] font-mono uppercase tracking-wider text-[#55524e] dark:text-[#c4c7c8]">
                            Root Sub-Drivers
                          </div>
                          <ul className="space-y-2 pl-3 border-l border-[#ded9d0] dark:border-[#262626]">
                            {branch.drivers.map((driver, idx) => (
                              <li
                                key={idx}
                                className="text-sm text-[#141313] dark:text-[#e5e2e1] flex items-start gap-2"
                              >
                                <span className="text-[#047857] dark:text-[#10B981] font-mono text-xs mt-0.5">
                                  0{idx + 1}
                                </span>
                                <span>{driver}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="md:col-span-4 rounded-lg border border-[#047857]/30 dark:border-[#10B981]/30 bg-[#047857]/5 dark:bg-[#10B981]/10 p-4 space-y-1">
                          <div className="text-[11px] font-mono uppercase tracking-wider text-[#047857] dark:text-[#10B981]">
                            Measurable KPI
                          </div>
                          <div className="text-sm font-semibold text-[#141313] dark:text-[#e5e2e1]">
                            {branch.kpiLabel}
                          </div>
                          <div className="text-xs font-mono text-[#047857] dark:text-[#10B981] tabular-nums">
                            {branch.kpiValue}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
