import { projects, site, type Locale } from '@/data/portfolio'
import { certificates } from '@/data/certificates'
import { pageHref } from '@/data/sections'
import { techxchangePosts } from '@/data/techxchange'
import { Header } from './Header'
import { ContraBackground } from './hud/ContraBackground'
import { HudHeader } from './hud/SectionHeader'
import { DataPanel, Stripe, Tag } from './hud/Panel'
import { Glyph } from './hud/Glyph'
import { TextLink } from './hud/Button'
import { Picture } from './Picture'
import { ProjectMeta } from './ProjectMeta'
import { ProjectContributors } from './ProjectContributors'

// Página própria do IBM TechXchange 2026, no mesmo molde da UnBaja: da vitória no
// hackathon à semana em Atlanta, contada pelos posts do Heitor no LinkedIn.
export function TechxchangePage({ locale }: { locale: Locale }) {
  const pt = locale === 'pt'
  return <div className="page page--sub">
    <ContraBackground word={'TECHXCHANGE // ATL'} />
    <Header locale={locale} alternateHref={pageHref.techxchange[pt ? 'en' : 'pt']} />
    <main id="conteudo"><TechxchangeSection locale={locale} /></main>
    <footer className="data-footer data-footer--case"><div className="container data-footer__row"><p className="mono">© {new Date().getFullYear()} {site.name}</p><span className="barcode" aria-hidden="true" /><span className="seal mono" aria-hidden="true">V2 {'//'} HR.SYS</span></div></footer>
  </div>
}

const ibmCertificationIds = ['ibm-bob-v2-developer', 'ibm-ai-v1-associate']

function TechxchangeSection({ locale }: { locale: Locale }) {
  const pt = locale === 'pt'
  const project = projects.find(item => item.slug === 'hindsight')
  const ibmCertifications = certificates.filter(item => ibmCertificationIds.includes(item.id))
  return <section className="section embedded techxchange" id="techxchange" aria-labelledby="techxchange-title" data-bg="neon,glitch" data-bg-word="TECHXCHANGE // ATL">
    <div className="embedded__backdrop" aria-hidden="true"><span className="giant-number">01</span></div>
    <div className="container">
      <TextLink href={pt ? '/#perfil' : '/en/#perfil'}>← {pt ? 'Voltar ao portfólio' : 'Back to the portfolio'}</TextLink>
      <HudHeader level={1} label={pt ? 'IBM TECHXCHANGE // 2026' : 'IBM TECHXCHANGE // 2026'} number="01" giant={false} titleId="techxchange-title" title={pt ? 'Do hackathon a Atlanta' : 'From the hackathon to Atlanta'}
        lead={pt ? 'A equipe OsBiruBob venceu o Pre-conference Dev Day Hackathon com o Hindsight e levou o prêmio: uma semana no IBM TechXchange 2026, em Atlanta. Esta é a história contada pelos meus posts no LinkedIn.' : 'Team OsBiruBob won the Pre-conference Dev Day Hackathon with Hindsight and took home the prize: a week at IBM TechXchange 2026 in Atlanta. This is the story as told in my LinkedIn posts.'} />

      <div className="embedded__grid">
        {project && <article className="module-card chamfer-md" data-project-slug={project.slug}>
          <p className="mono module-card__index">{pt ? 'PROJETO VENCEDOR' : 'WINNING PROJECT'} {'//'} HINDSIGHT</p>
          <ProjectMeta project={project} locale={locale} />
          <h2>{project.title}</h2>
          <p>{project.summary[locale]}</p>
          <p className="contribution"><strong className="mono">{pt ? 'MINHA CONTRIBUIÇÃO' : 'MY CONTRIBUTION'}</strong>{project.role[locale]}</p>
          <ul className="tag-list" aria-label="Stack">{project.stack.map(item => <li key={item}><Tag>{item}</Tag></li>)}</ul>
          <ProjectContributors project={project} locale={locale} />
          <p className="techxchange__links">
            <TextLink href={pt ? `/projetos/${project.slug}/` : `/en/projects/${project.slug}/`}>{pt ? 'Estudo de caso' : 'Case study'}</TextLink>
            {project.links.live && <TextLink href={project.links.live} external>{pt ? 'Demonstração' : 'Live demo'}</TextLink>}
            {project.links.source && <TextLink href={project.links.source} external>{pt ? 'Código' : 'Code'}</TextLink>}
          </p>
        </article>}

        <div className="embedded__side">
          <div className="alert-panel">
            <p className="alert-panel__head"><Glyph name="alerta" /> {pt ? 'RESULTADO // 1º LUGAR' : 'RESULT // 1ST PLACE'}</p>
            <ul className="mono chevron-list">
              <li>{pt ? 'EQUIPE OSBIRUBOB // 5 INTEGRANTES' : 'TEAM OSBIRUBOB // 5 MEMBERS'}</li>
              <li>PRE-CONFERENCE DEV DAY HACKATHON</li>
              <li>{pt ? 'ATLANTA // 26–29 OUT. 2026' : 'ATLANTA // OCT 26–29, 2026'}</li>
            </ul>
            <Stripe tone="warning" loop />
          </div>
          <div className="embedded__data">
            <DataPanel tab={pt ? 'HACKATHON' : 'HACKATHON'} value="1º" lines={[pt ? 'LUGAR' : 'PLACE']} />
            <DataPanel tab={pt ? 'CONFERÊNCIA' : 'CONFERENCE'} value="4" lines={[pt ? 'DIAS' : 'DAYS']} />
            <DataPanel tab={pt ? 'CERTIFICAÇÕES' : 'CERTIFICATIONS'} value={String(ibmCertifications.length)} lines={['IBM']} />
          </div>
          <div className="telemetry-path techxchange__certs">
            <div>
              <p className="mono">{pt ? 'CERTIFICAÇÕES // CONQUISTADAS EM ATLANTA' : 'CERTIFICATIONS // EARNED IN ATLANTA'}</p>
              <ol className="chevron-list">{ibmCertifications.map(item => <li key={item.id}>
                {item.credential ? <a href={item.credential} target="_blank" rel="noopener noreferrer">{item.title[locale]}</a> : item.title[locale]}
              </li>)}</ol>
            </div>
          </div>
        </div>
      </div>

      <h2 className="mono techxchange__timeline-title">{pt ? 'LINHA DO TEMPO // POSTS NO LINKEDIN' : 'TIMELINE // LINKEDIN POSTS'}</h2>
      <ol className="techxchange__posts">
        {techxchangePosts.map((post, index) => <li key={post.id}>
          <article className="module-card chamfer-md techxchange__post" data-post={post.id}>
            <div className="techxchange__post-copy">
              <p className="mono module-card__index">{String(index + 1).padStart(2, '0')} {'//'} {post.label[locale]}</p>
              <p className="mono techxchange__date"><time>{post.date[locale]}</time></p>
              <h3>{post.title[locale]}</h3>
              {post.body[locale].map((paragraph, key) => <p key={key}>{paragraph}</p>)}
              <TextLink href={post.url} external>{pt ? 'Ver post no LinkedIn' : 'View post on LinkedIn'}</TextLink>
            </div>
            <div className="techxchange__gallery">
              {post.photos.slice(0, 1).map(photo => <figure className="image-window" key={photo.name}>
                <div className="image-window__tabs" aria-hidden="true"><span /><span /><span className="mono">POST: 0{index + 1}</span></div>
                <div className="image-window__frame" data-scan><Picture name={photo.name} width={photo.width} height={photo.height} alt={photo.alt[locale]} /></div>
              </figure>)}
              {post.photos.length > 1 && <ul className="techxchange__thumbs">{post.photos.slice(1).map(photo => <li key={photo.name}>
                <Picture name={photo.name} width={photo.width} height={photo.height} alt={photo.alt[locale]} />
              </li>)}</ul>}
            </div>
          </article>
        </li>)}
      </ol>
    </div>
  </section>
}
