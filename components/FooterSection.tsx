export default function FooterSection() {
  return (
    <footer className="bg-slate-900 text-slate-400 py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <span className="font-semibold text-white text-lg">PolicyPilot</span>
            </div>
            <p className="text-sm leading-relaxed max-w-sm">
              AI governance policy generation for companies that take compliance seriously.
              Board-ready documents in 60 seconds — not 8 weeks.
            </p>
          </div>

          <div>
            <h4 className="text-white font-medium text-sm mb-4">Product</h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">Pricing</a></li>
              <li><a href="#how-it-works" className="hover:text-white transition-colors">How it works</a></li>
              <li><a href="#generator" className="hover:text-white transition-colors">Generate policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-medium text-sm mb-4">Compliance</h4>
            <ul className="space-y-2.5 text-sm">
              <li><span>EU AI Act</span></li>
              <li><span>ISO 42001</span></li>
              <li><span>NIST AI RMF</span></li>
              <li><span>GDPR / CCPA</span></li>
              <li><span>HIPAA</span></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row justify-between gap-4">
          <p className="text-xs">© 2026 PolicyPilot. All rights reserved.</p>
          <p className="text-xs">
            Generated policies are for informational purposes only and do not constitute legal advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
