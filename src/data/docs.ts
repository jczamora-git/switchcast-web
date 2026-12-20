/**
 * SwitchCast Documentation Center — Navigation, Metadata & Static Search Index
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
        title: 'Introduction, Download & Installation',
        navLabel: 'Getting Started',
        seoTitle: 'Getting Started — SwitchCast Docs',
        description: 'Learn what SwitchCast does, choose the Windows Installer or Portable ZIP, install safely, and prepare your display for your first session.',
        category: 'Getting Started',
        difficulty: 'Beginner',
        readTime: '4 min read',
        popular: true,
        keywords: [
          'install', 'download', 'setup', 'installer', 'portable', 'zip', 'exe',
          'windows 10', 'windows 11', 'x64', 'offline', 'local', 'smartscreen',
          'checksum', 'sha256', 'requirements', 'uninstall', 'introduction', 'overview'
        ],
        headings: [
          { id: 'what-is-switchcast', text: 'What Is SwitchCast?' },
          { id: 'one-output', text: 'How One Presentation Output Works' },
          { id: 'system-requirements', text: 'Supported Windows Environments' },
          { id: 'installer-vs-portable', text: 'Installer vs Portable ZIP' },
          { id: 'download-and-install', text: 'Download & Install Step by Step' },
          { id: 'initial-interface', text: 'Understanding the Main Window' },
          { id: 'display-preparation', text: 'Basic Display Preparation' }
        ]
      },
      {
        slug: 'first-presentation',
        path: '/docs/first-presentation/',
        title: 'Your First Presentation',
        navLabel: 'Your First Presentation',
        seoTitle: 'Your First Presentation — SwitchCast Docs',
        description: 'Follow a beginner-friendly 8-step walkthrough to add sources, open Presentation Output, switch smoothly, and run classroom, meeting, or projector sessions.',
        category: 'Getting Started',
        difficulty: 'Beginner',
        readTime: '5 min read',
        popular: true,
        keywords: [
          'first presentation', 'tutorial', 'beginner', 'quickstart', 'step by step',
          'classroom', 'teaching', 'online meeting', 'zoom', 'google meet', 'teams',
          'projector', 'start presenting', 'stop presenting', 'output window'
        ],
        headings: [
          { id: 'before-you-begin', text: 'Before You Begin' },
          { id: 'step-by-step', text: '8-Step First Presentation Walkthrough' },
          { id: 'real-world-examples', text: 'Real-World Presentation Examples' },
          { id: 'classroom-example', text: 'Classroom Teaching', depth: 3 },
          { id: 'meeting-example', text: 'Online Meetings', depth: 3 },
          { id: 'projector-example', text: 'Physical Events with a Projector', depth: 3 }
        ]
      }
    ]
  },
  {
    id: 'core',
    title: 'Core Workflows',
    items: [
      {
        slug: 'sources-and-output',
        path: '/docs/sources-and-output/',
        title: 'Managing Sources & Presentation Output',
        navLabel: 'Sources & Output',
        seoTitle: 'Sources & Presentation Output — SwitchCast Docs',
        description: 'Use the visual Source Rack, Add Source dialog, and Presentation Output window for Zoom, Google Meet, Microsoft Teams, and external projectors.',
        category: 'Core Workflows',
        difficulty: 'Beginner',
        readTime: '6 min read',
        popular: true,
        keywords: [
          'sources', 'source rack', 'add source', 'application windows', 'displays',
          'camera', 'webcam', 'video', 'image', 'pptx', 'formats', 'activate',
          'queue', 'thumbnail', 'rename', 'remove', 'presentation output', 'fullscreen',
          'external display', 'projector', 'zoom', 'google meet', 'microsoft teams', 'standby'
        ],
        headings: [
          { id: 'what-is-a-source', text: 'What Is a Source?' },
          { id: 'source-rack', text: 'Using the Source Rack' },
          { id: 'adding-sources', text: 'Adding Sources by Type' },
          { id: 'managing-queue', text: 'Renaming, Inspecting & Removing Sources' },
          { id: 'presentation-output', text: 'How Presentation Output Works' },
          { id: 'meeting-apps', text: 'Sharing in Zoom, Meet & Teams' },
          { id: 'external-displays', text: 'Using Projectors & External Displays' },
          { id: 'fullscreen', text: 'Fullscreen Output & Standby' }
        ]
      },
      {
        slug: 'powerpoint',
        path: '/docs/powerpoint/',
        title: 'PowerPoint Slide Control',
        navLabel: 'PowerPoint Slide Control',
        seoTitle: 'PowerPoint Slide Control — SwitchCast Docs',
        description: 'Import .pptx decks, use the Slide Control filmstrip, separate Preview from Live slides, and navigate static or live animated PowerPoint presentations.',
        category: 'Core Workflows',
        difficulty: 'Beginner',
        readTime: '4 min read',
        popular: true,
        keywords: [
          'powerpoint', 'pptx', 'slides', 'slide control', 'filmstrip', 'thumbnail',
          'preview', 'live', 'take slide', 'next slide', 'previous slide',
          'live controls', 'static deck', 'animated slideshow', 'multiple decks'
        ],
        headings: [
          { id: 'requirements', text: 'Requirements & Slide Modes' },
          { id: 'importing-decks', text: 'Importing a PowerPoint Deck' },
          { id: 'slide-control-workspace', text: 'Inside Slide Control' },
          { id: 'preview-vs-live', text: 'Preview vs Live Slides' },
          { id: 'taking-and-advancing', text: 'Taking & Advancing Slides' },
          { id: 'multiple-decks', text: 'Switching Between Multiple Decks' }
        ]
      },
      {
        slug: 'switching-modes',
        path: '/docs/switching-modes/',
        title: 'Switching Modes',
        navLabel: 'Switching Modes',
        seoTitle: 'Switching Modes — SwitchCast Docs',
        description: 'Compare Live Only (L), Active + Live (A+L), and Active Only (A) switching modes and learn how each behaves for windows, displays, media, and slides.',
        category: 'Core Workflows',
        difficulty: 'Intermediate',
        readTime: '4 min read',
        keywords: [
          'switching mode', 'switch mode', 'live only', 'active + live', 'active only',
          'a+l', 'focus', 'window activation', 'stage', 'preview mode', 'settings mismatch'
        ],
        headings: [
          { id: 'mode-overview', text: 'The Three Switching Modes' },
          { id: 'live-only', text: 'Live Only (L)' },
          { id: 'active-and-live', text: 'Active + Live (A+L)' },
          { id: 'active-only', text: 'Active Only (A)' },
          { id: 'behavior-by-source', text: 'Behavior by Source Type' },
          { id: 'where-to-change', text: 'Where to Change Switching Mode' }
        ]
      }
    ]
  },
  {
    id: 'tools',
    title: 'Presenter Tools',
    items: [
      {
        slug: 'presenter-controls',
        path: '/docs/presenter-controls/',
        title: 'SwitchDeck Presenter Controls',
        navLabel: 'SwitchDeck Controls',
        seoTitle: 'SwitchDeck Presenter Controls — SwitchCast Docs',
        description: 'Master the floating SwitchDeck toolbar: source switching, collapsible control groups, Freeze vs Blackout, contextual slide/video controls, and auto-hide.',
        category: 'Presenter Tools',
        difficulty: 'Beginner',
        readTime: '5 min read',
        popular: true,
        keywords: [
          'switchdeck', 'presenter dock', 'dock', 'floating bar', 'pause', 'freeze',
          'blackout', 'privacy', 'cursor', 'fullscreen', 'auto hide', 'hover handle',
          'stop presentation', 'confirmation', 'queued sources', 'tools group'
        ],
        headings: [
          { id: 'opening-switchdeck', text: 'Opening & Positioning SwitchDeck' },
          { id: 'control-reference', text: 'Labeled Control Reference' },
          { id: 'freeze-vs-blackout', text: 'Pause/Freeze vs Blackout' },
          { id: 'contextual-controls', text: 'PowerPoint & Video Dock Controls' },
          { id: 'auto-hide', text: 'Auto-Hide & Top-Edge Reveal Handle' },
          { id: 'closing-safely', text: 'Stopping & Closing SwitchDeck' }
        ]
      },
      {
        slug: 'annotations',
        path: '/docs/annotations/',
        title: 'Live Drawing & Annotations',
        navLabel: 'Drawing & Annotations',
        seoTitle: 'Live Drawing & Annotations — SwitchCast Docs',
        description: 'Draw directly on screen with Pencil, Ballpen, Highlighter, and Eraser tools, pick colors and stroke widths, clear strokes, and understand capture visibility.',
        category: 'Presenter Tools',
        difficulty: 'Intermediate',
        readTime: '4 min read',
        keywords: [
          'drawing', 'annotation', 'annotations', 'pencil', 'ballpen', 'highlighter',
          'eraser', 'pointer mode', 'colors', 'stroke width', 'thickness', 'undo',
          'redo', 'clear all', 'esc', 'ctrl+shift+a', 'wda_excludefromcapture', 'overlay'
        ],
        headings: [
          { id: 'opening-drawing-tools', text: 'Opening Drawing Tools' },
          { id: 'tools-and-styles', text: 'Tools, Colors & Stroke Widths' },
          { id: 'drawing-workflow', text: 'Drawing & Exiting Draw Mode' },
          { id: 'undo-clear-persistence', text: 'Undo, Redo, Clear All & Persistence' },
          { id: 'source-zoom-behavior', text: 'Behavior Across Sources & Region Zoom' },
          { id: 'capture-visibility', text: 'Screen Capture Visibility Caveats' }
        ]
      },
      {
        slug: 'region-zoom',
        path: '/docs/region-zoom/',
        title: 'Region Zoom',
        navLabel: 'Region Zoom',
        seoTitle: 'Region Zoom — SwitchCast Docs',
        description: 'Magnify part of an application or screen during software demos using the Region Zoom toolbar, adjustable handles, lock mode, and click-through overlay.',
        category: 'Presenter Tools',
        difficulty: 'Intermediate',
        readTime: '4 min read',
        keywords: [
          'region zoom', 'zoom', 'magnify', 'select region', 'edit region', 'lock',
          'unlock', 'apply zoom', 'reset zoom', 'resize handles', 'click-through',
          'software demo', 'small text', 'annotations', 'enter', 'esc'
        ],
        headings: [
          { id: 'what-is-region-zoom', text: 'What Region Zoom Does' },
          { id: 'toolbar-reference', text: 'Region Zoom Toolbar Controls' },
          { id: 'how-to-zoom', text: 'Selecting & Applying a Zoom Region' },
          { id: 'passive-tracking', text: 'Lock, Click-Through & App Tracking' },
          { id: 'zoom-with-annotations', text: 'Using Region Zoom with Drawings' },
          { id: 'fallback-selector', text: 'Fallback Selector Window' }
        ]
      },
      {
        slug: 'media-and-audio',
        path: '/docs/media-and-audio/',
        title: 'Music & Media Playback',
        navLabel: 'Music & Media',
        seoTitle: 'Music & Media Playback — SwitchCast Docs',
        description: 'Import audio tracks, manage playlists, use the compact floating Music Player, control video playback, and share system audio in meeting apps.',
        category: 'Presenter Tools',
        difficulty: 'Beginner',
        readTime: '4 min read',
        keywords: [
          'music', 'audio', 'playlists', 'mp3', 'wav', 'flac', 'ogg', 'm4a', 'aac', 'wma',
          'floating music player', 'volume', 'mute', 'shuffle', 'repeat', 'video playback',
          'loop', 'seek', 'share system audio', 'playlists.json'
        ],
        headings: [
          { id: 'supported-formats', text: 'Supported Audio & Video Formats' },
          { id: 'managing-playlists', text: 'Creating & Managing Playlists' },
          { id: 'floating-music-player', text: 'Using the Floating Music Player' },
          { id: 'video-playback', text: 'Controlling Presentation Videos' },
          { id: 'music-vs-video-audio', text: 'Background Music vs Video Audio' },
          { id: 'audio-routing-limits', text: 'Sharing Audio in Online Meetings' }
        ]
      }
    ]
  },
  {
    id: 'reference',
    title: 'Reference & Help',
    items: [
      {
        slug: 'shortcuts',
        path: '/docs/shortcuts/',
        title: 'Keyboard Shortcuts',
        navLabel: 'Keyboard Shortcuts',
        seoTitle: 'Keyboard Shortcuts — SwitchCast Docs',
        description: 'Complete verified reference of all 11 default global SwitchCast shortcuts, context-specific keys, Settings lookup, and conflict behavior.',
        category: 'Reference & Help',
        difficulty: 'Reference',
        readTime: '2 min read',
        keywords: [
          'keyboard shortcuts', 'hotkeys', 'ctrl+shift', 'global hotkeys', 'conflicts',
          'reset to defaults', 'esc', 'enter', 'settings shortcuts'
        ],
        headings: [
          { id: 'global-shortcuts', text: 'Default Global Shortcuts' },
          { id: 'context-shortcuts', text: 'Context-Specific Keys' },
          { id: 'enabling-and-conflicts', text: 'Viewing, Disabling & Conflicts' }
        ]
      },
      {
        slug: 'settings',
        path: '/docs/settings/',
        title: 'Settings & Customization',
        navLabel: 'Settings',
        seoTitle: 'Settings & Customization — SwitchCast Docs',
        description: 'Reference for every verified option in SwitchCast Settings: General, Appearance, Window, Presenter, Shortcuts, Diagnostics & Logs, and Performance.',
        category: 'Reference & Help',
        difficulty: 'Reference',
        readTime: '4 min read',
        keywords: [
          'settings', 'general', 'appearance', 'theme', 'window', 'presenter',
          'shortcuts', 'diagnostics', 'logs', 'performance', 'rendering mode',
          'warp', 'direct3d', 'gpu presentation', 'telemetry', 'external display'
        ],
        headings: [
          { id: 'general-appearance', text: 'General & Appearance' },
          { id: 'window-preferences', text: 'Window Preferences' },
          { id: 'presenter-settings', text: 'Presenter Controls & Display Detection' },
          { id: 'shortcuts-diagnostics', text: 'Shortcuts, Diagnostics & Logs' },
          { id: 'performance-rendering', text: 'Performance & Adaptive Rendering' },
          { id: 'local-data-paths', text: 'Local Data & Log Storage Paths' }
        ]
      },
      {
        slug: 'troubleshooting',
        path: '/docs/troubleshooting/',
        title: 'Troubleshooting',
        navLabel: 'Troubleshooting',
        seoTitle: 'Troubleshooting — SwitchCast Docs',
        description: 'Actionable solutions for black screens, missing windows, PowerPoint issues, projector layout, meeting audio, video playback, hotkeys, and performance.',
        category: 'Reference & Help',
        difficulty: 'Reference',
        readTime: '6 min read',
        popular: true,
        keywords: [
          'troubleshooting', 'problem', 'fix', 'black screen', 'blank', 'window missing',
          'minimized', 'powerpoint', 'projector', 'audio', 'no sound', 'video',
          'switchdeck missing', 'hotkeys not working', 'slow', 'lag', 'warp', 'download'
        ],
        headings: [
          { id: 'window-not-appearing', text: 'Application Window Not Appearing' },
          { id: 'black-or-blank', text: 'Source Showing Black or Blank Output' },
          { id: 'powerpoint-issues', text: 'PowerPoint Not Displaying Correctly' },
          { id: 'projector-issues', text: 'Projector Showing Wrong Output' },
          { id: 'audio-issues', text: 'Audience Cannot Hear Audio' },
          { id: 'video-issues', text: 'Video Playback Problems' },
          { id: 'controls-not-appearing', text: 'Presenter Controls Not Appearing' },
          { id: 'shortcuts-issues', text: 'Keyboard Shortcuts Not Responding' },
          { id: 'performance-issues', text: 'Performance or Lag Issues' },
          { id: 'download-issues', text: 'Problems Finding Downloaded Files' }
        ]
      },
      {
        slug: 'faq',
        path: '/docs/faq/',
        title: 'Frequently Asked Questions',
        navLabel: 'FAQ',
        seoTitle: 'FAQ — SwitchCast Docs',
        description: 'Straightforward answers about pricing, offline privacy, projectors, Zoom/Google Meet/Teams, multiple PowerPoint decks, updates, and Installer vs Portable.',
        category: 'Reference & Help',
        difficulty: 'Reference',
        readTime: '3 min read',
        keywords: [
          'faq', 'questions', 'free', 'internet', 'offline', 'projector', 'zoom',
          'google meet', 'teams', 'privacy', 'recording', 'upload', 'updates', 'installer', 'portable'
        ],
        headings: [
          { id: 'general-faq', text: 'General & Privacy' },
          { id: 'presenting-faq', text: 'Presenting & Compatibility' },
          { id: 'downloads-faq', text: 'Downloads & Updates' }
        ]
      },
      {
        slug: 'glossary',
        path: '/docs/glossary/',
        title: 'Glossary',
        navLabel: 'Glossary',
        seoTitle: 'Glossary — SwitchCast Docs',
        description: 'Plain-language definitions of SwitchCast terms including Source, Presentation Output, Preview, Live, SwitchDeck, Freeze, Blackout, and Region Zoom.',
        category: 'Reference & Help',
        difficulty: 'Reference',
        readTime: '3 min read',
        keywords: [
          'glossary', 'terms', 'definitions', 'source', 'presentation output',
          'preview', 'live', 'switchdeck', 'freeze', 'blackout', 'region zoom', 'warp'
        ],
        headings: [
          { id: 'core-terms', text: 'Core Concepts' },
          { id: 'presenter-tool-terms', text: 'Controls & Presenter Tools' },
          { id: 'technical-terms', text: 'Technical Terms (Plain Language)' }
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
