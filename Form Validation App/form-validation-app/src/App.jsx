import SignupForm from "./components/SignupForm";

function App() {
  return (
    <div
      className="min-h-screen bg-base flex items-center
        justify-center p-4 font-body"
      style={{
        background: `radial-gradient(
          ellipse 60% 50% at 50% 40%,
          #C9A84C0D 0%,
          #0D0D0F 70%
        )`
      }}
    >
      {/* Glassmorphism card */}
      <div
        className="w-full max-w-md rounded-2xl p-8
          bg-surface border border-border
          shadow-[0_0_60px_#00000080,0_0_0_1px_#C9A84C10]"
      >
        {/* Header */}
        <div className="mb-8">
          {/* Gold dot + wordmark row */}
          <div className="flex items-center gap-2 mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-gold" />
            <span className="text-xs font-mono tracking-[0.2em]
              uppercase text-muted">
              Nexus Studio
            </span>
          </div>

          <h1 className="font-display text-3xl font-semibold
            text-white leading-tight">
            Create your

            <span className="text-gold">account.</span>
          </h1>
          <p className="text-soft text-sm mt-2 font-light">
            Join thousands of creators worldwide.
          </p>

          {/* Decorative divider */}
          <div className="flex items-center gap-3 mt-6">
            <div className="h-px flex-1 bg-border" />
            <div className="w-1 h-1 rounded-full bg-gold/40" />
            <div className="h-px flex-1 bg-border" />
          </div>
        </div>

        <SignupForm />
      </div>
    </div>
  );
}

export default App;