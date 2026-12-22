/**
 * SwitchCast Help Center — Navigation, Metadata & Static Search Index
 * Written for everyday Windows presenters (teachers, speakers, students, event hosts).
 * Verified against SwitchCast desktop application v1.6.0.
 */

export interface DocHeading {
  id: string;
  text: string;
  depth?: 2 | 3;
}

export interface DocEntry {
  slug: string;
  path: string;
  title: string;
  navLabel: string;
  seoTitle: string;
  description: string;
  category: string;
  keywords: string[];
  headings: DocHeading[];
  difficulty: 'Beginner' | 'Intermediate' | 'Reference';
  readTime: string;
  popular?: boolean;
}

export interface DocCategory {
  id: string;
  title: string;
  items: DocEntry[];
}

export const DOCS_CATEGORIES: DocCategory[] = [
  {
    id: 'start',
    title: 'Getting Started',
    items: [
      {
        slug: 'getting-started',
        path: '/docs/getting-started/',
        title: 'Install SwitchCast on Windows',
        navLabel: 'Install SwitchCast',
        seoTitle: 'Install SwitchCast on Windows | SwitchCast',
        description: 'Learn what SwitchCast does, pick between the Installer and Portable ZIP, install safely on Windows 10 or 11, and get your screen ready.',
        category: 'Getting Started',
        difficulty: 'Beginner',
        readTime: '4 min read',
        popular: true,
        keywords: [
          'install', 'download', 'setup', 'installer', 'portable', 'zip', 'exe',
          'windows 10', 'windows 11', 'offline', 'free', 'smartscreen', 'security',
          'checksum', 'sha256', 'requirements', 'uninstall', 'introduction', 'overview', 'beginner'
        ],
        headings: [
          { id: 'what-is-switchcast', text: 'What SwitchCast Does' },
          { id: 'one-output', text: 'How the Two Windows Work' },
          { id: 'system-requirements', text: 'What Your PC Needs' },
          { id: 'installer-vs-portable', text: 'Installer vs Portable ZIP' },
          { id: 'download-and-install', text: 'How to Install Step by Step' },
          { id: 'initial-interface', text: 'Quick Tour of the Main Window' },
          { id: 'display-preparation', text: 'Get Your Screen Ready' }
        ]
      },
      {
        slug: 'first-presentation',
        path: '/docs/first-presentation/',
        title: 'Your First Presentation',
        navLabel: 'Your First Presentation',
        seoTitle: 'Your First Presentation Guide | SwitchCast',
        description: 'Run your first SwitchCast presentation in 8 easy steps—from adding content to sharing cleanly in Zoom, Meet, Teams, or on a projector.',
        category: 'Getting Started',
        difficulty: 'Beginner',
        readTime: '5 min read',
        popular: true,
        keywords: [
          'first presentation', 'tutorial', 'beginner', 'quickstart', 'step by step',
          'classroom', 'teaching', 'teacher', 'student', 'online meeting', 'zoom',
          'google meet', 'teams', 'projector', 'start presenting', 'stop presenting', 'output window'
        ],
        headings: [
          { id: 'before-you-begin', text: 'Before You Begin' },
          { id: 'step-by-step', text: 'Run Your First Session in 8 Steps' },
          { id: 'real-world-examples', text: 'Everyday Examples' },
          { id: 'classroom-example', text: 'Teaching a Class', depth: 3 },
          { id: 'meeting-example', text: 'Online Meetings', depth: 3 },
          { id: 'projector-example', text: 'Events with a Projector', depth: 3 }
        ]
      }
    ]
  },
  {
    id: 'content',
    title: 'Showing Content',
    items: [
      {
        slug: 'sources-and-output',
        path: '/docs/sources-and-output/',
        title: 'Manage Sources, Projectors & Screen Sharing',
        navLabel: 'Sources & Output',
        seoTitle: 'Sources, Projectors & Screen Sharing | SwitchCast',
        description: 'Add apps, cameras, images, and videos to the Source Rack, connect SwitchCast to a projector, and share one clean window in Zoom, Meet, or Teams.',
        category: 'Showing Content',
        difficulty: 'Beginner',
        readTime: '6 min read',
        popular: true,
        keywords: [
          'sources', 'source rack', 'add source', 'application window', 'share window',
          'display', 'monitor', 'camera', 'webcam', 'video', 'image', 'photo', 'pptx',
          'queue', 'thumbnail', 'rename', 'remove', 'presentation output', 'fullscreen',
          'external display', 'projector', 'tv', 'zoom', 'google meet', 'microsoft teams', 'standby'
        ],
        headings: [
          { id: 'what-is-a-source', text: 'What a Source Is' },
          { id: 'source-rack', text: 'Using the Source Rack' },
          { id: 'adding-sources', text: 'Add Apps, Cameras, Images & Videos' },
          { id: 'managing-queue', text: 'Rename, Inspect & Remove Items' },
          { id: 'presentation-output', text: 'About Presentation Output' },
          { id: 'meeting-apps', text: 'Share in Zoom, Meet & Teams' },
          { id: 'external-displays', text: 'Connect to a Projector or TV' },
          { id: 'fullscreen', text: 'Fullscreen & Standby Screen' }
        ]
      },
      {
        slug: 'powerpoint',
        path: '/docs/powerpoint/',
        title: 'Show PowerPoint Slides',
        navLabel: 'Show PowerPoint Slides',
        seoTitle: 'How to Present PowerPoint Slides | SwitchCast',
        description: 'Learn how to add PowerPoint decks in SwitchCast, preview upcoming slides privately, and send them live on cue with Take Slide.',
        category: 'Showing Content',
        difficulty: 'Beginner',
        readTime: '4 min read',
        popular: true,
        keywords: [
          'powerpoint', 'pptx', 'slides', 'show powerpoint', 'slide control', 'filmstrip',
          'thumbnail', 'preview', 'live', 'take slide', 'next slide', 'previous slide',
          'animations', 'static deck', 'multiple decks', 'presentation'
        ],
        headings: [
          { id: 'requirements', text: 'What You Need' },
          { id: 'importing-decks', text: 'Add a PowerPoint Presentation' },
          { id: 'slide-control-workspace', text: 'How Slide Control Works' },
          { id: 'preview-vs-live', text: 'Preview Slides Privately' },
          { id: 'taking-and-advancing', text: 'Send & Advance Slides' },
          { id: 'multiple-decks', text: 'Use More Than One Deck' }
        ]
      },
      {
        slug: 'switching-modes',
        path: '/docs/switching-modes/',
        title: 'Choose How Sources Switch',
        navLabel: 'Switching Modes',
        seoTitle: 'How Switching Modes Work | SwitchCast',
        description: 'Understand Live Only (L), Active + Live (A+L), and Active Only (A) so you can control when windows jump to the front or update your audience screen.',
        category: 'Showing Content',
        difficulty: 'Intermediate',
        readTime: '4 min read',
        keywords: [
          'switching mode', 'switch mode', 'live only', 'active + live', 'active only',
          'a+l', 'focus', 'bring to front', 'backstage', 'prepare privately'
        ],
        headings: [
          { id: 'mode-overview', text: 'The Three Switching Modes' },
          { id: 'live-only', text: 'Live Only (L)' },
          { id: 'active-and-live', text: 'Active + Live (A+L)' },
          { id: 'active-only', text: 'Active Only (A)' },
          { id: 'behavior-by-source', text: 'What Happens for Each Source Type' },
          { id: 'where-to-change', text: 'How to Change the Mode' }
        ]
      }
    ]
  },
  {
    id: 'controls',
    title: 'Presentation Controls',
    items: [
      {
        slug: 'presenter-controls',
        path: '/docs/presenter-controls/',
        title: 'Use SwitchDeck Controls (Pause & Blackout)',
        navLabel: 'SwitchDeck Controls',
        seoTitle: 'SwitchDeck Controls Guide | SwitchCast',
        description: 'Use the floating SwitchDeck bar to switch sources, pause or blackout your presentation, hide controls out of the way, and end safely.',
        category: 'Presentation Controls',
        difficulty: 'Beginner',
        readTime: '5 min read',
        popular: true,
        keywords: [
          'switchdeck', 'presenter dock', 'dock', 'floating bar', 'pause', 'freeze',
          'blackout', 'black screen', 'break', 'privacy', 'cursor', 'fullscreen',
          'auto hide', 'hide bar', 'stop presentation', 'controls'
        ],
        headings: [
          { id: 'opening-switchdeck', text: 'Open the Floating Control Bar' },
          { id: 'control-reference', text: 'What Every Button Does' },
          { id: 'freeze-vs-blackout', text: 'Pause/Freeze vs Blackout' },
          { id: 'contextual-controls', text: 'Extra PowerPoint & Video Buttons' },
          { id: 'auto-hide', text: 'Hide SwitchDeck During Your Talk' },
          { id: 'closing-safely', text: 'Stop & Close Safely' }
        ]
      },
      {
        slug: 'annotations',
        path: '/docs/annotations/',
        title: 'Draw on Your Presentation',
        navLabel: 'Draw on Screen',
        seoTitle: 'Draw on Your Presentation | SwitchCast',
        description: 'Circle, underline, and highlight live on your screen with Pencil, Ballpen, Highlighter, and Eraser tools without changing your original files.',
        category: 'Presentation Controls',
        difficulty: 'Intermediate',
        readTime: '4 min read',
        keywords: [
          'draw', 'drawing', 'annotation', 'annotations', 'pencil', 'ballpen', 'highlighter',
          'eraser', 'pointer mode', 'colors', 'thickness', 'undo', 'redo', 'clear all',
          'esc', 'ctrl+shift+a', 'highlight', 'circle', 'markup'
        ],
        headings: [
          { id: 'opening-drawing-tools', text: 'Open Drawing Tools' },
          { id: 'tools-and-styles', text: 'Drawing Tools & Colors' },
          { id: 'drawing-workflow', text: 'How to Draw & Return to Clicking' },
          { id: 'undo-clear-persistence', text: 'Undo, Clear & Closing' },
          { id: 'source-zoom-behavior', text: 'Drawings Across Sources & Zoom' },
          { id: 'capture-visibility', text: 'Important Screen-Sharing Note' }
        ]
      },
      {
        slug: 'region-zoom',
        path: '/docs/region-zoom/',
        title: 'Zoom In on a Screen Area',
        navLabel: 'Region Zoom',
        seoTitle: 'Zoom In on a Screen Area | SwitchCast',
        description: 'Use Region Zoom to magnify a small area of a spreadsheet, app, or document so your audience can read every detail clearly.',
        category: 'Presentation Controls',
        difficulty: 'Intermediate',
        readTime: '4 min read',
        keywords: [
          'region zoom', 'zoom', 'magnify', 'enlarge', 'small text', 'select region',
          'edit region', 'lock', 'unlock', 'apply zoom', 'reset zoom', 'demo', 'enter', 'esc'
        ],
        headings: [
          { id: 'what-is-region-zoom', text: 'What Region Zoom Does' },
          { id: 'toolbar-reference', text: 'Toolbar Controls' },
          { id: 'how-to-zoom', text: 'How to Zoom In Step by Step' },
          { id: 'passive-tracking', text: 'Keep Working While Zoomed' },
          { id: 'zoom-with-annotations', text: 'Zooming with Drawings' },
          { id: 'fallback-selector', text: 'Zooming Slides, Cameras & Videos' }
        ]
      }
    ]
  },
  {
    id: 'audio',
    title: 'Audio & Media',
    items: [
      {
        slug: 'media-and-audio',
        path: '/docs/media-and-audio/',
        title: 'Play Background Music & Videos',
        navLabel: 'Music & Videos',
        seoTitle: 'Background Music & Video Playback | SwitchCast',
        description: 'Create background music playlists, use the compact Music Player, control video playback, and share sound in Zoom, Google Meet, or Microsoft Teams.',
        category: 'Audio & Media',
        difficulty: 'Beginner',
        readTime: '4 min read',
        keywords: [
          'music', 'audio', 'sound', 'playlists', 'walk-in music', 'mp3', 'wav', 'flac',
          'ogg', 'm4a', 'aac', 'wma', 'music player', 'volume', 'mute', 'shuffle',
          'repeat', 'video playback', 'loop', 'share sound', 'no sound'
        ],
        headings: [
          { id: 'supported-formats', text: 'Supported Audio & Video Files' },
          { id: 'managing-playlists', text: 'Create & Manage Music Playlists' },
          { id: 'floating-music-player', text: 'Use the Floating Music Player' },
          { id: 'video-playback', text: 'Control Presentation Videos' },
          { id: 'music-vs-video-audio', text: 'Background Music vs Video Sound' },
          { id: 'audio-routing-limits', text: 'Share Sound in Online Meetings' }
        ]
      }
    ]
  },
  {
    id: 'troubleshooting',
    title: 'Troubleshooting',
    items: [
      {
        slug: 'troubleshooting',
        path: '/docs/troubleshooting/',
        title: 'Fix Common Problems',
        navLabel: 'Fix Common Problems',
        seoTitle: 'Fix Common Presentation Issues | SwitchCast',
        description: 'Plain-English fixes for missing windows, black screens, PowerPoint issues, projector setup, missing sound, video stuttering, and hotkeys.',
        category: 'Troubleshooting',
        difficulty: 'Reference',
        readTime: '6 min read',
        popular: true,
        keywords: [
          'troubleshooting', 'problem', 'fix', 'help', 'black screen', 'blank',
          'window missing', 'window not found', 'minimized', 'powerpoint not showing',
          'projector wrong screen', 'no sound', 'audio not playing', 'video stutter',
          'switchdeck missing', 'hotkeys not working', 'slow', 'lag', 'download'
        ],
        headings: [
          { id: 'window-not-appearing', text: 'Application Window Not Found' },
          { id: 'black-or-blank', text: 'Screen Looks Black or Blank' },
          { id: 'powerpoint-issues', text: 'PowerPoint Not Showing Properly' },
          { id: 'projector-issues', text: 'Projector Showing the Wrong Screen' },
          { id: 'audio-issues', text: 'Audience Cannot Hear Sound' },
          { id: 'video-issues', text: 'Video Will Not Play Smoothly' },
          { id: 'controls-not-appearing', text: 'SwitchDeck Controls Disappeared' },
          { id: 'shortcuts-issues', text: 'Keyboard Shortcuts Not Working' },
          { id: 'performance-issues', text: 'Output Feels Slow or Choppy' },
          { id: 'download-issues', text: 'Cannot Find Your Downloaded File' }
        ]
      }
    ]
  },
  {
    id: 'reference',
    title: 'Reference',
    items: [
      {
        slug: 'shortcuts',
        path: '/docs/shortcuts/',
        title: 'Keyboard Shortcuts',
        navLabel: 'Keyboard Shortcuts',
        seoTitle: 'Keyboard Shortcuts Reference | SwitchCast',
        description: 'Quick printable list of all 11 global SwitchCast keyboard shortcuts plus keys for Draw mode, Region Zoom, and fullscreen.',
        category: 'Reference',
        difficulty: 'Reference',
        readTime: '2 min read',
        keywords: [
          'keyboard shortcuts', 'hotkeys', 'ctrl+shift', 'cheat sheet', 'conflicts',
          'reset to defaults', 'esc', 'enter', 'keys'
        ],
        headings: [
          { id: 'global-shortcuts', text: 'Global Shortcuts' },
          { id: 'context-shortcuts', text: 'Helpful Context Keys' },
          { id: 'enabling-and-conflicts', text: 'Turning Off or Fixing Conflicts' }
        ]
      },
      {
        slug: 'settings',
        path: '/docs/settings/',
        title: 'Settings & Display Options',
        navLabel: 'Settings & Options',
        seoTitle: 'Settings & Display Options | SwitchCast',
        description: 'Plain-language guide to SwitchCast Settings: themes, projector detection, floating controls, shortcuts, troubleshooting logs, and smooth display options.',
        category: 'Reference',
        difficulty: 'Reference',
        readTime: '4 min read',
        keywords: [
          'settings', 'options', 'theme', 'dark mode', 'light mode', 'projector',
          'external display', 'presenter', 'shortcuts', 'logs', 'diagnostics',
          'performance', 'compatibility mode', 'where files are saved'
        ],
        headings: [
          { id: 'general-appearance', text: 'Theme & App Info' },
          { id: 'window-preferences', text: 'Window Size Memory' },
          { id: 'presenter-settings', text: 'Presenter & Projector Options' },
          { id: 'shortcuts-diagnostics', text: 'Shortcuts & Help Logs' },
          { id: 'performance-rendering', text: 'Smooth Display Options' },
          { id: 'local-data-paths', text: 'Where SwitchCast Saves Your Data' }
        ]
      },
      {
        slug: 'faq',
        path: '/docs/faq/',
        title: 'Frequently Asked Questions',
        navLabel: 'FAQ',
        seoTitle: 'Frequently Asked Questions | SwitchCast',
        description: 'Straight answers about pricing, offline privacy, projectors, Zoom/Google Meet/Teams, multiple PowerPoint decks, and updating SwitchCast.',
        category: 'Reference',
        difficulty: 'Reference',
        readTime: '3 min read',
        keywords: [
          'faq', 'questions', 'free', 'internet', 'offline', 'projector', 'zoom',
          'google meet', 'teams', 'privacy', 'recording', 'upload', 'updates', 'installer', 'portable'
        ],
        headings: [
          { id: 'general-faq', text: 'Price & Privacy' },
          { id: 'presenting-faq', text: 'Presenting & Compatibility' },
          { id: 'downloads-faq', text: 'Downloads & Updates' }
        ]
      },
      {
        slug: 'glossary',
        path: '/docs/glossary/',
        title: 'Terms & Definitions',
        navLabel: 'Terms & Glossary',
        seoTitle: 'Presentation Terms & Glossary | SwitchCast',
        description: 'Simple explanations of SwitchCast words like Source, Source Rack, Presentation Output, Preview, Live, SwitchDeck, Freeze, and Blackout.',
        category: 'Reference',
        difficulty: 'Reference',
        readTime: '3 min read',
        keywords: [
          'glossary', 'terms', 'definitions', 'meaning', 'source', 'presentation output',
          'preview', 'live', 'switchdeck', 'freeze', 'blackout', 'region zoom'
        ],
        headings: [
          { id: 'core-terms', text: 'Everyday Terms' },
          { id: 'presenter-tool-terms', text: 'Controls & Tools' },
          { id: 'technical-terms', text: 'A Few Technical Words Explained' }
        ]
      }
    ]
  }
];

export const ALL_DOCS: DocEntry[] = DOCS_CATEGORIES.flatMap(category => category.items);

export function getDocBySlug(slug: string): DocEntry | undefined {
  return ALL_DOCS.find(doc => doc.slug === slug);
}

export function getPrevNextDocs(slug: string): { prev: DocEntry | null; next: DocEntry | null } {
  const index = ALL_DOCS.findIndex(doc => doc.slug === slug);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? ALL_DOCS[index - 1] : null,
    next: index < ALL_DOCS.length - 1 ? ALL_DOCS[index + 1] : null
  };
}

import compatibilityData from './feature-compatibility.json';

export function getDocsSearchIndex() {
  const features = compatibilityData.features;
  const pageMap = compatibilityData.docPages as Record<string, { primaryFeatureId: string | null; changedIn: string[] }>;
  return ALL_DOCS.map(doc => {
    const pageMeta = pageMap[doc.slug];
    const primary = pageMeta?.primaryFeatureId
      ? features.find(f => f.id === pageMeta.primaryFeatureId)
      : undefined;
    return {
      title: doc.title,
      description: doc.description,
      path: doc.path,
      category: doc.category,
      headings: doc.headings.map(h => ({ id: h.id, text: h.text })),
      keywords: doc.keywords,
      minVersion: primary?.introducedIn ?? null,
      changedIn: pageMeta?.changedIn ?? []
    };
  });
}
