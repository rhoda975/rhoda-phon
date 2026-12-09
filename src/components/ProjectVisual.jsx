/** Pipeline panel used instead of a screenshot. `compact` = card version, otherwise a full code-style panel. */
export default function ProjectVisual({ project, compact = false }) {
  if (project.image) {
    return <img src={project.image} alt={project.title} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" />
  }

  const steps = project.pipeline || []

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-[#7B2857] via-[#3a1230] to-[#270D20] ${
        compact ? 'aspect-[4/3] p-5' : 'p-5 sm:p-6'
      }`}
    >
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'linear-gradient(rgba(243,173,201,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(243,173,201,.12) 1px, transparent 1px)',
          backgroundSize: '26px 26px',
        }}
      />
      <div className="relative">
        <div className="mb-3 flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
          <span className="ml-2 font-mono text-[11px] text-gray-500">pipeline.py</span>
        </div>

        {compact ? (
          <ol className="space-y-3 font-mono text-[13px] sm:text-sm">
            {steps.map((s, i) => (
              <li key={s.fn} className="flex items-center gap-3">
                <span className="text-gray-600">0{i + 1}</span>
                <span className="text-blue-300">{s.fn}</span>
                <span className="text-gray-500">()</span>
                <span className="ml-auto text-gray-600">→</span>
              </li>
            ))}
          </ol>
        ) : (
          <pre className="overflow-x-auto font-mono text-[12px] leading-relaxed text-gray-300 sm:text-[13px]">
            <code>
              <span className="text-gray-500"># pipeline outline</span>
              {'\n'}
              <span className="text-violet-300">leads</span> = <span className="text-blue-300">discover</span>(region=<span className="text-emerald-300">"East Africa"</span>)
              {'\n'}
              <span className="text-violet-300">for</span> lead <span className="text-violet-300">in</span> leads[:<span className="text-amber-300">10</span>]:
              {'  '}
              <span className="text-gray-500"># 10 briefs / day</span>
              {'\n    '}leaks = <span className="text-blue-300">audit</span>(lead.website)
              {'\n    '}brief = <span className="text-blue-300">gemini.generate</span>(leaks)
              {'\n    '}docs.<span className="text-blue-300">create</span>(brief)
              {'     '}
              <span className="text-gray-500"># Google Docs API + OAuth</span>
            </code>
          </pre>
        )}
      </div>
    </div>
  )
}
