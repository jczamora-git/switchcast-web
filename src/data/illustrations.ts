/**
 * Centralized SwitchCast Illustration Asset System
 *
 * Each slot defines:
 * - webpPath: intended path for future custom/AI-generated artwork in public/illustrations/
 * - fallbackSvg: crisp conceptual vector diagram used automatically until the WebP exists
 *
 * When a user places the corresponding .webp file into public/illustrations/,
 * IllustrationSlot.astro picks it up automatically on the next build.
 */

export type IllustrationSlotId =
  | 'heroOutput'
  | 'sourceRack'
  | 'externalOutput'
  | 'slideControl'
  | 'drawingZoom'
  | 'switchdeck'
  | 'audioControls';

export interface IllustrationSlotConfig {
  id: IllustrationSlotId;
  webpPath: string | null;
  fallbackSvg: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
}

export const ILLUSTRATION_SLOTS: Record<IllustrationSlotId, IllustrationSlotConfig> = {
  heroOutput: {
    id: 'heroOutput',
    webpPath: '/illustrations/hero-output.webp',
    fallbackSvg: '/illustrations/hero-output-diagram.svg',
    width: 960,
    height: 460,
    alt: 'Conceptual diagram showing applications, PowerPoint slides, cameras, and media converging into one persistent SwitchCast Presentation Output',
    caption: 'Conceptual diagram — route applications, PowerPoint decks, cameras, and media into one persistent Presentation Output window.'
  },
  sourceRack: {
    id: 'sourceRack',
    webpPath: '/illustrations/source-rack.webp',
    fallbackSvg: '/illustrations/source-rack-diagram.svg',
    width: 640,
    height: 400,
    alt: 'Conceptual illustration of the visual Source Rack grid distinguishing queued, selected, and live source tiles',
    caption: 'Conceptual diagram — adjustable 2–6 column Source Rack with live and selected states.'
  },
  externalOutput: {
    id: 'externalOutput',
    webpPath: null,
    fallbackSvg: '/illustrations/external-display.svg',
    width: 800,
    height: 500,
    alt: 'Conceptual diagram showing SwitchCast controls on the presenter display and clean output routed to an external screen or projector',
    caption: 'Conceptual diagram — private presenter controls on your screen, clean full-frame output for meetings or projectors.'
  },
  slideControl: {
    id: 'slideControl',
    webpPath: '/illustrations/slide-control.webp',
    fallbackSvg: '/illustrations/slide-control-diagram.svg',
    width: 640,
    height: 400,
    alt: 'Conceptual diagram illustrating PowerPoint Slide Control with separate Preview and Live slide panels and Take Slide transition',
    caption: 'Conceptual diagram — browse slides privately in Preview before sending them to Live output.'
  },
  drawingZoom: {
    id: 'drawingZoom',
    webpPath: '/illustrations/drawing-zoom.webp',
    fallbackSvg: '/illustrations/drawing-zoom-diagram.svg',
    width: 640,
    height: 400,
    alt: 'Conceptual illustration of live drawing strokes and a selected Region Zoom frame on a presentation canvas',
    caption: 'Conceptual diagram — live annotations scale cleanly with the magnified Region Zoom frame.'
  },
  switchdeck: {
    id: 'switchdeck',
    webpPath: '/illustrations/switchdeck.webp',
    fallbackSvg: '/illustrations/switchdeck-diagram.svg',
    width: 640,
    height: 400,
    alt: 'Conceptual illustration of the floating SwitchDeck presenter toolbar with source navigation, mode badge, pause, blackout, and tool controls',
    caption: 'Conceptual diagram — floating SwitchDeck toolbar with source switching, modes, freeze, and blackout.'
  },
  audioControls: {
    id: 'audioControls',
    webpPath: '/illustrations/audio-controls.webp',
    fallbackSvg: '/illustrations/audio-controls-diagram.svg',
    width: 640,
    height: 400,
    alt: 'Conceptual illustration of independent background music playlists and audio playback controls separated from visual presentation output',
    caption: 'Conceptual diagram — independent background music playlists separated from visual sources.'
  }
};
