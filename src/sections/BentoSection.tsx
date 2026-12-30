import { useState } from 'react'

const cardDetails = {
  announcement: 'A dedicated space for campus news, academic notices, and important updates. This area will be activated as the announcement module is developed.',
  about: 'SINWA STUDIO brings academic information and campus services into one connected digital experience. More features will be introduced step by step.',
  contact: 'Support information and official contact channels will be published here when the service desk module is ready.',
}

const cards = [
  {
    id: 'pengumuman',
    key: 'announcement' as const,
    number: '01',
    label: 'ANNOUNCEMENTS',
    title: 'Stay in the know.',
    description: 'The latest academic news, updates, and campus highlights.',
    meta: 'CAMPUS UPDATES',
    className: 'bento-card--announcement',
  },
  {
    id: 'tentang',
    key: 'about' as const,
    number: '02',
    label: 'ABOUT SINWA',
    title: 'One connected space.',
    description: 'A clearer, more connected way to experience academic life.',
    meta: 'THE SINWA EXPERIENCE',
    className: 'bento-card--about',
  },
  {
    id: 'kontak',
    key: 'contact' as const,
    number: '03',
    label: 'GET IN TOUCH',
    title: 'Here when you need us.',
    description: 'Find your way to support and essential campus information.',
    meta: 'SUPPORT & INFORMATION',
    className: 'bento-card--contact',
  },
]

export default function BentoSection() {
  const [expandedCard, setExpandedCard] = useState<string | null>(null)

  return (
    <section className="bento-section" aria-label="Explore SINWA STUDIO">
      <div className="bento-heading" data-reveal>
        <p className="bento-heading__eyebrow"><span /> THE SINWA EXPERIENCE</p>
        <h2 className="bento-heading__title" aria-label="Everything for your academic journey, in one place.">
          <span>Everything for your</span>
          <span><em>academic journey,</em> in one place.</span>
        </h2>
        <p className="bento-heading__description">Thoughtfully connected. Effortlessly accessible. Built around your campus life.</p>
      </div>

      <div className="bento-grid">
        {cards.map((card, index) => {
          const expanded = expandedCard === card.key
          return (
            <article
              className={`bento-card ${card.className} ${expanded ? 'bento-card--expanded' : ''}`}
              id={card.id}
              data-reveal
              key={card.key}
              style={{ transitionDelay: `${index * 95}ms` }}
            >
              <div className="bento-card__topline">
                <span><i className="bento-card__status-dot" /> {card.number} / {card.label}</span>
                <span className="bento-card__arrow" aria-hidden="true">↗</span>
              </div>
              <div className="bento-card__content">
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </div>
              <div className="bento-card__bottom">
                <span className="bento-card__meta">{card.meta}</span>
                <button
                  className="bento-card__toggle"
                  type="button"
                  onClick={() => setExpandedCard(expanded ? null : card.key)}
                  aria-expanded={expanded}
                  aria-controls={`${card.key}-detail`}
                >
                  {expanded ? 'Close' : 'Discover'} <span aria-hidden="true">{expanded ? '−' : '+'}</span>
                </button>
              </div>
              <div className="bento-card__detail" id={`${card.key}-detail`} aria-hidden={!expanded}>
                <p>{cardDetails[card.key]}</p>
              </div>
            </article>
          )
        })}
      </div>

      <div className="bento-footer" data-reveal>
        <span>© {new Date().getFullYear()} SINWA STUDIO</span>
        <span>YOUR ACADEMIC WORLD, BEAUTIFULLY CONNECTED.</span>
      </div>
    </section>
  )
}
