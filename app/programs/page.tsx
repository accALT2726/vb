import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '../components/navbar'
import { Footer } from '../components/footer'

export const metadata: Metadata = {
  title: 'Programs',
  description:
    'Explore all Alliance VBC programs: youth clinics, house league, rep team training, adult coed and men\'s leagues, beach volleyball, summer camps, and March Break camp across Toronto and York Region.',
}

const youthPrograms = [
  {
    id: 'youth-clinic',
    title: 'Youth Volleyball Clinic',
    tag: 'Youth · All Ages',
    icon: '🏐',
    description:
      'A fun and structured environment for athletes of all skill levels to develop their game. Participants work on essential skills — serving, passing, setting, attacking, and gameplay — through drills, guided instruction, and game situations.',
    levels: [
      {
        name: 'Beginner',
        desc: 'New to volleyball or still learning the basics. Focus on fundamental skills such as passing, serving, and understanding the game.',
      },
      {
        name: 'Intermediate',
        desc: 'Has basic skills and game understanding. Able to overhand serve and pass consistently. Focus on improving consistency, movement, and introducing more advanced techniques.',
      },
      {
        name: 'Advanced',
        desc: 'Experienced players with strong fundamentals — overhand serving, hitting, and volleying. Focus on high-level skills, game strategy, and competitive play.',
      },
    ],
  },
  {
    id: 'house-league',
    title: 'Youth House League',
    tag: 'Ages 12–15',
    icon: '🏆',
    description:
      'For athletes aged 12–15 who want to continue developing their skills while enjoying friendly competition in a fun and supportive environment. Participants are expected to have completed an intermediate-level clinic.',
    highlights: [
      'Weekly practices and structured games',
      'Coach-guided skill development and deeper game understanding',
      'Emphasis on teamwork, communication, and fair play',
      'Fun, inclusive, and organized environment',
    ],
    prereq: 'Requires completion of an intermediate-level clinic. Solid overhand serving, passing, setting, and attacking expected.',
  },
  {
    id: 'rep-clinic',
    title: 'Rep Team Clinic',
    tag: 'Ages 13–15 · Elite',
    icon: '⚡',
    description:
      'Designed for dedicated athletes aged 13–15 looking to train at a higher level and prepare for competitive (rep) volleyball. High-intensity sessions focused on advanced skill development, positional training, and game strategy.',
    highlights: [
      'Advanced skill development and positional training',
      'Game strategy and decision-making under pressure',
      'Consistency and executing skills in game-like scenarios',
      'Coach-led high-intensity sessions',
    ],
    prereq: 'Requires strong fundamental skills and prior competitive playing experience.',
  },
]

const adultPrograms = [
  {
    id: 'adult-coed',
    title: 'Adult Coed League',
    tag: 'Intermediate / Advanced',
    icon: '🤝',
    description:
      'Gather your team and join our Adult Coed Volleyball League for a fun, engaging, and competitive experience. Teams must have at least one female player on the court at all times. Ideal for friends, coworkers, or community groups.',
    highlights: [
      'Structured weekly games in a league format',
      'Skills, strategy, and fair competition',
      'At least one female player required on court',
      'Open to intermediate and advanced levels',
    ],
    note: 'Team registration — register as a group.',
  },
  {
    id: 'adult-mens',
    title: "Adult Men's League",
    tag: 'All Skill Levels',
    icon: '🏅',
    description:
      'Get your team together for a competitive, fun, and social volleyball experience. Organized for team registration, perfect for groups of friends, coworkers, or community teams of all skill levels.',
    highlights: [
      'Regular games in a structured league format',
      'Teamwork, skill development, and friendly competition',
      'Focus on sportsmanship and communication',
      'Positive and welcoming environment',
    ],
    note: 'Team registration — register as a group.',
  },
  {
    id: 'adult-clinic',
    title: 'Adult Clinic',
    tag: 'Adults · All Levels',
    icon: '📋',
    description:
      'Individual registration clinics for adults who want to improve their volleyball skills in a structured, social setting.',
    levels: [
      {
        name: 'Beginner',
        desc: 'Ideal for adults new to volleyball or with limited experience. Focus on fundamental skills: serving, passing, setting, and basic game rules. Supportive and social environment to build confidence.',
      },
      {
        name: 'Intermediate (Including Game Play)',
        desc: 'For adults with prior volleyball experience and basic skills. Focus on refining technique, improving consistency, and developing strategic play. Includes skill-based drills and organized game play.',
      },
    ],
  },
]

const outdoorCamps = [
  {
    id: 'beach',
    title: 'Beach Volleyball',
    tag: 'Youth · Outdoor',
    icon: '🌊',
    description:
      'Enjoy the sun, sand, and skill development with our Beach Volleyball Program! Designed for youth athletes with two levels to suit different experience and skill levels.',
    levels: [
      {
        name: 'Beginner',
        desc: 'Ideal for athletes new to beach volleyball. Focus on learning fundamental skills: serving, passing, setting, and attacking. Basic movement, positioning, and fun supportive environment.',
      },
      {
        name: 'Intermediate',
        desc: 'For players with solid basic skills, including overhand serving and consistent passing. Focus on refining technique, court awareness, and beach-specific strategies with game play.',
      },
    ],
    highlights: [
      'Beach-specific movement, positioning, and strategy',
      'Game play, mini-tournaments, and fun competitions',
      'Focus on teamwork, communication, and sportsmanship',
      'Safe, engaging outdoor environment',
    ],
  },
  {
    id: 'summer-camp',
    title: 'Summer Volleyball Camp',
    tag: 'Seasonal · Ages 12+',
    icon: '☀️',
    description:
      'Spend your summer improving your volleyball skills, making friends, and having fun! Programs for all skill levels from beginner to advanced, with training tailored to each athlete\'s development goals.',
    levels: [
      {
        name: 'Rep Team Players (Ages 12–14)',
        desc: 'For athletes currently on a rep team. Advanced skill development, positional training, and game strategy. High-intensity sessions to maintain and elevate performance over summer.',
      },
      {
        name: 'Beginner – Non-Rep Players',
        desc: 'Open to athletes new to volleyball. Focus on fundamentals: passing, serving, setting, and basic game understanding. Supportive and fun environment.',
      },
      {
        name: 'Intermediate – Non-Rep Players',
        desc: 'For athletes with basic skills such as overhand serving and good passing. Focus on refining technique, game rules, positioning, and teamwork.',
      },
    ],
  },
  {
    id: 'march-break',
    title: 'March Break Camp',
    tag: 'Seasonal · Youth',
    icon: '🌸',
    description:
      'Join us this March Break for a fun, skill-focused volleyball camp! Designed for youth athletes of all experience levels, offering tailored training to meet each player\'s skill level and development needs.',
    levels: [
      {
        name: 'Rep Team Players (Ages 12–14)',
        desc: 'Designed for athletes currently on a rep team. Advanced skill refinement, positional training, and game strategy.',
      },
      {
        name: 'Beginner – Non-Rep Players (All Ages)',
        desc: 'Open to athletes new to volleyball. Focus on basic fundamentals: passing, serving, setting, and teamwork. Fun and supportive environment.',
      },
      {
        name: 'Intermediate – Non-Rep Players (Ages 12–14)',
        desc: 'For players who can overhand serve and have solid passing skills. Refining technique, game rules, positioning, and combination of skill drills with game play.',
      },
    ],
  },
]

interface Level { name: string; desc: string }

interface ProgramCardProps {
  id: string
  title: string
  tag: string
  icon: string
  description: string
  levels?: Level[]
  highlights?: string[]
  prereq?: string
  note?: string
}

function ProgramCard({ id, title, tag, icon, description, levels, highlights, prereq, note }: ProgramCardProps) {
  return (
    <div
      id={id}
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        borderRadius: '16px',
        overflow: 'hidden',
        scrollMarginTop: '100px',
      }}
    >
      {/* Card header */}
      <div style={{ padding: '28px 28px 0', display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
        <div
          style={{
            width: '52px',
            height: '52px',
            borderRadius: '12px',
            background: 'var(--accent-subtle)',
            border: '1px solid rgba(0,119,182,0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '22px',
            flexShrink: 0,
          }}
        >
          {icon}
        </div>
        <div>
          <span className="tag" style={{ marginBottom: '8px', display: 'inline-block' }}>{tag}</span>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 800, letterSpacing: '-0.01em' }}>{title}</h3>
        </div>
      </div>

      <div style={{ padding: '20px 28px 28px' }}>
        <p style={{ fontSize: '0.92rem', marginBottom: levels || highlights ? '24px' : '0', lineHeight: 1.7 }}>
          {description}
        </p>

        {/* Levels */}
        {levels && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '16px' }}>
            {levels.map((level) => (
              <div
                key={level.name}
                style={{
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border)',
                  borderRadius: '10px',
                  padding: '14px 16px',
                }}
              >
                <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--accent-bright)', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '6px' }}>
                  {level.name}
                </div>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  {level.desc}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Highlights */}
        {highlights && (
          <ul style={{ listStyle: 'none', marginBottom: prereq || note ? '16px' : '0', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {highlights.map((h) => (
              <li key={h} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                <span style={{ color: 'var(--accent-bright)', marginTop: '2px', flexShrink: 0 }}>✓</span>
                {h}
              </li>
            ))}
          </ul>
        )}

        {prereq && (
          <div style={{ background: 'var(--accent-subtle)', border: '1px solid rgba(0,119,182,0.2)', borderRadius: '8px', padding: '12px 14px', marginTop: '8px' }}>
            <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--accent-bright)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Prerequisite: </span>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{prereq}</span>
          </div>
        )}

        {note && (
          <div style={{ marginTop: '8px', fontSize: '0.82rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>
            ℹ️ {note}
          </div>
        )}

        <div style={{ marginTop: '20px' }}>
          <Link href="/contact" className="btn-primary" style={{ padding: '10px 22px', fontSize: '0.85rem' }}>
            Register →
          </Link>
        </div>
      </div>
    </div>
  )
}

export default function Programs() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar page="Programs" />

      {/* Page header */}
      <div
        style={{
          paddingTop: '130px',
          paddingBottom: '64px',
          background: 'var(--bg-secondary)',
          borderBottom: '1px solid var(--border)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div aria-hidden style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 60% 80% at 80% 50%, var(--accent-subtle) 0%, transparent 70%)' }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <span className="section-label">Alliance VBC</span>
          <h1 style={{ letterSpacing: '-0.03em', marginBottom: '16px' }}>Our Programs</h1>
          <p style={{ maxWidth: '560px', fontSize: '1.05rem' }}>
            From first touches to elite training — programs for every age, level, and goal across Toronto and York Region.
          </p>
        </div>
      </div>

      {/* ─── YOUTH ─── */}
      <section className="section" id="youth">
        <div className="container">
          <div style={{ marginBottom: '40px' }}>
            <span className="section-label">Youth Programs</span>
            <h2 style={{ letterSpacing: '-0.02em' }}>Built for young athletes</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '20px' }}>
            {youthPrograms.map((p) => <ProgramCard key={p.id} {...p} />)}
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* ─── ADULT ─── */}
      <section className="section" id="adult">
        <div className="container">
          <div style={{ marginBottom: '40px' }}>
            <span className="section-label">Adult Programs</span>
            <h2 style={{ letterSpacing: '-0.02em' }}>Leagues & clinics for adults</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '20px' }}>
            {adultPrograms.map((p) => <ProgramCard key={p.id} {...p} />)}
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* ─── OUTDOOR & CAMPS ─── */}
      <section className="section" id="camps">
        <div className="container">
          <div style={{ marginBottom: '40px' }}>
            <span className="section-label">Beach & Seasonal</span>
            <h2 style={{ letterSpacing: '-0.02em' }}>Outdoor & camp programs</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '20px' }}>
            {outdoorCamps.map((p) => <ProgramCard key={p.id} {...p} />)}
          </div>
        </div>
      </section>

      {/* Register CTA */}
      <section style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border)' }} className="section-sm">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ letterSpacing: '-0.02em', marginBottom: '12px' }}>
            Questions or ready to register?
          </h2>
          <p style={{ marginBottom: '32px', fontSize: '1.05rem', maxWidth: '440px', margin: '0 auto 32px' }}>
            Reach out to us directly — we'll help you find the right program.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '14px', flexWrap: 'wrap' }}>
            <Link href="/contact" className="btn-primary">Get in Touch →</Link>
            <a href="mailto:alliancevb2025@gmail.com" className="btn-outline">alliancevb2025@gmail.com</a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}