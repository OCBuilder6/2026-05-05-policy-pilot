"use client";

import { useState } from "react";

interface PolicyResult {
  policy: string;
  generatedAt: string;
  companyName: string;
  industry: string;
}

const AI_USE_CASES = [
  "Customer support chatbots",
  "Internal productivity tools",
  "AI-assisted hiring",
  "Fraud detection",
  "Content generation",
  "Code assistance",
  "Medical diagnosis support",
  "Financial risk assessment",
  "Predictive analytics",
  "Document processing",
];

const DATA_TYPES = [
  "Personal customer data",
  "Employee data",
  "Financial records",
  "Health / medical data",
  "Proprietary business data",
  "Publicly available data",
  "Biometric data",
  "Children's data",
];

const FRAMEWORKS = [
  "EU AI Act",
  "ISO 42001",
  "NIST AI RMF",
  "GDPR",
  "CCPA / CPRA",
  "HIPAA",
  "SOC 2",
  "UK AI Safety Framework",
];

function renderMarkdown(text: string): string {
  return text
    .replace(/^## (.+)$/gm, '<h2>$1</h2>')
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/^- (.+)$/gm, '<li>$1</li>')
    .replace(/(<li>.*<\/li>\n?)+/g, (match) => `<ul>${match}</ul>`)
    .replace(/\n\n/g, '</p><p>')
    .replace(/^(?!<[hul])/gm, '')
    .split('\n')
    .map(line => {
      if (line.startsWith('<h') || line.startsWith('<ul') || line.startsWith('<li') || line.startsWith('</')) return line;
      if (line.trim() === '') return '';
      return `<p>${line}</p>`;
    })
    .join('\n');
}

export default function PolicyGenerator() {
  const [formData, setFormData] = useState({
    companyName: "",
    industry: "",
    companySize: "",
    aiUseCases: [] as string[],
    dataTypes: [] as string[],
    regulatoryFrameworks: [] as string[],
    riskTolerance: "moderate",
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PolicyResult | null>(null);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const toggleItem = (field: "aiUseCases" | "dataTypes" | "regulatoryFrameworks", item: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: prev[field].includes(item)
        ? prev[field].filter((x) => x !== item)
        : [...prev[field], item],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.companyName.trim() || !formData.industry.trim()) {
      setError("Please fill in your company name and industry.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch("/api/generate-policy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate policy");
      }

      setResult(data);
      setTimeout(() => {
        document.getElementById("policy-result")?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (result?.policy) {
      navigator.clipboard.writeText(result.policy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section id="generator" className="py-24 bg-slate-50">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Generate your AI governance policy
          </h2>
          <p className="text-lg text-slate-500">
            Fill in your details below. Your customized policy will be ready in under 60 seconds.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <form onSubmit={handleSubmit}>
            <div className="p-8 space-y-8">
              {/* Basic info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Company name <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.companyName}
                    onChange={(e) => setFormData((p) => ({ ...p, companyName: e.target.value }))}
                    placeholder="Acme Corp"
                    className="w-full border border-slate-200 rounded-lg px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Industry <span className="text-red-400">*</span>
                  </label>
                  <select
                    value={formData.industry}
                    onChange={(e) => setFormData((p) => ({ ...p, industry: e.target.value }))}
                    className="w-full border border-slate-200 rounded-lg px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white"
                  >
                    <option value="">Select industry...</option>
                    <option value="Financial Services / Fintech">Financial Services / Fintech</option>
                    <option value="Healthcare / MedTech">Healthcare / MedTech</option>
                    <option value="Legal / Professional Services">Legal / Professional Services</option>
                    <option value="Retail / E-commerce">Retail / E-commerce</option>
                    <option value="Technology / SaaS">Technology / SaaS</option>
                    <option value="Manufacturing / Industrial">Manufacturing / Industrial</option>
                    <option value="Education / EdTech">Education / EdTech</option>
                    <option value="Media / Entertainment">Media / Entertainment</option>
                    <option value="Real Estate">Real Estate</option>
                    <option value="Government / Public Sector">Government / Public Sector</option>
                    <option value="Non-profit">Non-profit</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Company size</label>
                  <select
                    value={formData.companySize}
                    onChange={(e) => setFormData((p) => ({ ...p, companySize: e.target.value }))}
                    className="w-full border border-slate-200 rounded-lg px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white"
                  >
                    <option value="">Select size...</option>
                    <option value="1–10 employees (startup)">1–10 employees (startup)</option>
                    <option value="11–50 employees (early stage)">11–50 employees (early stage)</option>
                    <option value="51–200 employees (growth stage)">51–200 employees (growth stage)</option>
                    <option value="201–1000 employees (mid-market)">201–1,000 employees (mid-market)</option>
                    <option value="1000+ employees (enterprise)">1,000+ employees (enterprise)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Risk tolerance</label>
                  <select
                    value={formData.riskTolerance}
                    onChange={(e) => setFormData((p) => ({ ...p, riskTolerance: e.target.value }))}
                    className="w-full border border-slate-200 rounded-lg px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white"
                  >
                    <option value="conservative">Conservative (strict controls, heavy oversight)</option>
                    <option value="moderate">Moderate (balanced approach)</option>
                    <option value="progressive">Progressive (innovation-first, lighter guardrails)</option>
                  </select>
                </div>
              </div>

              {/* AI use cases */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-3">
                  How do you use AI? <span className="text-slate-400 font-normal">(select all that apply)</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {AI_USE_CASES.map((useCase) => (
                    <button
                      key={useCase}
                      type="button"
                      onClick={() => toggleItem("aiUseCases", useCase)}
                      className={`px-3 py-1.5 rounded-lg text-sm border transition-all ${
                        formData.aiUseCases.includes(useCase)
                          ? "bg-indigo-600 text-white border-indigo-600"
                          : "border-slate-200 text-slate-600 hover:border-indigo-300 hover:text-indigo-600"
                      }`}
                    >
                      {useCase}
                    </button>
                  ))}
                </div>
              </div>

              {/* Data types */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-3">
                  What data types does your AI process? <span className="text-slate-400 font-normal">(select all that apply)</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {DATA_TYPES.map((dataType) => (
                    <button
                      key={dataType}
                      type="button"
                      onClick={() => toggleItem("dataTypes", dataType)}
                      className={`px-3 py-1.5 rounded-lg text-sm border transition-all ${
                        formData.dataTypes.includes(dataType)
                          ? "bg-indigo-600 text-white border-indigo-600"
                          : "border-slate-200 text-slate-600 hover:border-indigo-300 hover:text-indigo-600"
                      }`}
                    >
                      {dataType}
                    </button>
                  ))}
                </div>
              </div>

              {/* Regulatory frameworks */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-3">
                  Regulatory frameworks to address <span className="text-slate-400 font-normal">(select all that apply)</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {FRAMEWORKS.map((framework) => (
                    <button
                      key={framework}
                      type="button"
                      onClick={() => toggleItem("regulatoryFrameworks", framework)}
                      className={`px-3 py-1.5 rounded-lg text-sm border transition-all ${
                        formData.regulatoryFrameworks.includes(framework)
                          ? "bg-indigo-600 text-white border-indigo-600"
                          : "border-slate-200 text-slate-600 hover:border-indigo-300 hover:text-indigo-600"
                      }`}
                    >
                      {framework}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {error && (
              <div className="mx-8 mb-6 bg-red-50 border border-red-200 rounded-lg p-4">
                <p className="text-sm text-red-700">{error}</p>
              </div>
            )}

            <div className="px-8 pb-8">
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-indigo-600 text-white font-semibold py-4 rounded-xl hover:bg-indigo-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-3 text-base"
              >
                {loading ? (
                  <>
                    <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Generating your policy…
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Generate AI Governance Policy
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Result */}
        {result && (
          <div id="policy-result" className="mt-10 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden animate-fade-in">
            {/* Result header */}
            <div className="px-8 py-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                  <span className="text-xs font-medium text-emerald-600 uppercase tracking-wider">Policy generated</span>
                </div>
                <h3 className="font-semibold text-slate-900 text-lg">
                  AI Governance Policy — {result.companyName}
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Generated {new Date(result.generatedAt).toLocaleString()} · For legal review before finalization
                </p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-2 border border-slate-200 text-slate-700 font-medium text-sm px-4 py-2 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  {copied ? (
                    <>
                      <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Copied!
                    </>
                  ) : (
                    <>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                      Copy markdown
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Policy content */}
            <div className="p-8">
              <div
                className="prose-policy"
                dangerouslySetInnerHTML={{ __html: renderMarkdown(result.policy) }}
              />
            </div>

            {/* Disclaimer */}
            <div className="px-8 pb-8">
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                <p className="text-xs text-amber-800 leading-relaxed">
                  <strong>Legal disclaimer:</strong> This policy is AI-generated and provided for informational purposes only.
                  It does not constitute legal advice. Always have any policy document reviewed by qualified legal counsel
                  before implementation. Regulatory requirements vary by jurisdiction and may change.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
