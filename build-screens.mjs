// Generate AppShell, ThemeToggle, and the 5 screens matching the owner's index.html UX.
import { writeFileSync } from 'node:fs';

const root = 'c:/Users/user/Downloads/Sawatdi';
const W = (rel, c) => writeFileSync(`${root}/${rel}`, c, 'utf8');

// Delete the old header/footer/sectionheading/button/statcard that we don't need
// (we keep them but they aren't used by the new shell).

// ---------- src/components/AppShell.astro ----------
W('src/components/AppShell.astro', `---
import ThemeToggleReact from './ThemeToggleReact.tsx';

interface Props {
  activeTab?: 'home' | 'situations' | 'practice' | 'ocr' | 'profile';
}
const { activeTab = 'home' } = Astro.props;

const navItems = [
  { id: 'home', label: 'Home', icon: 'home', path: '/' },
  { id: 'situations', label: 'Situations', icon: 'explore', path: '/situations' },
  { id: 'practice', label: 'Practice', icon: 'calendar_today', path: '/practice' },
  { id: 'ocr', label: 'OCR', icon: 'camera_enhance', path: '/ocr' },
  { id: 'profile', label: 'Profile', icon: 'person', path: '/profile' }
];
---
<div class="min-h-screen pb-24">
  <header class="bg-surface/80 backdrop-blur-md sticky top-0 z-50 shadow-sm flex justify-between items-center px-container-margin w-full h-14">
    <div class="flex items-center gap-3">
      <button aria-label="Menu" class="transition-all duration-300 ease-in-out active:scale-95 text-primary">
        <span class="material-symbols-outlined">menu</span>
      </button>
      <h1 class="font-headline-md text-headline-md font-bold text-primary">Sawasdee Companion</h1>
    </div>
    <div class="flex items-center gap-2">
      <ThemeToggleReact client:idle />
      <a href="/profile" aria-label="Profile" class="w-9 h-9 rounded-full overflow-hidden border-2 border-primary-fixed transition-all duration-300 ease-in-out active:scale-95 cursor-pointer inline-flex items-center justify-center bg-surface-container text-primary">
        <span class="material-symbols-outlined">person</span>
      </a>
    </div>
  </header>

  <slot />

  <nav aria-label="Primary" class="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-4 pt-2 bg-surface/80 backdrop-blur-md rounded-t-xl shadow-[0_-4px_20px_0_rgba(11,108,75,0.04)]">
    {navItems.map((item) => {
      const isActive = activeTab === item.id;
      return (
        <a
          href={item.path}
          aria-current={isActive ? 'page' : undefined}
          class:list={[
            'transition-transform duration-200 active:scale-90 flex flex-col items-center justify-center',
            isActive ? 'bg-primary-container text-on-primary-container rounded-full px-4 py-1' : 'text-on-surface-variant hover:text-primary'
          ]}
        >
          <span class="material-symbols-outlined" style={isActive ? "font-variation-settings: 'FILL' 1" : "font-variation-settings: 'FILL' 0"}>{item.icon}</span>
          <span class="font-label-sm text-label-sm">{item.label}</span>
        </a>
      );
    })}
  </nav>
</div>
`);

// ---------- src/components/ThemeToggleReact.tsx ----------
W('src/components/ThemeToggleReact.tsx', `import { useEffect, useState } from 'react';

type Theme = 'light' | 'dark' | 'system';

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>('system');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored = (localStorage.getItem('sawatdi:theme') as Theme) || 'system';
    setTheme(stored);
  }, []);

  function toggle() {
    const next: Theme = theme === 'light' ? 'dark' : theme === 'dark' ? 'system' : 'light';
    setTheme(next);
    localStorage.setItem('sawatdi:theme', next);
    const isDark = next === 'dark' || (next === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.classList.toggle('dark', isDark);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={\`Theme: \${theme}. Click to switch.\`}
      className="w-9 h-9 rounded-full inline-flex items-center justify-center text-primary hover:bg-primary/10 transition-colors"
      title={theme}
    >
      {mounted ? (theme === 'dark' ? '🌙' : theme === 'light' ? '☀️' : '🖥️') : '🖥️'}
    </button>
  );
}
`);

// ---------- Dashboard (home) ----------
W('src/pages/index.astro', `---
import BaseLayout from '../layouts/BaseLayout.astro';
---
<BaseLayout title="Sawasdee Companion" activeTab="home">
  <main class="px-container-margin mt-6 space-y-8 max-w-lg mx-auto">
    <div class="relative group">
      <div class="absolute inset-y-0 left-4 flex items-center pointer-events-none text-outline">
        <span class="material-symbols-outlined">search</span>
      </div>
      <input
        class="w-full h-12 pl-12 pr-4 bg-surface-container rounded-full border-none focus:ring-2 focus:ring-primary transition-all duration-300 font-body-md text-body-md placeholder:text-on-surface-variant"
        placeholder="Search phrases, lessons..."
        type="search"
        name="q"
        aria-label="Search phrases and lessons"
      />
    </div>

    <section>
      <a href="/situations" class="block relative overflow-hidden rounded-[24px] bg-primary text-on-primary p-6 shadow-xl transition-all duration-300 active:scale-[0.98] cursor-pointer group">
        <div class="absolute -right-10 -top-10 w-40 h-40 bg-primary-fixed opacity-10 rounded-full group-hover:scale-110 transition-transform duration-500"></div>
        <div class="relative z-10 flex flex-col h-full">
          <span class="font-label-sm text-label-sm uppercase tracking-widest opacity-80 mb-2">Next Lesson</span>
          <h2 class="font-headline-lg-mobile text-headline-lg-mobile font-bold mb-4">Ordering Street Food</h2>
          <div class="flex items-center gap-4 mb-6">
            <div class="flex-1 h-2 bg-white/20 rounded-full overflow-hidden">
              <div class="h-full bg-secondary-container w-[65%] rounded-full"></div>
            </div>
            <span class="font-label-sm text-label-sm">65% Complete</span>
          </div>
          <div class="flex justify-between items-center mt-auto">
            <span class="bg-on-primary text-primary px-6 py-2 rounded-full font-label-sm text-label-sm font-bold shadow-lg transition-transform active:scale-95">Continue</span>
            <div class="flex -space-x-2">
              <div class="w-8 h-8 rounded-full border-2 border-primary bg-primary-container flex items-center justify-center">
                <span class="material-symbols-outlined text-[16px]">local_fire_department</span>
              </div>
              <div class="w-8 h-8 rounded-full border-2 border-primary bg-secondary flex items-center justify-center">
                <span class="material-symbols-outlined text-[16px]">emoji_events</span>
              </div>
            </div>
          </div>
        </div>
      </a>
    </section>

    <section>
      <div class="grid grid-cols-4 gap-4">
        {[
          { icon: 'restaurant', label: 'Food', href: '/situations' },
          { icon: 'flight', label: 'Travel', href: '/situations' },
          { icon: 'ecg_heart', label: 'Essentials', href: '/lessons' },
          { icon: 'groups', label: 'Social', href: '/situations' }
        ].map((c) => (
          <a href={c.href} class="flex flex-col items-center gap-2 group">
            <div class="w-14 h-14 rounded-2xl bg-surface-container-high flex items-center justify-center transition-all duration-300 group-hover:bg-primary-container group-hover:text-on-primary-container text-primary">
              <span class="material-symbols-outlined">{c.icon}</span>
            </div>
            <span class="font-label-sm text-label-sm text-on-surface-variant group-hover:text-primary transition-colors">{c.label}</span>
          </a>
        ))}
      </div>
    </section>

    <section>
      <div class="bg-surface-container-lowest rounded-[24px] p-6 border border-outline-variant/30 shadow-sm relative overflow-hidden group">
        <div class="absolute top-0 right-0 p-4"><span class="material-symbols-outlined text-secondary opacity-20 text-4xl transform -rotate-12 group-hover:rotate-0 transition-transform">format_quote</span></div>
        <h3 class="font-label-sm text-label-sm text-primary mb-4 flex items-center gap-2">
          <span class="w-2 h-2 rounded-full bg-primary animate-pulse"></span>Today's Expression
        </h3>
        <div class="space-y-1 mb-6">
          <h4 class="font-headline-md text-headline-md font-bold text-on-surface">Khor thod khrap</h4>
          <p class="font-body-md text-body-md text-on-surface-variant italic">"Excuse me / I'm sorry"</p>
        </div>
        <div class="flex items-center justify-between">
          <div class="flex gap-2">
            <button type="button" class="w-10 h-10 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center transition-transform active:scale-90" aria-label="Play audio"><span class="material-symbols-outlined">volume_up</span></button>
            <button type="button" class="w-10 h-10 rounded-full bg-surface-container text-primary flex items-center justify-center transition-transform active:scale-90" aria-label="Favourite"><span class="material-symbols-outlined">favorite</span></button>
          </div>
          <a href="/lessons" class="text-primary font-label-sm text-label-sm font-bold px-4 py-2 hover:bg-primary-container/20 rounded-full transition-colors">Learn More</a>
        </div>
      </div>
    </section>

    <section>
      <div class="flex justify-between items-center mb-4">
        <h3 class="font-headline-md text-headline-md font-bold text-on-surface">Favorite Phrases</h3>
        <a href="/situations" class="text-primary font-label-sm text-label-sm font-bold">See all</a>
      </div>
      <div class="flex overflow-x-auto gap-4 hide-scrollbar pb-2 -mx-6 px-6">
        {[
          { bg: 'bg-secondary-fixed', title: 'Aroi mak', sub: 'Very delicious', color: 'text-secondary' },
          { bg: 'bg-primary-fixed', title: 'Tao rai?', sub: 'How much?', color: 'text-primary' },
          { bg: 'bg-tertiary-fixed', title: 'Sawasdee', sub: 'Hello / Goodbye', color: 'text-tertiary' }
        ].map((fav) => (
          <div class:list={[\`min-w-[160px] p-4 \${fav.bg} rounded-2xl shadow-sm transition-all duration-300 active:scale-95\`]}>
            <span class:list={[\`material-symbols-outlined \${fav.color} mb-3\`]}>star</span>
            <p class="font-label-sm text-label-sm font-bold text-on-secondary-fixed mb-1">{fav.title}</p>
            <p class="text-[11px] opacity-80">{fav.sub}</p>
          </div>
        ))}
      </div>
    </section>
  </main>
</BaseLayout>
`);

// ---------- Situations Hub ----------
W('src/pages/situations.astro', `---
import BaseLayout from '../layouts/BaseLayout.astro';

const situations = [
  { icon: 'soup_kitchen', name: 'Restaurant', modules: 4 },
  { icon: 'medical_services', name: 'Hospital', modules: 2 },
  { icon: 'bed', name: 'Hotel', modules: 3 },
  { icon: 'directions_car', name: 'Taxi', modules: 5 },
  { icon: 'shopping_bag', name: 'Shopping', modules: 6 },
  { icon: 'favorite', name: 'Dating', modules: 3 },
  { icon: 'vpn_key', name: 'Renting', modules: 4 },
  { icon: 'account_balance', name: 'Bank', modules: 2 },
  { icon: 'groups', name: 'Family', modules: 5 },
  { icon: 'flight', name: 'Airport', modules: 3 },
  { icon: 'bolt', name: 'Utilities', modules: 2 },
  { icon: 'package_2', name: 'Delivery', modules: 4 }
];
---
<BaseLayout title="Situations Hub" activeTab="situations">
  <main class="max-w-[1200px] mx-auto px-container-margin pt-8">
    <div class="mb-10 text-center md:text-left">
      <h2 class="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-2">Situations Hub</h2>
      <p class="font-body-md text-body-md text-on-surface-variant max-w-xl">Master real-world Thai conversations with contextual practice scenarios designed for life in the Kingdom.</p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-gutter mb-12">
      <div class="md:col-span-2 relative h-64 rounded-3xl overflow-hidden premium-shadow group cursor-pointer transition-transform duration-500 hover:scale-[1.01]">
        <div class="absolute inset-0 z-10 bg-gradient-to-t from-primary/90 to-transparent"></div>
        <div class="absolute inset-0 z-0 bg-surface-container-high"></div>
        <div class="absolute bottom-0 left-0 z-20 p-8">
          <span class="inline-block px-3 py-1 bg-secondary-container text-on-secondary-container rounded-full font-label-sm text-label-sm mb-3">Weekly Challenge</span>
          <h3 class="font-headline-md text-headline-md text-white mb-2">Ordering Street Food Like a Local</h3>
          <p class="text-white/80 font-body-md text-body-md">Practice asking for 'not spicy' and customizing your order.</p>
        </div>
      </div>
      <div class="bg-primary-container text-on-primary-container rounded-3xl p-8 premium-shadow flex flex-col justify-between">
        <div>
          <h4 class="font-headline-md text-headline-md mb-2">Daily Streak</h4>
          <p class="opacity-90 font-body-md text-body-md">You're on a 5-day streak! Keep it alive.</p>
        </div>
        <div class="flex items-end justify-between">
          <span class="text-5xl font-bold">5</span>
          <div class="w-12 h-12 bg-secondary-container rounded-full flex items-center justify-center">
            <span class="material-symbols-outlined text-on-secondary-container">bolt</span>
          </div>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-2 md:grid-cols-4 gap-gutter pb-4">
      {situations.map((item) => (
        <button type="button" class="group bg-surface-container-lowest rounded-[24px] p-6 premium-shadow border border-outline-variant/30 transition-all duration-300 hover:-translate-y-1 cursor-pointer flex flex-col items-center text-center w-full">
          <div class="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-4 transition-colors group-hover:bg-primary group-hover:text-white">
            <span class="material-symbols-outlined text-3xl">{item.icon}</span>
          </div>
          <h3 class="font-headline-md text-[18px] text-on-surface mb-1">{item.name}</h3>
          <p class="font-label-sm text-label-sm text-on-surface-variant">{item.modules} Modules</p>
        </button>
      ))}
    </div>
  </main>
</BaseLayout>
`);

// ---------- Practice ----------
W('src/pages/practice.astro', `---
import BaseLayout from '../layouts/BaseLayout.astro';
import ProgressReact from '../components/ProgressReact.tsx';
---
<BaseLayout title="Practice" activeTab="practice">
  <main class="max-w-[1200px] mx-auto px-container-margin pt-8">
    <section class="mb-10">
      <div class="glass-card rounded-[24px] p-6 flex flex-col md:flex-row justify-between items-center gap-6 shadow-sm border border-white/40">
        <div class="flex-1">
          <h2 class="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface mb-2">Welcome back, Traveler</h2>
          <p class="font-body-md text-body-md text-on-surface-variant">Your Thai journey is gaining momentum. Ready for today's goals?</p>
        </div>
        <div class="bg-secondary-container text-on-secondary-container px-6 py-4 rounded-[20px] flex items-center gap-4 shadow-sm transition-transform hover:scale-[1.02]">
          <div class="relative">
            <span class="material-symbols-outlined text-[40px] text-secondary" style="font-variation-settings: 'FILL' 1">local_fire_department</span>
            <div class="absolute -top-1 -right-1 w-3 h-3 bg-error rounded-full animate-pulse"></div>
          </div>
          <div>
            <div class="font-headline-md text-headline-md font-bold leading-none">12 Days</div>
            <div class="font-label-sm text-label-sm uppercase tracking-wider opacity-80">Current Streak</div>
          </div>
        </div>
      </div>
    </section>

    <section class="mb-10" aria-label="Your statistics">
      <ProgressReact client:visible />
    </section>

    <section class="grid grid-cols-1 md:grid-cols-12 gap-6 pb-4">
      <div class="md:col-span-8 group relative overflow-hidden bg-primary-container rounded-[24px] p-8 text-white shadow-lg transition-all duration-300 hover:-translate-y-1">
        <div class="absolute top-0 right-0 p-8 opacity-20 pointer-events-none">
          <span class="material-symbols-outlined text-[120px]">emoji_events</span>
        </div>
        <div class="relative z-10">
          <span class="inline-block bg-primary/20 backdrop-blur-md px-3 py-1 rounded-full font-label-sm text-label-sm mb-4">DAILY GOAL</span>
          <h3 class="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg font-bold mb-2">Master 5 Common Phrases</h3>
          <p class="font-body-md text-body-md text-white/90 mb-8 max-w-md">Learn essential social interactions for your next trip to Chiang Mai.</p>
          <div class="flex flex-col gap-4">
            <div class="flex justify-between items-end font-label-sm text-label-sm">
              <span>Current Progress</span><span class="font-bold">3/5 Completed</span>
            </div>
            <div class="h-3 w-full bg-primary/20 rounded-full overflow-hidden">
              <div class="h-full bg-white rounded-full transition-all duration-1000 w-[60%] shadow-[0_0_15px_rgba(255,255,255,0.4)]"></div>
            </div>
            <a href="/flashcards" class="mt-4 bg-white text-primary font-bold px-8 py-4 rounded-full w-fit flex items-center gap-2 transition-all active:scale-95 shadow-md">
              Continue Challenge <span class="material-symbols-outlined">arrow_forward</span>
            </a>
          </div>
        </div>
      </div>

      <div class="md:col-span-4 bg-tertiary-container rounded-[24px] p-6 text-white shadow-sm flex flex-col transition-all duration-300 hover:-translate-y-1">
        <div class="mb-auto">
          <div class="w-12 h-12 bg-tertiary rounded-xl flex items-center justify-center mb-4">
            <span class="material-symbols-outlined text-white" style="font-variation-settings: 'FILL' 1">history</span>
          </div>
          <h3 class="font-headline-md text-headline-md font-bold mb-1">Weekly Review</h3>
          <p class="font-body-md text-body-md opacity-80 mb-6">Master 14 phrases you struggled with this week.</p>
        </div>
        <a href="/quizzes" class="w-full bg-white/20 hover:bg-white/30 backdrop-blur-sm border border-white/20 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-95">Start Review</a>
      </div>

      <a href="/flashcards" class="md:col-span-4 glass-card border border-white rounded-[24px] p-6 shadow-sm flex flex-col gap-4 transition-all duration-300 hover:shadow-md hover:bg-white">
        <div class="flex items-center gap-4">
          <div class="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center"><span class="material-symbols-outlined text-primary">style</span></div>
          <h4 class="font-headline-md text-headline-md font-semibold">Flash Cards</h4>
        </div>
        <p class="font-body-md text-body-md text-on-surface-variant">Build your core vocabulary with 250+ essential Thai nouns.</p>
      </a>

      <a href="/quizzes" class="md:col-span-4 glass-card border border-white rounded-[24px] p-6 shadow-sm flex flex-col gap-4 transition-all duration-300 hover:shadow-md hover:bg-white">
        <div class="flex items-center gap-4">
          <div class="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center"><span class="material-symbols-outlined text-secondary">headset</span></div>
          <h4 class="font-headline-md text-headline-md font-semibold">Quizzes</h4>
        </div>
        <p class="font-body-md text-body-md text-on-surface-variant">Train your ear for the unique tones and rhythm of Thai.</p>
      </a>

      <a href="/about" class="md:col-span-4 glass-card border border-white rounded-[24px] p-6 shadow-sm flex flex-col gap-4 transition-all duration-300 hover:shadow-md hover:bg-white">
        <div class="flex items-center gap-4">
          <div class="w-10 h-10 bg-error/10 rounded-lg flex items-center justify-center"><span class="material-symbols-outlined text-error">mic</span></div>
          <h4 class="font-headline-md text-headline-md font-semibold">Speaking</h4>
        </div>
        <p class="font-body-md text-body-md text-on-surface-variant">Real-time pronunciation check powered by synthesis.</p>
      </a>
    </section>
  </main>
</BaseLayout>
`);

// ---------- OCR ----------
W('src/pages/ocr.astro', `---
import BaseLayout from '../layouts/BaseLayout.astro';
---
<BaseLayout title="OCR" activeTab="ocr">
  <main class="max-w-[1200px] mx-auto px-container-margin pt-6">
    <section class="relative aspect-[3/4] md:aspect-video w-full rounded-3xl overflow-hidden shadow-2xl bg-black border-4 border-surface-container-highest group">
      <div class="absolute inset-0 z-0 bg-gradient-to-br from-primary-container/30 to-black opacity-80"></div>
      <div class="absolute inset-x-0 top-0 h-1 bg-primary-fixed-dim/50 scanner-line z-10 shadow-[0_0_15px_rgba(132,215,175,0.8)]"></div>
      <div class="absolute top-8 left-8 w-12 h-12 border-t-4 border-l-4 border-primary rounded-tl-xl z-20"></div>
      <div class="absolute top-8 right-8 w-12 h-12 border-t-4 border-r-4 border-primary rounded-tr-xl z-20"></div>
      <div class="absolute bottom-8 left-8 w-12 h-12 border-b-4 border-l-4 border-primary rounded-bl-xl z-20"></div>
      <div class="absolute bottom-8 right-8 w-12 h-12 border-b-4 border-r-4 border-primary rounded-br-xl z-20"></div>

      <div class="absolute bottom-8 left-0 right-0 flex justify-center items-center gap-8 z-30 px-8">
        <button type="button" class="w-12 h-12 rounded-full glass-card flex items-center justify-center text-on-surface-variant hover:text-primary transition-all active:scale-90" aria-label="Photo library">
          <span class="material-symbols-outlined">photo_library</span>
        </button>
        <button type="button" class="group relative flex items-center justify-center" aria-label="Capture">
          <div class="absolute inset-0 bg-primary/20 rounded-full scale-125 animate-ping"></div>
          <div class="w-20 h-20 bg-primary text-on-primary rounded-full flex items-center justify-center shadow-lg hover:bg-primary-container transition-all active:scale-95 border-4 border-on-primary/30">
            <span class="material-symbols-outlined !text-4xl">camera_enhance</span>
          </div>
        </button>
        <button type="button" class="w-12 h-12 rounded-full glass-card flex items-center justify-center text-on-surface-variant hover:text-primary transition-all active:scale-90" aria-label="Flash">
          <span class="material-symbols-outlined">flash_on</span>
        </button>
      </div>
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
        <div class="bg-primary/20 border border-primary/50 text-black font-bold py-1 px-4 rounded-lg backdrop-blur-sm animate-pulse font-thai">ยินดีต้อนรับ</div>
      </div>
    </section>

    <section class="mt-8 mb-12 transition-all duration-500">
      <div class="bg-surface-container-lowest rounded-[24px] p-6 shadow-sm border border-outline-variant/30">
        <div class="flex justify-between items-start mb-6">
          <div class="space-y-1">
            <div class="flex items-center gap-2 text-primary">
              <span class="material-symbols-outlined">translate</span>
              <span class="font-label-sm text-label-sm uppercase tracking-wider">Analysis Complete</span>
            </div>
            <h2 class="font-headline-md text-headline-md text-on-surface">Detected Result</h2>
          </div>
          <div class="flex gap-2">
            <button type="button" class="w-11 h-11 flex items-center justify-center rounded-full bg-surface-container hover:bg-surface-container-high transition-colors" aria-label="Read aloud"><span class="material-symbols-outlined text-primary">volume_up</span></button>
            <button type="button" class="w-11 h-11 flex items-center justify-center rounded-full bg-surface-container hover:bg-surface-container-high transition-colors" aria-label="Star"><span class="material-symbols-outlined text-secondary" style="font-variation-settings: 'FILL' 1">star</span></button>
          </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div class="space-y-4">
            <div class="p-5 bg-surface-container-low rounded-2xl border border-outline-variant/20">
              <p class="text-3xl font-bold text-primary mb-2 tracking-wide leading-relaxed font-thai">ยินดีต้อนรับสู่ประเทศไทย</p>
              <p class="text-on-surface-variant italic font-body-md text-body-md">Yin-dee dton-rub soo pra-tet Thai</p>
            </div>
            <div class="p-5 bg-primary-container rounded-2xl">
              <p class="text-white font-headline-md text-headline-md font-semibold">Welcome to Thailand</p>
            </div>
          </div>
          <div class="space-y-4">
            <h3 class="font-label-sm text-label-sm text-on-surface-variant font-bold uppercase tracking-widest px-1">Word-by-word</h3>
            <div class="space-y-3">
              {[
                { thai: 'ยินดี', rt: 'yin-dee', en: 'Welcome' },
                { thai: 'ต้อนรับ', rt: 'dton-rub', en: 'To receive' },
                { thai: 'ประเทศไทย', rt: 'pra-tet Thai', en: 'Thailand' }
              ].map((w) => (
                <div class="flex items-center justify-between p-3 bg-surface hover:bg-surface-container transition-colors rounded-xl border border-outline-variant/10">
                  <div class="flex flex-col">
                    <span class="text-primary font-bold text-lg font-thai">{w.thai}</span>
                    <span class="text-xs text-on-surface-variant">{w.rt}</span>
                  </div>
                  <span class="text-on-surface font-medium">{w.en}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>
</BaseLayout>
`);

// ---------- Profile ----------
W('src/pages/profile.astro', `---
import BaseLayout from '../layouts/BaseLayout.astro';
---
<BaseLayout title="Profile" activeTab="profile">
  <main class="pt-8 px-container-margin max-w-[1200px] mx-auto">
    <section class="flex flex-col items-center mb-8">
      <div class="relative mb-4 group">
        <div class="w-24 h-24 rounded-full overflow-hidden shadow-xl ring-4 ring-primary-fixed ring-offset-2 transition-transform duration-500 group-hover:scale-105 bg-primary-container flex items-center justify-center">
          <span class="material-symbols-outlined text-white text-5xl" style="font-variation-settings: 'FILL' 1">person</span>
        </div>
        <div class="absolute -bottom-1 -right-1 premium-shimmer px-3 py-1 rounded-full shadow-lg flex items-center gap-1">
          <span class="material-symbols-outlined text-[14px] font-bold text-black" style="font-variation-settings: 'FILL' 1">workspace_premium</span>
          <span class="font-label-sm text-[10px] font-bold tracking-wider uppercase text-black">Premium</span>
        </div>
      </div>
      <h2 class="font-headline-lg-mobile text-headline-lg-mobile text-on-surface font-bold">Somchai Ratanapakdee</h2>
      <p class="font-body-md text-on-surface-variant mb-4">Level 12 Intermediate Scholar</p>
      <div class="w-full max-w-md bg-primary-container/10 p-4 rounded-xl flex items-center justify-between">
        <div class="flex flex-col"><span class="font-label-sm text-on-surface-variant">Daily Streak</span><span class="font-headline-md text-primary font-bold">14 Days</span></div>
        <div class="h-12 w-px bg-outline-variant"></div>
        <div class="flex flex-col"><span class="font-label-sm text-on-surface-variant">Next Milestone</span><span class="font-headline-md text-secondary font-bold">500 XP</span></div>
      </div>
    </section>

    <section class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
      <div class="glass-card p-5 rounded-[24px] shadow-sm flex flex-col items-center text-center">
        <div class="w-12 h-12 rounded-full bg-primary-container text-white flex items-center justify-center mb-3"><span class="material-symbols-outlined">menu_book</span></div>
        <span class="font-headline-md text-headline-md font-bold text-on-surface">1,248</span><span class="font-label-sm text-on-surface-variant">Words Learned</span>
      </div>
      <div class="glass-card p-5 rounded-[24px] shadow-sm flex flex-col items-center text-center">
        <div class="w-12 h-12 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center mb-3"><span class="material-symbols-outlined">event_available</span></div>
        <span class="font-headline-md text-headline-md font-bold text-on-surface">42</span><span class="font-label-sm text-on-surface-variant">Days Active</span>
      </div>
      <div class="glass-card p-5 rounded-[24px] shadow-sm flex flex-col items-center text-center">
        <div class="w-12 h-12 rounded-full bg-tertiary-container/20 text-tertiary-container flex items-center justify-center mb-3"><span class="material-symbols-outlined">target</span></div>
        <span class="font-headline-md text-headline-md font-bold text-on-surface">94.2%</span><span class="font-label-sm text-on-surface-variant">Avg. Accuracy</span>
      </div>
    </section>

    <section class="space-y-3 mb-8">
      <h3 class="font-label-sm text-on-surface-variant px-2 uppercase tracking-widest">Library & Tools</h3>
      <div class="bg-surface-container-lowest rounded-3xl overflow-hidden shadow-sm border border-outline-variant/30">
        {[
          { icon: 'bookmark', label: 'Favorites', badge: '48 saved', filled: true, last: false },
          { icon: 'download_for_offline', label: 'Downloads', badge: '2.4 GB used', last: false },
          { icon: 'credit_card', label: 'Subscription details', badge: 'Premium Plus', last: false },
          { icon: 'settings', label: 'App Settings', last: true }
        ].map((item) => (
          <button type="button" class:list={['w-full flex items-center justify-between p-4 hover:bg-surface-container transition-colors', !item.last && 'border-b border-outline-variant/20']}>
            <div class="flex items-center gap-4">
              <div class="w-10 h-10 rounded-full bg-primary/5 text-primary flex items-center justify-center">
                <span class="material-symbols-outlined" style={item.filled ? "font-variation-settings: 'FILL' 1" : "font-variation-settings: 'FILL' 0"}>{item.icon}</span>
              </div>
              <span class="font-body-md font-medium text-on-surface">{item.label}</span>
            </div>
            <div class="flex items-center gap-2">
              {item.badge && <span class="font-label-sm bg-primary/10 text-primary px-2 py-0.5 rounded-full">{item.badge}</span>}
              <span class="material-symbols-outlined text-outline">chevron_right</span>
            </div>
          </button>
        ))}
      </div>
    </section>

    <button type="button" class="w-full h-14 bg-error-container text-on-error-container font-bold rounded-2xl flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition-all mb-12">
      <span class="material-symbols-outlined">logout</span>Sign Out
    </button>
  </main>
</BaseLayout>
`);

console.log('wrote AppShell + 5 screens');
