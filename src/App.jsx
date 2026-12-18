import { Helmet } from 'react-helmet';
import { NavLink } from 'react-router';

// react-svg method
// import { ReactSVG } from 'react-svg';

// vite-plugin-svgr method (SVG => Component)
import Pic from '../dist/assets/img/pic.svg?react';

function App() {
  return (
    <>
      <Helmet>
        <title>extensif</title>
        <meta name="description" content="extensif website" />
      </Helmet>

      <header role="banner">
        <nav role="navigation" aria-label="Navigation principale">
          <ul>
            <li><NavLink to="/">Accueil</NavLink></li>
            <li><NavLink to="/about">À propos</NavLink></li>
          </ul>
        </nav>
      </header>

      <main role="main">
        <section id="head">
          <h1>EXTENSIF</h1>
          <h2>Que fait le live streaming au développement des sensibilités politiques ?</h2>
          <div>
            <p>EXTENSIF vise à rendre observables les pratiques de socialisation politique des communautés du live streaming – contenus vidéos diffusés et commentés en direct sur internet. </p>
            <p>Pour une part croissante de la population, ces pratiques sont devenues centrales pour s’informer et élaborer ses opinions et attitudes politiques. Cependant, la fermeture des APIs et le caractère diffus des pratiques en question les rend difficiles à étudier. </p>
            <p>EXTENSIF répond à ce défi en articulant une enquête en sciences sociales et design avec une recherche en sciences du numérique sur la mise en observabilité des pratiques en ligne par le moyen d’extensions de navigateur.</p>
          </div>
          {/* react-svg method */}
          {/* <ReactSVG src="../dist/assets/img/pic.svg" aria-hidden="true" /> */}
          {/* vite-plugin-svgr method */}
          <Pic aria-hidden="true" />
        </section>
        <section id="content">
            <p>À travers l’articulation entre recherche en design, en sciences sociales et en sciences du numérique, <em>EXTensions web de recherche pour des Enquêtes situées et des iNStrumentations Flexibles </em>(EXTENSIF) a pour objectif de produire un instrument de recherche novateur par ses méthodes de collecte, stockage et activation des données, utilisable par une variété de communautés et pensé pour être maintenu dans la durée et dérivé pour d’autres projets. Le projet fera émerger des connaissances sur (1) les mécanismes de socialisation politique propres aux communautés formées par les plateformes de <em>live streaming</em>, et (2) les conditions méthodologiques et techniques d’une observabilité « post-API » du web, fondée sur des méthodes participatives et des extensions de navigateur expérimentales : quelles traces collecter, comment les rendre interprétables via des méthodes quali-quantitatives et participatives, et quels mécanismes de robustesse et de protection de la vie privée rendent ces méthodes intègres et réplicables.&nbsp;</p>
            <p>Le protocole d’enquête pilote combine des méthodes ethnographiques, participatives et numériques. Il consiste à inviter des membres de communautés de <em>live streaming</em> à collecter et interroger leurs propres traces d’activité sur une période étendue via une co-enquête équipée (extension et entretiens), puis les problématiser en groupe via des ateliers d’enquête collective.&nbsp;</p>
            <p>EXTENSIF met les « enquêtés » au cœur de l’interprétation de leurs traces via des méthodes radicalement participatives : il ne s’agit pas seulement de solliciter le « don » de données pour en faire une analyse éclairée, mais plutôt de reconstruire le sens des traces et les problématiser avec le concours direct des personnes, en les équipant et en les impliquant dans l’étude des ressorts et effets politiques de leurs pratiques associées au live streaming sur un mode actif, réflexif et soutenu dans la durée.</p>
            <p>La recherche en sciences numériques associée porte sur la conception d’extensions de navigateur qui reposent intégralement sur les capacités de stockage et de calcul du navigateur pour collecter, traiter et interpréter des données, ainsi que les conditions de maintenance de telles extensions selon des méthodes semi-automatiques. Il s’agit par ce biais de développer des outils « privacy-friendly by design » qui reconfigurent les limites déontologiques et pratiques des méthodologies d’enquête en sciences sociales portant sur des pratiques et opinions sensibles.</p>
            <p>Les résultats seront partagés en priorité avec les communautés de recherche en sciences sociales du numérique, en méthodes inventives &amp; recherche en design, et en Interactions Humains Machine ; puis avec des acteurs de l’audit des plateformes, du journalisme et de l’éducation aux médias.&nbsp;</p>
            <p>À son terme, EXTENSIF doit équiper une communauté d’enquêteur-ices numériques tirant pleinement parti des extensions de navigateurs, à travers (1) un écosystème d’extensions et modules réutilisables et adaptables, sous license libre ; (2) des pratiques de maintenance et de gouvernance ouverte contribuant à la pérennité des instruments de recherche de ce type ; (3) une communauté interdisciplinaire et plurielle (recherche, journalisme, régulation, EMI) capable de produire des diagnostics robustes à propos de l’élaboration des sensibilités politiques dans les communautés du <em>live streaming</em>.</p>
            <p><em>Ce projet de recherche est financé par le </em><a href="https://piq.inria.fr/" target="_blank" rel="noopener noreferrer"><em>Programme Inria Quadrant</em></a><em> dans le cadre du dispositif</em><a href="https://www.economie.gouv.fr/france-2030" target="_blank" rel="noopener noreferrer"> <em>France 2030</em></a><em>, porté par</em><a href="https://inria.fr/" target="_blank" rel="noopener noreferrer"> <em>Inria</em></a><em> et opéré par l’agence de programmes Numérique - algorithmes, logiciels et usages.</em></p>       
        </section>
      </main>
      <footer role="contentinfo">
        <a href="https://medialab.sciencespo.fr/activites/extensif/">Page institutionnelle</a>
      </footer>
    </>
  )
}

export default App
