import { ThemeProvider } from '~/components/theme-provider';
import {
  ProjectSection,
  ProjectSectionContent,
  ProjectSectionHeading,
  ProjectSectionText,
  ProjectTextRow,
} from '~/layouts/project';
import { useInViewport, useScrollRest } from '~/hooks';
import { useLocale } from '~/i18n';
import { Suspense, lazy, useMemo, useRef } from 'react';
import styles from './ux-ui-web-design.module.css';

const Earth = lazy(() =>
  import('~/components/earth').then(module => ({ default: module.Earth }))
);
const EarthSection = lazy(() =>
  import('~/components/earth').then(module => ({ default: module.EarthSection }))
);

const copy = {
  en: {
    h1: 'Design you can pick up and turn around.',
    t1: 'A website does not have to be flat. We build 3D and movement into software and sites where it helps: a product you can look at from every side, a process you can walk through, a story that moves along while you scroll.',
    h2: 'Seen from every side',
    t2: 'Scroll and the camera moves with you. Each step shows a different side, so a visitor understands in seconds what would otherwise take a page of text.',
    h3: 'Yours to explore',
    t3: 'Click and drag to turn the globe yourself. Design that reacts to the person using it holds attention longer than design you only look at.',
    h4: 'Under the surface',
    t4: 'Behind every screen there are layers: the screens you see, the building blocks they are made of, and the technology that carries it. We design all three, so it stays fast and easy to extend.',
    labels: ['Screens', 'Building blocks', 'Technology'],
  },
  nl: {
    h1: 'Design dat je kunt vastpakken en omdraaien.',
    t1: 'Een website hoeft niet plat te zijn. We bouwen 3D en beweging in software en sites waar het helpt: een product dat je van alle kanten bekijkt, een proces waar je doorheen loopt, een verhaal dat meebeweegt terwijl je scrolt.',
    h2: 'Van elke kant bekeken',
    t2: 'Scroll en de camera beweegt mee. Elke stap laat een andere kant zien, zodat een bezoeker in seconden begrijpt waar je anders een pagina tekst voor nodig hebt.',
    h3: 'Zelf verkennen',
    t3: 'Klik en sleep om de wereldbol zelf te draaien. Design dat reageert op wie het gebruikt, houdt de aandacht langer vast dan design waar je alleen naar kijkt.',
    h4: 'Onder de oppervlakte',
    t4: 'Achter elk scherm zitten lagen: de schermen die je ziet, de bouwstenen waar ze van gemaakt zijn, en de techniek die het draagt. We ontwerpen alle drie, zodat het snel blijft en makkelijk uit te breiden is.',
    labels: ['Schermen', 'Bouwstenen', 'Techniek'],
  },
};

const full = ['Atmosphere', 'EarthFull'];
const cut = ['EarthPartial', 'Chunk'];
const loop = ['0:loop'];
const hidden = ['Atmosphere', 'EarthPartial', 'Chunk', 'EarthFull'];
const origin = [0, 0, 0];
const nearOptions = { rootMargin: '900px 0px' };

// The 3D globe that closes the design page. Scrolling moves the camera around
// it and, at the end, opens it up. It is only loaded once you are close.
export const DesignEarth = () => {
  const c = copy[useLocale()] || copy.nl;
  const ref = useRef();
  const close = useInViewport(ref, true, nearOptions);
  // Building the globe takes a phone a moment. That happens while the page
  // stands still, never in the middle of a scroll.
  const near = useScrollRest(close, 250);
  const labels = useMemo(
    () =>
      [0.75, 0.55, 0.35].map((y, index) => ({
        position: [-0.24, y, 0.24],
        text: c.labels[index],
        delay: 800,
        hidden: true,
      })),
    [c]
  );

  return (
    <div ref={ref} className={styles.earthWrap}>
      {near && (
        <ThemeProvider theme="dark" data-invert>
          <Suspense>
            <Earth
              className={styles.earth}
              hideMeshes={hidden}
              position={origin}
              labels={labels}
              scale={0.6}
            >
              <EarthSection scrim animations={loop} camera={[0, 0, 1.5]} meshes={full}>
                <ProjectSection>
                  <ProjectSectionContent>
                    <ProjectTextRow center>
                      <ProjectSectionHeading>{c.h1}</ProjectSectionHeading>
                      <ProjectSectionText>{c.t1}</ProjectSectionText>
                    </ProjectTextRow>
                  </ProjectSectionContent>
                </ProjectSection>
              </EarthSection>
              <EarthSection animations={loop} camera={[0, 0, 2.4]} meshes={full} />
              <EarthSection animations={loop} camera={[1.14, -1.39, 0.94]} meshes={full}>
                <ProjectSection>
                  <ProjectSectionContent width="xl">
                    <ProjectTextRow justify="end" width="s">
                      <ProjectSectionHeading level={4} as="h3">
                        {c.h2}
                      </ProjectSectionHeading>
                      <ProjectSectionText>{c.t2}</ProjectSectionText>
                    </ProjectTextRow>
                  </ProjectSectionContent>
                </ProjectSection>
              </EarthSection>
              <EarthSection animations={loop} camera={[1.17, 0.69, -1.47]} meshes={full}>
                <ProjectSection>
                  <ProjectSectionContent width="xl">
                    <ProjectTextRow justify="start" width="s">
                      <ProjectSectionHeading level={4} as="h3">
                        {c.h3}
                      </ProjectSectionHeading>
                      <ProjectSectionText>{c.t3}</ProjectSectionText>
                    </ProjectTextRow>
                  </ProjectSectionContent>
                </ProjectSection>
              </EarthSection>
              <EarthSection animations={loop} camera={[1.81, 0.51, 0.43]} meshes={full} />
              <EarthSection
                animations={loop}
                camera={[0.37, 1.02, 1.84]}
                meshes={cut}
                labels={c.labels}
              >
                <ProjectSection>
                  <ProjectSectionContent width="xl">
                    <ProjectTextRow justify="end" width="s">
                      <ProjectSectionHeading level={4} as="h3">
                        {c.h4}
                      </ProjectSectionHeading>
                      <ProjectSectionText>{c.t4}</ProjectSectionText>
                    </ProjectTextRow>
                  </ProjectSectionContent>
                </ProjectSection>
              </EarthSection>
              <EarthSection
                scrimReverse
                animations={loop}
                camera={[0.37, 1.02, 1.84]}
                meshes={full}
              />
            </Earth>
          </Suspense>
        </ThemeProvider>
      )}
    </div>
  );
};
