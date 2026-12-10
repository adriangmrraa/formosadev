import {
  CalendarDays,
  ChevronDown,
  ChevronRight,
  Coffee,
  FlaskConical,
  MessageCircle,
  Ticket,
  UserPlus,
  Users,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { CommunityJoinTrigger } from "../components/CommunityConversation";
import { EventBackdropSection } from "../components/EventBackdropSection";
import { PastEvents } from "../components/PastEvents";
import { ProposedCowork } from "../components/ProposedCowork";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { AmbientVideo } from "../components/motion/AmbientVideo";
import { AutoMarquee } from "../components/motion/AutoMarquee";
import { Parallax } from "../components/motion/Parallax";
import { Reveal } from "../components/motion/Reveal";
import { RevealText } from "../components/motion/RevealText";
import { Button, buttonClass } from "../components/ui/Button";
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  TelegramIcon,
  WhatsAppIcon,
  XIcon,
  YouTubeIcon,
} from "../components/ui/brand-icons";
import { ChannelCard } from "../components/ui/ChannelCard";
import { EmptyState } from "../components/ui/EmptyState";
import { Eyebrow, Section, SectionHeading } from "../components/ui/Section";
import {
  collaborators,
  channels,
  communityWhatsAppUrl,
  contactWhatsAppUrl,
  faq,
  institutional,
  joinNote,
  lapachoLab,
  pastEvents,
  pillars,
  teamFormUrl,
  teamRecruit,
  upcomingEvent,
} from "../lib/content";
import type { Collaborator, EventVideo } from "../lib/types";

const localityStates = [
  "Buscando referente",
  "Comunidad en formación",
  "Actividad local",
  "Comunidad activa",
  "Camino al hackathon",
];

/** The state Formosa Capital is currently in, per the Territorio copy. */
const currentLocalityState = "Comunidad en formación";

/** The recap video of the newest event powers the full-bleed ambient band. */
const recapEvent = pastEvents[0];
const recapVideo = recapEvent?.media.find(
  (entry): entry is EventVideo => entry.kind === "video"
);

const channelIcons: Record<string, ReactNode> = {
  instagram: <InstagramIcon className="size-5" />,
  telegram: <TelegramIcon className="size-5" />,
  x: <XIcon className="size-5" />,
  linkedin: <LinkedInIcon className="size-5" />,
  github: <GitHubIcon className="size-5" />,
  youtube: <YouTubeIcon className="size-5" />,
  whatsapp: <WhatsAppIcon className="size-5" />,
};

function CollaboratorCard({
  collaborator,
  hidden = false,
}: {
  collaborator: Collaborator;
  hidden?: boolean;
}) {
  const image = (
    <Image
      src={collaborator.logoSrc}
      alt={hidden ? "" : collaborator.logoAlt}
      width={240}
      height={96}
      className={
        collaborator.large
          ? "h-18 w-auto max-w-full object-contain"
          : "h-12 w-auto max-w-full object-contain"
      }
    />
  );

  return (
    <li
      aria-hidden={hidden || undefined}
      className="surface-glow mr-4 flex h-36 w-44 shrink-0 items-center justify-center rounded-card border border-hairline-soft p-6 transition-colors duration-200 hover:border-hairline-strong sm:w-52"
    >
      {collaborator.url && !hidden ? (
        <a
          href={collaborator.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={collaborator.name}
          className="rounded-control focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
        >
          {image}
        </a>
      ) : (
        image
      )}
    </li>
  );
}

export default function Home() {
  return (
    <>
      <Header />

      <main>
        {/* 01 — Hero: the opening 10 seconds of the verified event recap. */}
        <section className="relative min-h-[82svh] overflow-hidden bg-ink text-crema">
          {recapVideo ? (
            <Parallax className="absolute inset-0">
              <div className="depth-zoom absolute inset-0" style={{ "--dz": "0.1" } as CSSProperties}>
                <AmbientVideo
                  sources={recapVideo.sources}
                  poster={recapVideo.poster}
                  loopDuration={10}
                  className="h-full w-full object-cover"
                />
              </div>
            </Parallax>
          ) : null}
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/58 to-ink/20" />
          <div className="relative mx-auto flex min-h-[82svh] max-w-6xl items-end px-5 py-16 md:py-24">
            <div className="max-w-2xl">
              <Reveal>
                <Eyebrow tone="onDark">{institutional.descriptor}</Eyebrow>
              </Reveal>
              <h1 className="mt-4 text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
                <RevealText
                  text={institutional.ideaMadre}
                  highlight="construyendo"
                  displayAccent
                />
              </h1>
              <Reveal delay={150}>
                <p className="mt-6 max-w-md text-lg font-light leading-relaxed text-crema/85">
                  {institutional.heroSubcopy}
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <CommunityJoinTrigger className={buttonClass({ variant: "accent" })}>
                    <WhatsAppIcon className="size-4" />
                    Sumate a la comunidad
                  </CommunityJoinTrigger>
                  <CommunityJoinTrigger className={buttonClass({ variant: "secondary" })}>
                    <CalendarDays aria-hidden="true" className="size-4" />
                    Ver próximo encuentro
                  </CommunityJoinTrigger>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <Section
          id="lapacho-lab"
          ariaLabel={lapachoLab.title}
          tone="strip"
          spacing="compact"
        >
          <div className="grid gap-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-8">
            <div>
              <Eyebrow size="xs">{lapachoLab.eyebrow}</Eyebrow>
              <SectionHeading className="mt-1">{lapachoLab.title}</SectionHeading>
              <p className="mt-2 max-w-xl leading-relaxed text-text-muted">
                {lapachoLab.description}
              </p>
            </div>
            <Button
              href={lapachoLab.link.url}
              variant="primary"
              icon={<FlaskConical />}
              className="w-full sm:w-auto"
            >
              {lapachoLab.link.label}
            </Button>
          </div>
        </Section>

        {/* 02 — Eventos (próximo + anteriores) */}
        <Section id="evento">
          <Reveal>
            <SectionHeading>Eventos</SectionHeading>
            <p className="mt-5 max-w-2xl text-lg font-light leading-relaxed text-text-muted">
              Los encuentros de la comunidad: lo que ya pasó y lo que viene.
            </p>
            {upcomingEvent ? (
              <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,34rem)] lg:items-start">
                <div>
                  <Eyebrow>{upcomingEvent.descriptor}</Eyebrow>
                  <h3 className="mt-3 text-2xl font-bold leading-snug md:text-3xl">
                    {upcomingEvent.title}
                  </h3>
                  <p className="mt-4 font-light leading-relaxed text-text-muted">
                    {upcomingEvent.description}
                  </p>
                  <p className="mt-5 text-sm">
                    <span className="font-semibold text-text-muted">Lugar: </span>
                    <span className="text-text">{upcomingEvent.location}</span>
                  </p>
                  <div className="mt-6">
                    <Button
                      href={upcomingEvent.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="accent"
                      icon={<Ticket />}
                    >
                      Reservar lugar
                    </Button>
                    <p className="mt-3 max-w-md text-sm font-light leading-relaxed text-text-muted">
                      {upcomingEvent.note}
                    </p>
                    <Link
                      href="/metameetup/"
                      className="group mt-4 inline-flex min-h-11 items-center gap-1.5 rounded-full text-sm font-semibold text-text transition-colors duration-200 hover:text-lapacho focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                    >
                      Guía interactiva del workshop
                      <ChevronRight
                        aria-hidden="true"
                        className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      />
                    </Link>
                  </div>
                </div>

                <div className="media-glow w-full overflow-hidden rounded-card border border-hairline bg-surface">
                  <iframe
                    src={upcomingEvent.embedUrl}
                    title={`Registro al evento: ${upcomingEvent.title}`}
                    loading="lazy"
                    allow="fullscreen; payment"
                    className="block h-[450px] w-full border-0"
                  />
                </div>
              </div>
            ) : null}

            {!upcomingEvent ? (
              <Parallax>
                <ProposedCowork />
              </Parallax>
            ) : null}

            {pastEvents.length > 0 ? (
              <div className="mt-10 border-t border-hairline pt-10">
                <PastEvents events={pastEvents} />
              </div>
            ) : null}

          </Reveal>
        </Section>

        {/* 03 — Colaboradores */}
        <EventBackdropSection
          id="colaboradores"
          imageSrc="/assets/eventos/road-to-colosseum/colosseum-01.webp"
        >
          <Reveal>
            <SectionHeading>Colaboradores</SectionHeading>
            <p className="mt-5 max-w-2xl text-lg font-light leading-relaxed text-text-muted">
              Empresas, instituciones y organizaciones que colaboran, apoyan e
              impulsan a la comunidad.
            </p>
            {collaborators.length > 0 ? (
              <AutoMarquee duration={36}>
                <ul className="colaboradores-track mt-10">
                  {collaborators.map((collaborator) => (
                    <CollaboratorCard
                      key={collaborator.id}
                      collaborator={collaborator}
                    />
                  ))}
                  {collaborators.map((collaborator) => (
                    <CollaboratorCard
                      key={`${collaborator.id}-copy`}
                      collaborator={collaborator}
                      hidden
                    />
                  ))}
                </ul>
              </AutoMarquee>
            ) : (
              <EmptyState
                className="mt-10 max-w-2xl"
                title="Todavía no hay colaboradores publicados."
                description="Estamos sumando a las organizaciones que acompañan e impulsan a Formosa.dev."
              />
            )}
            <Button
              href={contactWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="accent"
              icon={<MessageCircle />}
              className="mt-8"
            >
              Quiero colaborar
            </Button>
          </Reveal>
        </EventBackdropSection>

        {/* 04 — Redes */}
        <Section id="redes" tone="soft">
          <Reveal>
            <SectionHeading>Redes</SectionHeading>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {channels
                  .filter(
                    (channel): channel is typeof channel & { url: string } =>
                      Boolean(channel.url)
                  )
                  .map((channel, index) => (
                    <li
                      key={channel.id}
                      className="stagger-item"
                      style={{ "--i": index } as CSSProperties}
                    >
                      <ChannelCard
                        href={channel.url}
                        name={channel.name}
                        note={channel.note}
                        icon={channelIcons[channel.id]}
                      />
                    </li>
                  ))}
                <li
                  className="stagger-item"
                  style={{ "--i": channels.length } as CSSProperties}
                >
                  <ChannelCard
                    href={communityWhatsAppUrl}
                    name="WhatsApp"
                    note="Comunidad oficial"
                    icon={channelIcons.whatsapp}
                  />
                </li>
            </ul>
          </Reveal>
        </Section>

        {/* 05 — Síntesis */}
        <Section ariaLabel="Síntesis" tone="strip" spacing="compact">
          <Reveal>
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-center">
              <span className="font-display text-xl font-black italic md:text-2xl">Aprender.</span>
              <span className="font-display text-xl font-black italic md:text-2xl">Conectar.</span>
              <span className="font-display text-xl font-black italic md:text-2xl">Construir.</span>
              <span className="w-full text-sm font-light text-text-muted md:w-auto md:text-base">
                {institutional.inclusion}
              </span>
            </div>
          </Reveal>
        </Section>

        {/* 06 — Qué es Formosa.dev */}
        <EventBackdropSection
          id="que-es"
          imageSrc="/assets/eventos/road-to-colosseum/colosseum-07.webp"
        >
          <Reveal>
            <SectionHeading className="max-w-2xl" accent="construir">
              Una comunidad para construir desde acá.
            </SectionHeading>
            <p className="mt-5 max-w-2xl text-lg font-light leading-relaxed text-text-muted">
              La distancia no debería impedir acceder a personas, conocimiento,
              proyectos y oportunidades. Formosa.dev conecta y multiplica lo que ya
              existe en la provincia: talento, ganas de construir y territorio.
            </p>
            <dl className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {pillars.map((pillar, index) => (
                <div
                  key={pillar.title}
                  className="stagger-item"
                  style={{ "--i": index } as CSSProperties}
                >
                  <dt className="flex items-center gap-3">
                    <span className="orb flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-display text-sm font-black italic tabular-nums text-white">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="font-semibold">{pillar.title}</span>
                  </dt>
                  <dd className="mt-2 pl-14 text-sm font-light leading-relaxed text-text-muted">
                    {pillar.description}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </EventBackdropSection>

        {/* 07 — Misión territorial / Mapa de Formosa */}
        <Section id="territorio" tone="dark">
          <Reveal>
            <SectionHeading className="max-w-2xl" accent="encienda">
              Queremos que Formosa.dev se encienda en cada localidad
            </SectionHeading>
            <p className="mt-5 max-w-2xl text-lg font-light leading-relaxed text-crema/80">
              La métrica no es cuántas localidades visitamos, sino cuántas quedan
              con capacidad de sostener actividad local propia. Cada punto del
              mapa es una comunidad que arranca, un referente que aparece y un
              camino hacia el primer encuentro.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            <Reveal scale>
              <figure>
                <Image
                  src="/assets/campaigns/el-comercial-cowork/background-banado-la-estrella.png"
                  alt="Bañado La Estrella, humedal formoseño con aves y vegetación"
                  width={941}
                  height={1672}
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="media-glow-dark h-auto w-full rounded-card object-cover"
                />
                <figcaption className="mt-3 text-xs font-light text-crema/60">
                  Bañado La Estrella, Formosa.
                </figcaption>
              </figure>
            </Reveal>
            <Reveal scale delay={100}>
              <figure>
                <Image
                  src="/assets/campaigns/el-comercial-cowork/background-cruz-del-norte.png"
                  alt="Cielo nocturno de Formosa con la constelación de la Cruz del Norte"
                  width={1122}
                  height={1402}
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="media-glow-dark h-auto w-full rounded-card object-cover"
                />
                <figcaption className="mt-3 text-xs font-light text-crema/60">
                  La Cruz del Norte, desde Formosa.
                </figcaption>
              </figure>
            </Reveal>
          </div>

          <Reveal>
            <div className="surface-well-dark mt-10 rounded-card border border-crema/15 p-6">
              <Eyebrow tone="onDark">Estados de una localidad</Eyebrow>
              <ul className="mt-4 flex flex-wrap gap-2.5">
                {localityStates.map((state) =>
                  state === currentLocalityState ? (
                    <li
                      key={state}
                      className="orb flex items-center gap-2 rounded-pill px-4 py-2 text-sm font-semibold text-white"
                    >
                      <span className="live-dot" aria-hidden="true" />
                      {state}
                    </li>
                  ) : (
                    <li
                      key={state}
                      className="orb-dark rounded-pill px-4 py-2 text-sm text-crema/80"
                    >
                      {state}
                    </li>
                  )
                )}
              </ul>
              <p className="mt-4 text-sm font-light leading-relaxed text-crema/70">
                Empezamos por Formosa Capital, en comunidad en formación. El resto
                del mapa se enciende cuando haya alguien dispuesto a construir
                comunidad en su localidad.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                href={teamFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="onDarkAccent"
                icon={<UserPlus />}
              >
                Quiero activar mi localidad
              </Button>
              <Button
                href={contactWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="onDarkSecondary"
                icon={<MessageCircle />}
              >
                Ofrecer una sede
              </Button>
            </div>
          </Reveal>
        </Section>

        {/* 08 — Café Meetup / Sedes */}
        <EventBackdropSection
          id="cafe"
          imageSrc="/assets/eventos/road-to-colosseum/colosseum-03.webp"
        >
          <Reveal>
            <SectionHeading className="max-w-2xl" accent="sede">
              Tu espacio puede ser sede de encuentros
            </SectionHeading>
            <p className="mt-5 max-w-2xl text-lg font-light leading-relaxed text-text-muted">
              Cafés, bares, universidades, coworks, empresas e instituciones
              pueden recibir encuentros pequeños y recurrentes. No es un pedido de
              favor: es una colaboración donde el espacio aporta hospitalidad y la
              comunidad aporta convocatoria y contenido.
            </p>
            <a
              href={contactWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-glow group mt-8 flex min-h-[58px] max-w-xl items-center gap-3 rounded-card px-4 py-3 text-white transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus active:scale-[0.98]"
            >
              <span className="cta-tile flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl">
                <Coffee aria-hidden="true" className="size-5" />
              </span>
              <span className="min-w-0 flex-1 text-[17px] font-bold leading-tight">
                Quiero recibir un meetup
              </span>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 transition-colors group-hover:bg-white/25">
                <ChevronRight
                  aria-hidden="true"
                  className="chevron-bounce size-5"
                />
              </span>
            </a>
          </Reveal>
        </EventBackdropSection>

        {/* 09 — Equipo / Organización */}
        <Section id="equipo">
          <Reveal>
            <SectionHeading>
              Quiénes son parte de la organización de Formosa.dev
            </SectionHeading>
            <p className="mt-5 max-w-2xl text-lg font-light leading-relaxed text-text-muted">
              La comunidad la sostienen voluntarios en community management,
              eventos, contenido y diseño. Una organización abierta, no una marca
              personal.
            </p>
            <p className="mt-4 max-w-2xl font-light leading-relaxed text-text-muted">
              {teamRecruit.pitch}
            </p>
            <div className="mt-6">
              <Button
                href={teamFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="accent"
                icon={<UserPlus />}
              >
                Quiero sumarme al equipo
              </Button>
              <p className="mt-3 max-w-md text-sm font-light leading-relaxed text-text-muted">
                {teamRecruit.ctaNote}
              </p>
            </div>
            <EmptyState
              className="mt-8 max-w-2xl"
              icon={<Users className="size-5" />}
              title="El equipo está tomando forma."
              description="Cuando haya roles confirmados, van a aparecer acá con su función."
            />
          </Reveal>
        </Section>

        {/* 10 — FAQ */}
        <Section id="faq" tone="soft" width="narrow">
          <Reveal>
            <SectionHeading>Preguntas frecuentes</SectionHeading>
            <div className="mt-8 space-y-3">
              {faq.map((item, index) => (
                <details
                  key={item.question}
                  className="stagger-item group rounded-control border border-hairline-soft bg-surface px-5 py-4 transition-colors duration-200 open:border-hairline hover:bg-canvas-soft"
                  style={{ "--i": index } as CSSProperties}
                >
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus [&::-webkit-details-marker]:hidden">
                    <span>{item.question}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className="size-4 shrink-0 text-text-muted transition-transform duration-300 group-open:rotate-180 group-open:text-accent motion-reduce:transition-none"
                    />
                  </summary>
                  <p className="mt-3 font-light leading-relaxed text-text-muted">
                    {item.answer}
                  </p>
                  {item.link ? (
                    <a
                      href={item.link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group mt-2 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-text transition-colors duration-200 hover:text-lapacho focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                    >
                      {item.link.label}
                      <ChevronRight
                        aria-hidden="true"
                        className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      />
                    </a>
                  ) : null}
                </details>
              ))}
            </div>
          </Reveal>
        </Section>

        {/* 11 — CTA final */}
        <EventBackdropSection
          id="sumate"
          imageSrc="/assets/eventos/road-to-colosseum/colosseum-05.webp"
          width="cta"
          className="text-center"
        >
          <Reveal>
            <SectionHeading size="lg">
              Hay gente de acá construyendo. Falta que te sumes{" "}
              <span className="highlight font-display font-black italic">vos</span>.
            </SectionHeading>
            <p className="mx-auto mt-5 max-w-xl text-lg font-light leading-relaxed text-text-muted">
              {institutional.inclusion} La comunidad es gratis, abierta y arranca
              desde Formosa.
            </p>
            <div className="relative mt-10 flex flex-col items-center gap-4">
              <div
                aria-hidden="true"
                className="bloom -inset-x-16 -inset-y-12"
              />
              <CommunityJoinTrigger className={buttonClass({ variant: "accent", size: "lg" })}>
                <WhatsAppIcon className="size-4" />
                Entrar a la comunidad
              </CommunityJoinTrigger>
              <p className="relative max-w-sm text-sm font-light text-text-muted">{joinNote}</p>
            </div>
          </Reveal>
        </EventBackdropSection>
      </main>

      <Footer />
    </>
  );
}
