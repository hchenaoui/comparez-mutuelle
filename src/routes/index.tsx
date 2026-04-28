import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: LandingPage,
})

const CTA_URL =
  'https://wa.me/33744309959?text=Bonjour%21%20Je%20souhaite%20une%20analyse%20gratuite%20de%20ma%20mutuelle.'

function CheckIcon() {
  return (
    <svg
      className="w-5 h-5 text-green-500 shrink-0 mt-0.5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2.5}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  )
}

function ShieldIcon() {
  return (
    <svg className="w-8 h-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
    </svg>
  )
}

function ClockIcon() {
  return (
    <svg className="w-8 h-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  )
}

function EuroIcon() {
  return (
    <svg className="w-8 h-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 7.756a4.5 4.5 0 100 8.488M7.5 10.5h5.25m-5.25 3h5.25M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  )
}

function CTAButton({ className = '' }: { className?: string }) {
  return (
    <a
      href={CTA_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-block bg-green-500 hover:bg-green-400 active:bg-green-600 text-white font-bold text-lg md:text-xl px-10 py-5 rounded-2xl shadow-lg shadow-green-500/30 transition-all duration-200 hover:shadow-xl hover:shadow-green-500/40 hover:-translate-y-0.5 ${className}`}
    >
      Je veux savoir si je paye trop
    </a>
  )
}

function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      {/* Header */}
      <header className="border-b border-gray-100 px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <span className="font-bold text-gray-800 text-lg tracking-tight">
            Protevia
          </span>
          <a
            href={CTA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-green-600 hover:text-green-500 transition-colors"
          >
            Analyse gratuite →
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="px-6 pt-16 pb-12 md:pt-24 md:pb-20">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <div className="text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 text-sm font-medium px-4 py-2 rounded-full mb-8">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              Analyse gratuite — Sans engagement
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight text-gray-900 mb-6">
              Arrêtez de payer{' '}
              <span className="text-green-500">trop cher</span>{' '}
              votre mutuelle.
            </h1>

            <p className="text-xl md:text-2xl text-gray-600 leading-relaxed mb-6">
              En 5 minutes, je vous prouve que vous pouvez avoir les mêmes
              remboursements pour moins cher.
            </p>

            <p className="text-base md:text-lg text-gray-500 italic mb-10">
              9 contrats sur 10 que j'analyse sont surfacturés.{' '}
              <span className="font-semibold text-gray-700 not-italic">
                Le vôtre en fait peut-être partie.
              </span>
            </p>

            <CTAButton />

            <p className="mt-5 text-sm text-gray-500">
              C'est 100% gratuit, par un humain, pas un robot.
            </p>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-green-100/60 rounded-3xl rotate-2" aria-hidden="true" />
            <img
              src="https://images.unsplash.com/photo-1758686254601-a47850cb2226?w=900&q=75&auto=format&fit=crop"
              alt="Couple senior souriant, satisfait de sa mutuelle"
              className="relative rounded-3xl shadow-xl w-full object-cover aspect-[4/5] md:aspect-[5/6]"
              loading="eager"
            />
          </div>
        </div>
      </section>

      {/* Social proof bar */}
      <section className="bg-gray-50 border-y border-gray-100 py-8 px-6">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12 text-center">
          {[
            { stat: '9/10', label: 'contrats surfacturés analysés' },
            { stat: '100%', label: 'analyse gratuite et sans engagement' },
            { stat: '5 min', label: 'suffisent pour avoir la réponse' },
          ].map(({ stat, label }) => (
            <div key={stat}>
              <div className="text-3xl font-extrabold text-green-500">{stat}</div>
              <div className="text-sm text-gray-500 mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="px-6 py-16 md:py-24">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">
            Comment ça fonctionne ?
          </h2>
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <img
              src="https://images.unsplash.com/photo-1758691031730-640885ad19e5?w=900&q=75&auto=format&fit=crop"
              alt="Couple senior examinant ensemble les documents de leur mutuelle"
              className="rounded-2xl shadow-md w-full object-cover aspect-[4/3]"
              loading="lazy"
            />
            <p className="text-lg text-gray-600 leading-relaxed">
              Vous m'envoyez votre contrat actuel sur WhatsApp, je l'analyse
              ligne par ligne, et je le compare avec ce qu'il existe sur le
              marché pour votre profil.{' '}
              <span className="font-semibold text-gray-900">
                Aucun jargon, aucun blabla commercial.
              </span>{' '}
              Juste un humain qui vous dit honnêtement si vous payez trop, ou
              non.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Vous m\'envoyez votre contrat',
                desc: 'Un simple message WhatsApp avec votre contrat actuel et vos besoins.',
              },
              {
                step: '02',
                title: 'J\'analyse votre couverture',
                desc: 'Je compare vos garanties avec les offres du marché pour votre profil.',
              },
              {
                step: '03',
                title: 'Je vous donne les résultats',
                desc: 'Si je trouve mieux, je vous propose une alternative. Sinon, vous le savez.',
              },
            ].map(({ step, title, desc }) => (
              <div key={step} className="relative">
                <div className="text-5xl font-extrabold text-green-100 mb-4 leading-none">
                  {step}
                </div>
                <h3 className="text-lg font-bold mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-gray-50 border-y border-gray-100 px-6 py-16 md:py-24">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">
            Ce que vous y gagnez
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                Icon: EuroIcon,
                title: 'Des économies réelles',
                desc: 'Jusqu\'à plusieurs centaines d\'euros par an sans perdre un seul remboursement.',
              },
              {
                Icon: ShieldIcon,
                title: 'Mêmes garanties ou meilleures',
                desc: 'Je ne vous propose jamais un contrat moins bien couvert. Jamais.',
              },
              {
                Icon: ClockIcon,
                title: 'Zéro prise de tête',
                desc: 'Je m\'occupe de tout. Vous n\'avez qu\'à valider si vous êtes convaincu.',
              },
            ].map(({ Icon, title, desc }) => (
              <div
                key={title}
                className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
              >
                <div className="mb-4">
                  <Icon />
                </div>
                <h3 className="font-bold text-lg mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why free */}
      <section className="px-6 py-16 md:py-24">
        <div className="max-w-5xl mx-auto">
          <div className="bg-gray-900 text-white rounded-3xl overflow-hidden grid md:grid-cols-5">
            <div className="md:col-span-2 relative min-h-[260px] md:min-h-0">
              <img
                src="https://images.unsplash.com/photo-1758686253896-e6c76b6f7aa1?w=700&q=75&auto=format&fit=crop"
                alt="Femme senior souriante, rassurée par son analyse de mutuelle"
                className="absolute inset-0 w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="md:col-span-3 p-8 md:p-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                Pourquoi c'est gratuit ?
              </h2>
              <p className="text-gray-300 text-lg leading-relaxed">
                Je suis mandataire en assurance, je me rémunère{' '}
                <span className="text-green-400 font-semibold">
                  uniquement si je vous trouve mieux
                </span>
                . Si je ne trouve pas mieux, l'analyse reste gratuite — et
                vous repartez avec la certitude que votre contrat est correct.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Reassurance list */}
      <section className="bg-gray-50 border-y border-gray-100 px-6 py-16 md:py-20">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-10">
            Ce que vous ne trouverez pas ici
          </h2>
          <ul className="space-y-4">
            {[
              'Un chatbot qui ne comprend pas votre situation',
              'Un formulaire interminable avant d\'avoir une réponse',
              'Des relances commerciales agressives',
              'Un engagement ou une signature obligatoire',
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-gray-700">
                <CheckIcon />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-6 py-16 md:py-24 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-4xl font-extrabold mb-4">
            Prêt à savoir si vous payez trop ?
          </h2>
          <p className="text-gray-500 text-lg mb-10">
            Une conversation WhatsApp, 5 minutes, et vous aurez la réponse.
          </p>
          <CTAButton />
          <p className="mt-5 text-sm text-gray-500">
            C'est 100% gratuit, par un humain, pas un robot.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 px-6 py-8">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <span className="font-semibold text-gray-700">Protevia</span>
          <span className="text-center">
            Hicham Protevia — Mandataire en assurance — France &amp; Dom
          </span>
          <a
            href={CTA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-green-600 hover:text-green-500 font-medium transition-colors"
          >
            Analyse gratuite →
          </a>
        </div>
      </footer>
    </div>
  )
}
