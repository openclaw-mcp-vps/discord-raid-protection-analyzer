export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";
  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <div className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Discord Moderation
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-white mb-5 leading-tight">
          Predict &amp; Prevent<br />
          <span className="text-[#58a6ff]">Discord Raids</span> Before They Happen
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          AI-powered join pattern analysis and message sentiment detection gives your server real-time raid alerts — so you act before the chaos starts.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start Protecting My Server — $25/mo
        </a>
        <p className="text-[#8b949e] text-xs mt-3">For Discord servers with 1,000+ members. Cancel anytime.</p>
      </section>

      {/* Features strip */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-20">
        {[
          { icon: "🛡️", title: "Join Pattern ML", desc: "Detects coordinated mass-join spikes in real time." },
          { icon: "💬", title: "Sentiment Analysis", desc: "Flags hostile message bursts before they escalate." },
          { icon: "🔔", title: "Configurable Alerts", desc: "Set custom thresholds and get notified instantly." }
        ].map((f) => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-2">{f.icon}</div>
            <div className="font-semibold text-white mb-1">{f.title}</div>
            <div className="text-[#8b949e] text-sm">{f.desc}</div>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 max-w-sm mx-auto text-center">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro</div>
          <div className="text-5xl font-bold text-white mb-1">$25</div>
          <div className="text-[#8b949e] text-sm mb-6">/month per server</div>
          <ul className="text-left space-y-2 mb-8 text-sm">
            {[
              "Real-time raid prediction dashboard",
              "ML join pattern & sentiment analysis",
              "Configurable alert thresholds",
              "Discord bot integration",
              "Unlimited member monitoring",
              "Priority support"
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-[#58a6ff]">✓</span>
                <span className="text-[#c9d1d9]">{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "How does the raid prediction work?",
              a: "Our bot monitors join velocity, account age distributions, and message sentiment in real time. A machine learning model scores each event and triggers alerts when coordinated activity is detected above your configured threshold."
            },
            {
              q: "Do I need to give the bot admin permissions?",
              a: "No. The bot only requires read access to member join events and message metadata. It never reads private messages or requires administrator privileges."
            },
            {
              q: "Can I cancel anytime?",
              a: "Yes. Cancel from your billing portal at any time. Your protection stays active until the end of the billing period with no extra charges."
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="font-semibold text-white mb-2">{item.q}</div>
              <div className="text-[#8b949e] text-sm leading-relaxed">{item.a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs">
        &copy; {new Date().getFullYear()} Discord Raid Protection Analyzer. All rights reserved.
      </footer>
    </main>
  );
}
