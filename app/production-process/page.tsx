import Header from '@/components/header'
import Footer from '@/components/footer'
import ProcessVideo from '@/components/process-video'

const stages = [
  { title: 'Material selection', file: 'process-01-material-selection.mp4', poster: '/images/boxing-gloves.jpg' },
  { title: 'Pattern and cutting', file: 'process-02-pattern-and-cutting.mp4', poster: '/images/focus-pads.jpg' },
  { title: 'Assembly and stitching', file: 'process-03-assembly-and-stitching.mp4', poster: '/images/boxing-gloves.jpg' },
  { title: 'Protection and finishing', file: 'process-04-protection-and-finishing.mp4', poster: '/images/shin-guards.jpg' },
  { title: 'Quality inspection', file: 'process-05-quality-inspection.mp4', poster: '/images/shorts.jpg' },
]

export default function ProductionProcessPage() {
  return (
    <main className="min-h-screen bg-[#11110f] text-[#f4f0e8]">
      <Header />
      <section className="page-enter mx-auto max-w-7xl px-6 pb-20 pt-24 lg:px-10">
        <p className="eyebrow mb-5">Behind the equipment</p>
        <h1 className="display-title max-w-4xl text-5xl sm:text-7xl">Made with purpose, tested through practice.</h1>
        <p className="mt-8 max-w-2xl text-lg leading-8 text-[#b9b4aa]">Follow the process behind every Progear piece, from carefully selected materials to the final inspection.</p>
        <div className="mt-16 grid gap-5 md:grid-cols-2">
          {stages.map((stage, index) => (
            <article key={stage.file} className="process-card border border-[#c8a96b]/20 bg-[#181815] p-4">
              <ProcessVideo src={`/videos/${stage.file}`} poster={stage.poster} title={stage.title} className="video-frame aspect-video" />
              <div className="flex items-center justify-between px-2 py-5">
                <div><p className="text-xs uppercase tracking-[.18em] text-[#8e897f]">{String(index + 1).padStart(2, '0')}</p><h2 className="mt-2 text-xl">{stage.title}</h2><code className="mt-2 block text-xs text-[#8e897f]">{stage.file}</code></div>
                <span className="text-xs uppercase tracking-[.15em] text-[#c8a96b]">Process film</span>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-16 border-t border-[#c8a96b]/20 pt-8 text-sm leading-7 text-[#8e897f]">
          Add MP4 videos to <code className="text-[#c8a96b]">public/videos/</code> using the exact filenames on each video card (for example, <code className="text-[#c8a96b]">process-01-material-selection.mp4</code>). They will appear here automatically; a poster image is shown until each video is available.
        </div>
      </section>
      <Footer />
    </main>
  )
}
