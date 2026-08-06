// Generate FR/EN/DE i18n architecture. Catalog values use JS double-quoted strings so apostrophes need no escaping.
import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const root = 'c:/Users/user/Downloads/Sawatdi';
const W = (rel, c) => { const p = join(root, rel); mkdirSync(join(p, '..'), { recursive: true }); writeFileSync(p, c, 'utf8'); };
const toObj = (pairs) => Object.fromEntries(pairs.map(([k, v]) => [k, v]));

// ---------- astro.config.mjs ----------
W('astro.config.mjs', `import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import cloudflare from '@astrojs/cloudflare';
import VitePWA from '@vite-pwa/astro';

export default defineConfig({
  site: 'https://sawatdi.pages.dev',
  output: 'static',
  adapter: cloudflare({ mode: 'directory' }),
  trailingSlash: 'ignore',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'fr', 'de'],
    routing: { manual: true, redirectToDefaultLocale: false },
    fallback: { fr: 'en', de: 'en' }
  },
  integrations: [
    react(),
    tailwind({ applyBaseStyles: false }),
    mdx(),
    sitemap({ i18n: { defaultLocale: 'en', locales: { en: 'en', fr: 'fr', de: 'de' } } }),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'robots.txt'],
      manifest: {
        name: 'Sawasdee Thai Learning Companion',
        short_name: 'Sawasdee',
        description: 'A practice-first companion for learning spoken and written Thai.',
        lang: 'en',
        start_url: '/',
        display: 'standalone',
        background_color: '#f9f9fb',
        theme_color: '#004d34',
        icons: [
          { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' }
        ]
      },
      workbox: {
        globPatterns: ['**/*.{css,js,html,svg,png,woff2,ico}'],
        runtimeCaching: [{
          urlPattern: ({ url }) => url.pathname.startsWith('/fonts/'),
          handler: 'CacheFirst',
          options: { cacheName: 'fonts', expiration: { maxEntries: 10, maxAgeSeconds: 60 * 60 * 24 * 365 } }
        }]
      }
    })
  ],
  vite: { resolve: { alias: { '@': '/src' } } }
});
`);

// ---------- message catalogs ----------
const en = toObj([
  ['app.name', 'Sawasdee Companion'],
  ['app.tagline', 'a practice-first hub for learning spoken and written Thai.'],
  ['nav.home', 'Home'], ['nav.situations', 'Situations'], ['nav.practice', 'Practice'], ['nav.ocr', 'OCR'], ['nav.profile', 'Profile'],
  ['action.menu', 'Menu'], ['action.continue', 'Continue'], ['action.continueChallenge', 'Continue Challenge'],
  ['action.startReview', 'Start Review'], ['action.learnMore', 'Learn More'], ['action.seeAll', 'See all'],
  ['action.play', 'Play audio'], ['action.star', 'Favourite'], ['action.library', 'Photo library'],
  ['action.flash', 'Flash'], ['action.capture', 'Capture'], ['action.signOut', 'Sign Out'],
  ['search.placeholder', 'Search phrases, lessons...'], ['search.aria', 'Search phrases and lessons'],
  ['home.nextLesson.label', 'Next Lesson'], ['home.nextLesson.title', 'Ordering Street Food'], ['home.nextLesson.progress', '65% Complete'],
  ['home.categories.food', 'Food'], ['home.categories.travel', 'Travel'], ['home.categories.essentials', 'Essentials'], ['home.categories.social', 'Social'],
  ['home.expression.title', "Today's Expression"], ['home.expression.phrase', 'Khor thod khrap'], ['home.expression.meaning', '"Excuse me / I\'m sorry"'],
  ['home.favorites.title', 'Favorite Phrases'],
  ['home.fav1.title', 'Aroi mak'], ['home.fav1.sub', 'Very delicious'],
  ['home.fav2.title', 'Tao rai?'], ['home.fav2.sub', 'How much?'],
  ['home.fav3.title', 'Sawasdee'], ['home.fav3.sub', 'Hello / Goodbye'],
  ['situations.title', 'Situations Hub'],
  ['situations.subtitle', 'Master real-world Thai conversations with contextual practice scenarios designed for life in the Kingdom.'],
  ['situations.challenge.badge', 'Weekly Challenge'], ['situations.challenge.title', 'Ordering Street Food Like a Local'],
  ['situations.challenge.sub', "Practice asking for 'not spicy' and customizing your order."],
  ['situations.streak', 'Daily Streak'], ['situations.streak.body', "You're on a 5-day streak! Keep it alive."], ['situations.modules', 'Modules'],
  ['practice.welcome', 'Welcome back, Traveler'],
  ['practice.subtitle', "Your Thai journey is gaining momentum. Ready for today's goals?"],
  ['practice.streak', 'Current Streak'],
  ['practice.stat.completed', 'Completed'], ['practice.stat.avgScore', 'Avg score'], ['practice.stat.quizzes', 'Quizzes taken'], ['practice.stat.dayStreak', 'Day streak'],
  ['practice.goal.badge', 'DAILY GOAL'], ['practice.goal.title', 'Master 5 Common Phrases'],
  ['practice.goal.body', 'Learn essential social interactions for your next trip to Chiang Mai.'],
  ['practice.goal.progress', 'Current Progress'], ['practice.goal.progressLabel', '3/5 Completed'],
  ['practice.review.title', 'Weekly Review'], ['practice.review.body', 'Master 14 phrases you struggled with this week.'],
  ['practice.tools.flashcards', 'Flash Cards'], ['practice.tools.flashcards.body', 'Build your core vocabulary with 250+ essential Thai nouns.'],
  ['practice.tools.quizzes', 'Quizzes'], ['practice.tools.quizzes.body', 'Train your ear for the unique tones and rhythm of Thai.'],
  ['practice.tools.speaking', 'Speaking'], ['practice.tools.speaking.body', 'Real-time pronunciation check powered by synthesis.'],
  ['ocr.title', 'OCR'], ['ocr.analysis', 'Analysis Complete'], ['ocr.detected', 'Detected Result'], ['ocr.readAloud', 'Read aloud'],
  ['ocr.thai', 'ยินดีต้อนรับสู่ประเทศไทย'], ['ocr.rt', 'Yin-dee dton-rub soo pra-tet Thai'], ['ocr.translation', 'Welcome to Thailand'], ['ocr.wordbyword', 'Word-by-word'],
  ['profile.name', 'Somchai Ratanapakdee'], ['profile.level', 'Level 12 Intermediate Scholar'],
  ['profile.dailyStreak', 'Daily Streak'], ['profile.nextMilestone', 'Next Milestone'],
  ['profile.stats.words', 'Words Learned'], ['profile.stats.days', 'Days Active'], ['profile.stats.accuracy', 'Avg. Accuracy'],
  ['profile.tools', 'Library & Tools'],
  ['profile.tools.favorites', 'Favorites'], ['profile.tools.favorites.badge', '48 saved'],
  ['profile.tools.downloads', 'Downloads'], ['profile.tools.downloads.badge', '2.4 GB used'],
  ['profile.tools.subscription', 'Subscription details'], ['profile.tools.subscription.badge', 'Premium Plus'],
  ['profile.tools.settings', 'App Settings'],
  ['language.label', 'Language'], ['language.en', 'English'], ['language.fr', 'Français'], ['language.de', 'Deutsch'],
  ['notfound.title', 'Page not found'], ['notfound.body', 'The page you wanted has wandered off.'], ['notfound.home', 'Back home'],
  ['about.title', 'About'], ['about.body', 'Sawasdee Companion is a practice-first companion for learners of spoken and written Thai. It pairs compact lessons with spaced-repetition flashcards and quick quizzes — all offline-ready as an installed PWA.'],
  ['about.progress', 'Your progress'], ['about.progressNote', 'Stored locally on this device — never sent anywhere.'],
  ['privacy.title', 'Privacy'], ['privacy.body', 'Sawasdee Companion is a static, offline-capable PWA. We do not run a backend that stores personal data.'],
  ['lessons.title', 'All lessons'], ['lessons.open', 'Open lesson'], ['lessons.objectives', "What you'll learn"],
  ['flashcards.title', 'Flashcard decks'], ['flashcards.subtitle', 'Tap a deck to practice. Cards sync to your SRS schedule.'], ['flashcards.practice', 'Practice'],
  ['flashcards.pageTitle', 'Flashcards'], ['flashcards.help', 'Click a card to flip. After revealing, rate your recall. Press 1–4 for again, hard, good, easy.'],
  ['flashcards.reveal', 'Reveal answer'], ['flashcards.again', 'again'], ['flashcards.hard', 'hard'], ['flashcards.good', 'good'], ['flashcards.easy', 'easy'],
  ['flashcards.pronounce', 'Pronounce card'], ['flashcards.cardOf', 'Card {current} of {total}'],
  ['flashcards.reviewed', 'reviewed {n}'], ['flashcards.noCards', 'No cards in this deck.'],
  ['quizzes.title', 'Quizzes'], ['quizzes.subtitle', '{n} quizzes available.'], ['quizzes.start', 'Start quiz'],
  ['quizzes.cards', '{n} cards'], ['quizzes.questions', '{n} questions'], ['quizzes.check', 'Check answers'], ['quizzes.score', 'You scored {correct} / {total}']
]);

const fr = toObj([
  ['app.name', 'Sawasdee Companion'],
  ['app.tagline', "un compagnon orienté pratique pour apprendre le thaï parlé et écrit."],
  ['nav.home', 'Accueil'], ['nav.situations', 'Situations'], ['nav.practice', 'Pratique'], ['nav.ocr', 'OCR'], ['nav.profile', 'Profil'],
  ['action.menu', 'Menu'], ['action.continue', 'Continuer'], ['action.continueChallenge', 'Continuer le défi'],
  ['action.startReview', 'Commencer la révision'], ['action.learnMore', 'En savoir plus'], ['action.seeAll', 'Tout voir'],
  ['action.play', "Lire l'audio"], ['action.star', 'Favori'], ['action.library', 'Photothèque'],
  ['action.flash', 'Flash'], ['action.capture', 'Capturer'], ['action.signOut', 'Déconnexion'],
  ['search.placeholder', 'Rechercher des phrases, des leçons...'], ['search.aria', 'Rechercher des phrases et des leçons'],
  ['home.nextLesson.label', 'Prochaine leçon'], ['home.nextLesson.title', 'Commander de la nourriture de rue'], ['home.nextLesson.progress', '65 % terminé'],
  ['home.categories.food', 'Nourriture'], ['home.categories.travel', 'Voyage'], ['home.categories.essentials', 'Essentiels'], ['home.categories.social', 'Social'],
  ['home.expression.title', "L'expression du jour"], ['home.expression.phrase', 'Khor thod khrap'], ['home.expression.meaning', '"Excusez-moi / Je suis désolé"'],
  ['home.favorites.title', 'Phrases préférées'],
  ['home.fav1.title', 'Aroi mak'], ['home.fav1.sub', 'Très délicieux'],
  ['home.fav2.title', 'Tao rai ?'], ['home.fav2.sub', 'Combien ?'],
  ['home.fav3.title', 'Sawasdee'], ['home.fav3.sub', 'Bonjour / Au revoir'],
  ['situations.title', 'Centre de situations'],
  ['situations.subtitle', 'Maîtrisez les conversations thaï du quotidien grâce à des scénarios pratiques conçus pour la vie au Royaume.'],
  ['situations.challenge.badge', 'Défi hebdomadaire'], ['situations.challenge.title', 'Commander de la nourriture de rue comme un local'],
  ['situations.challenge.sub', "Entraînez-vous à demander « non épicé » et à personnaliser votre commande."],
  ['situations.streak', 'Série du jour'], ['situations.streak.body', 'Vous êtes sur une série de 5 jours ! Maintenez-la.'], ['situations.modules', 'modules'],
  ['practice.welcome', 'Bon retour, voyageur'],
  ['practice.subtitle', "Votre apprentissage du thaï prend de l'ampleur. Prêt pour les objectifs du jour ?"],
  ['practice.streak', 'Série en cours'],
  ['practice.stat.completed', 'Terminées'], ['practice.stat.avgScore', 'Score moyen'], ['practice.stat.quizzes', 'Quiz passés'], ['practice.stat.dayStreak', 'Jours de série'],
  ['practice.goal.badge', 'OBJECTIF DU JOUR'], ['practice.goal.title', 'Maîtriser 5 phrases courantes'],
  ['practice.goal.body', 'Apprenez les interactions sociales essentielles pour votre prochain voyage à Chiang Maï.'],
  ['practice.goal.progress', 'Progression'], ['practice.goal.progressLabel', '3/5 terminés'],
  ['practice.review.title', 'Révision hebdomadaire'], ['practice.review.body', 'Maîtrisez 14 phrases qui vous ont posé problème cette semaine.'],
  ['practice.tools.flashcards', 'Flashcards'], ['practice.tools.flashcards.body', 'Construisez votre vocabulaire de base avec plus de 250 noms thaï essentiels.'],
  ['practice.tools.quizzes', 'Quiz'], ['practice.tools.quizzes.body', 'Entraînez votre oreille aux tons et au rythme uniques du thaï.'],
  ['practice.tools.speaking', 'Prononciation'], ['practice.tools.speaking.body', 'Vérification de pronunciation en temps réel grâce à la synthèse vocale.'],
  ['ocr.title', 'OCR'], ['ocr.analysis', 'Analyse terminée'], ['ocr.detected', 'Résultat détecté'], ['ocr.readAloud', 'Lire à voix haute'],
  ['ocr.thai', 'ยินดีต้อนรับสู่ประเทศไทย'], ['ocr.rt', 'Yin-dee dton-rub soo pra-tet Thai'], ['ocr.translation', 'Bienvenue en Thaïlande'], ['ocr.wordbyword', 'Mot à mot'],
  ['profile.name', 'Somchai Ratanapakdee'], ['profile.level', 'Niveau 12 Érudit intermédiaire'],
  ['profile.dailyStreak', 'Série du jour'], ['profile.nextMilestone', 'Prochain palier'],
  ['profile.stats.words', 'Mots appris'], ['profile.stats.days', 'Jours actifs'], ['profile.stats.accuracy', 'Précision moy.'],
  ['profile.tools', 'Bibliothèque & outils'],
  ['profile.tools.favorites', 'Favoris'], ['profile.tools.favorites.badge', '48 enregistrés'],
  ['profile.tools.downloads', 'Téléchargements'], ['profile.tools.downloads.badge', '2,4 Go utilisés'],
  ['profile.tools.subscription', "Détails de l'abonnement"], ['profile.tools.subscription.badge', 'Premium Plus'],
  ['profile.tools.settings', "Paramètres de l'app"],
  ['language.label', 'Langue'], ['language.en', 'English'], ['language.fr', 'Français'], ['language.de', 'Deutsch'],
  ['notfound.title', 'Page introuvable'], ['notfound.body', "La page que vous cherchez s'est égarée."], ['notfound.home', "Retour à l'accueil"],
  ['about.title', 'À propos'], ['about.body', 'Sawasdee Companion est un compagnon orienté pratique pour apprendre le thaï parlé et écrit. Il combine de courtes leçons avec des flashcards à répétition espacée et des quiz — le tout utilisable hors-ligne comme PWA installée.'],
  ['about.progress', 'Votre progression'], ['about.progressNote', 'Stockée localement sur cet appareil — jamais envoyée nulle part.'],
  ['privacy.title', 'Confidentialité'], ['privacy.body', "Sawasdee Companion est une PWA statique utilisable hors-ligne. Nous n'exploitons aucun backend contenant des données personnelles."],
  ['lessons.title', 'Toutes les leçons'], ['lessons.open', 'Ouvrir la leçon'], ['lessons.objectives', 'Ce que vous apprendrez'],
  ['flashcards.title', 'Paquets de flashcards'], ['flashcards.subtitle', 'Touchez un paquet pour pratiquer. Les cartes suivent votre planification SRS.'], ['flashcards.practice', 'Pratiquer'],
  ['flashcards.pageTitle', 'Flashcards'], ['flashcards.help', 'Cliquez sur une carte pour la retourner. Après révélation, évaluez votre rappel. Tapez 1–4 pour again, hard, good, easy.'],
  ['flashcards.reveal', 'Révéler la réponse'], ['flashcards.again', 'à revoir'], ['flashcards.hard', 'difficile'], ['flashcards.good', 'correct'], ['flashcards.easy', 'facile'],
  ['flashcards.pronounce', 'Prononcer la carte'], ['flashcards.cardOf', 'Carte {current} sur {total}'],
  ['flashcards.reviewed', 'vues {n}'], ['flashcards.noCards', 'Aucune carte dans ce paquet.'],
  ['quizzes.title', 'Quiz'], ['quizzes.subtitle', '{n} quiz disponibles.'], ['quizzes.start', 'Commencer le quiz'],
  ['quizzes.cards', '{n} cartes'], ['quizzes.questions', '{n} questions'], ['quizzes.check', 'Vérifier les réponses'], ['quizzes.score', 'Score : {correct} / {total}']
]);

const de = toObj([
  ['app.name', 'Sawasdee Companion'],
  ['app.tagline', 'ein übungsorientierter Begleiter für gesprochenes und geschriebenes Thai.'],
  ['nav.home', 'Start'], ['nav.situations', 'Situationen'], ['nav.practice', 'Üben'], ['nav.ocr', 'OCR'], ['nav.profile', 'Profil'],
  ['action.menu', 'Menü'], ['action.continue', 'Weiter'], ['action.continueChallenge', 'Herausforderung fortsetzen'],
  ['action.startReview', 'Wiederholung starten'], ['action.learnMore', 'Mehr erfahren'], ['action.seeAll', 'Alle ansehen'],
  ['action.play', 'Audio abspielen'], ['action.star', 'Favorit'], ['action.library', 'Fotobibliothek'],
  ['action.flash', 'Blitz'], ['action.capture', 'Aufnehmen'], ['action.signOut', 'Abmelden'],
  ['search.placeholder', 'Phrasen, Lektionen suchen...'], ['search.aria', 'Phrasen und Lektionen suchen'],
  ['home.nextLesson.label', 'Nächste Lektion'], ['home.nextLesson.title', 'Straßenfood bestellen'], ['home.nextLesson.progress', '65 % abgeschlossen'],
  ['home.categories.food', 'Essen'], ['home.categories.travel', 'Reisen'], ['home.categories.essentials', 'Essenzielles'], ['home.categories.social', 'Soziales'],
  ['home.expression.title', 'Ausdruck des Tages'], ['home.expression.phrase', 'Khor thod khrap'], ['home.expression.meaning', '"Entschuldigung / Es tut mir leid"'],
  ['home.favorites.title', 'Lieblingsphrasen'],
  ['home.fav1.title', 'Aroi mak'], ['home.fav1.sub', 'Sehr lecker'],
  ['home.fav2.title', 'Tao rai?'], ['home.fav2.sub', 'Wie viel?'],
  ['home.fav3.title', 'Sawasdee'], ['home.fav3.sub', 'Hallo / Tschüss'],
  ['situations.title', 'Situationen-Hub'],
  ['situations.subtitle', 'Meistere echte Thai-Gespräche mit kontextbasierten Übungsszenarien für das Leben im Königreich.'],
  ['situations.challenge.badge', 'Wöchentliche Herausforderung'], ['situations.challenge.title', 'Straßenfood bestellen wie ein Einheimischer'],
  ['situations.challenge.sub', "Übe, 'nicht scharf' zu verlangen und deine Bestellung anzupassen."],
  ['situations.streak', 'Tägliche Serie'], ['situations.streak.body', 'Du bist auf einer 5-Tage-Serie! Halb sie am Leben.'], ['situations.modules', 'Module'],
  ['practice.welcome', 'Willkommen zurück, Reisender'],
  ['practice.subtitle', 'Deine Thai-Reise bekommt Schwung. Bereit für die heutigen Ziele?'],
  ['practice.streak', 'Aktuelle Serie'],
  ['practice.stat.completed', 'Abgeschlossen'], ['practice.stat.avgScore', 'Ø Punktzahl'], ['practice.stat.quizzes', 'Gemachte Quiz'], ['practice.stat.dayStreak', 'Tage-Serie'],
  ['practice.goal.badge', 'TAGESZIEL'], ['practice.goal.title', '5 gängige Phrasen meistern'],
  ['practice.goal.body', 'Lerne wesentliche soziale Interaktionen für deine nächste Reise nach Chiang Mai.'],
  ['practice.goal.progress', 'Aktueller Fortschritt'], ['practice.goal.progressLabel', '3/5 abgeschlossen'],
  ['practice.review.title', 'Wöchentliche Wiederholung'], ['practice.review.body', 'Meistere 14 Phrasen, die dir diese Woche schwerfielen.'],
  ['practice.tools.flashcards', 'Karten'], ['practice.tools.flashcards.body', 'Baue deinen Grundwortschatz mit über 250 wesentlichen Thai-Nomen auf.'],
  ['practice.tools.quizzes', 'Quiz'], ['practice.tools.quizzes.body', 'Trainiere dein Ohr für die einzigartigen Töne und den Rhythmus des Thai.'],
  ['practice.tools.speaking', 'Sprechen'], ['practice.tools.speaking.body', 'Echtzeit-Ausspracheprüfung per Sprachsynthese.'],
  ['ocr.title', 'OCR'], ['ocr.analysis', 'Analyse abgeschlossen'], ['ocr.detected', 'Erkanntes Ergebnis'], ['ocr.readAloud', 'Vorlesen'],
  ['ocr.thai', 'ยินดีต้อนรับสู่ประเทศไทย'], ['ocr.rt', 'Yin-dee dton-rub soo pra-tet Thai'], ['ocr.translation', 'Willkommen in Thailand'], ['ocr.wordbyword', 'Wort für Wort'],
  ['profile.name', 'Somchai Ratanapakdee'], ['profile.level', 'Stufe 12 Mittlerer Gelehrter'],
  ['profile.dailyStreak', 'Tägliche Serie'], ['profile.nextMilestone', 'Nächster Meilenstein'],
  ['profile.stats.words', 'Gelernte Wörter'], ['profile.stats.days', 'Aktive Tage'], ['profile.stats.accuracy', 'Ø Genauigkeit'],
  ['profile.tools', 'Bibliothek & Werkzeuge'],
  ['profile.tools.favorites', 'Favoriten'], ['profile.tools.favorites.badge', '48 gespeichert'],
  ['profile.tools.downloads', 'Downloads'], ['profile.tools.downloads.badge', '2,4 GB genutzt'],
  ['profile.tools.subscription', 'Abo-Details'], ['profile.tools.subscription.badge', 'Premium Plus'],
  ['profile.tools.settings', 'App-Einstellungen'],
  ['language.label', 'Sprache'], ['language.en', 'English'], ['language.fr', 'Français'], ['language.de', 'Deutsch'],
  ['notfound.title', 'Seite nicht gefunden'], ['notfound.body', 'Die gewünschte Seite hat sich verlaufen.'], ['notfound.home', 'Zurück zum Start'],
  ['about.title', 'Über'], ['about.body', 'Sawasdee Companion ist ein übungsorientierter Begleiter für Lernende von gesprochenem und geschriebenem Thai. Er verbindet kurze Lektionen mit nach dem Wiederholungsprinzip arbeitenden Karten und schnellen Quiz — alles offline als installierte PWA nutzbar.'],
  ['about.progress', 'Dein Fortschritt'], ['about.progressNote', 'Lokal auf diesem Gerät gespeichert — nirgendwo gesendet.'],
  ['privacy.title', 'Datenschutz'], ['privacy.body', 'Sawasdee Companion ist eine statische, offline-fähige PWA. Wir betreiben kein Backend, das personenbezogene Daten speichert.'],
  ['lessons.title', 'Alle Lektionen'], ['lessons.open', 'Lektion öffnen'], ['lessons.objectives', 'Was du lernen wirst'],
  ['flashcards.title', 'Karten-Stapel'], ['flashcards.subtitle', 'Tippe auf einen Stapel zum Üben. Karten folgen deinem SRS-Plan.'], ['flashcards.practice', 'Üben'],
  ['flashcards.pageTitle', 'Karten'], ['flashcards.help', 'Klicke eine Karte zum Umdrehen. Bewerte danach deine Erinnerung. Tasten 1–4 für again, hard, good, easy.'],
  ['flashcards.reveal', 'Antwort zeigen'], ['flashcards.again', 'nochmal'], ['flashcards.hard', 'schwer'], ['flashcards.good', 'gut'], ['flashcards.easy', 'leicht'],
  ['flashcards.pronounce', 'Karte aussprechen'], ['flashcards.cardOf', 'Karte {current} von {total}'],
  ['flashcards.reviewed', 'gesehen {n}'], ['flashcards.noCards', 'Keine Karten in diesem Stapel.'],
  ['quizzes.title', 'Quiz'], ['quizzes.subtitle', '{n} Quiz verfügbar.'], ['quizzes.start', 'Quiz starten'],
  ['quizzes.cards', '{n} Karten'], ['quizzes.questions', '{n} Fragen'], ['quizzes.check', 'Antworten prüfen'], ['quizzes.score', 'Ergebnis: {correct} / {total}']
]);

// verify FR and DE have the same keys as EN
const enKeys = Object.keys(en).sort();
for (const [name, dict] of [['fr', fr], ['de', de]]) {
  const keys = Object.keys(dict).sort();
  const missing = enKeys.filter((k) => !keys.includes(k));
  const extra = keys.filter((k) => !enKeys.includes(k));
  if (missing.length || extra.length) {
    console.error(`Locale ${name} mismatch. missing: ${missing.join(',')}; extra: ${extra.join(',')}`);
    process.exit(1);
  }
}
W('src/i18n/en.json', JSON.stringify(en, null, 2) + '\n');
W('src/i18n/fr.json', JSON.stringify(fr, null, 2) + '\n');
W('src/i18n/de.json', JSON.stringify(de, null, 2) + '\n');

// ---------- src/i18n/ui.ts ----------
W('src/i18n/ui.ts', `import en from './en.json';
import fr from './fr.json';
import de from './de.json';

export const locales = ['en', 'fr', 'de'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';
export const LOCALE_COOKIE = 'sawatdi:lang';

const dictionaries: Record<Locale, Record<string, string>> = {
  en: en as Record<string, string>,
  fr: fr as Record<string, string>,
  de: de as Record<string, string>
};

export function isLocale(x: string | undefined): x is Locale {
  return !!x && (locales as readonly string[]).includes(x);
}

export function normalizeLocale(x: string | undefined): Locale {
  return isLocale(x) ? x : defaultLocale;
}

/** Resolve a locale from cookie, then Accept-Language header, else default. */
export function negotiateLocale(opts: {
  cookie?: string | null;
  acceptLanguage?: string | null;
}): Locale {
  const raw = opts.cookie ?? '';
  const cookiePair = raw.split(';').map((s) => s.trim()).find((s) => s.startsWith(LOCALE_COOKIE + '='));
  const cookieVal = cookiePair?.split('=').slice(1).join('=');
  if (cookieVal && isLocale(cookieVal)) return cookieVal;
  const al = opts.acceptLanguage ?? '';
  for (const part of al.split(',')) {
    const tag = part.split(';')[0]?.trim().toLowerCase().split('-')[0];
    if (tag && isLocale(tag)) return tag;
  }
  return defaultLocale;
}

export type Translator = (key: string, vars?: Record<string, string | number>) => string;

export function useTranslations(locale: Locale): Translator {
  const dict = dictionaries[locale] ?? dictionaries[defaultLocale];
  return (key, vars) => {
    let str = dict[key] ?? dictionaries[defaultLocale][key] ?? key;
    if (vars) {
      for (const [k, v] of Object.entries(vars)) {
        str = str.replace(\`{\${k}}\`, String(v));
      }
    }
    return str;
  };
}

/** Build a locale-prefixed path, e.g. localePath('en','/situations') -> '/en/situations'. */
export function localePath(locale: Locale, path = '/'): string {
  const p = path.startsWith('/') ? path : '/' + path;
  return \`/\${locale}\${p === '/' ? '' : p}\` || \`/\${locale}\`;
}

/** Strip a leading /<locale> segment from a pathname. */
export function stripLocale(pathname: string): { locale: Locale; rest: string } {
  const m = pathname.match(/\\/(en|fr|de)(\\/|\$)/);
  if (!m) return { locale: defaultLocale, rest: pathname };
  const locale = normalizeLocale(m[0].split('/')[1]);
  const rest = pathname.replace(/^\\/(en|fr|de)/, '') || '/';
  return { locale, rest };
}
`);

console.log('i18n scaffolding written');
