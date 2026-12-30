import { z } from 'zod';

const urlOrPath = z.string().refine(
  (value) => value.startsWith('http://') || value.startsWith('https://') || value.startsWith('/'),
  'Must be an absolute URL or a path starting with /',
);

export const PlayerPlatformSchema = z.enum(['spotify', 'youtube', 'soundcloud', 'bandcamp']);

export const WorkKindSchema = z.enum(['film', 'book', 'music']);

export const QuoteSchema = z.object({
  text: z.string().min(1),
  speaker: z.string().min(1).optional(),
  source: z.string().min(1).optional(),
  timestamp: z.string().min(1).optional(),
});

export const WorkSchema = z.object({
  id: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  kind: WorkKindSchema,
  title: z.string().min(1),
  titleOriginal: z.string().min(1).optional(),
  creator: z.object({ role: z.string().min(1), name: z.string().min(1) }),
  // Negative years represent BCE publication dates in the source catalogue.
  year: z.number().int().min(-3000).max(2100),
  genres: z.array(z.string().min(1)).min(1),
  rating: z.number().min(0).max(10).optional(),
  synopsis: z.string().min(1).max(600),
  cover: z.object({
    url: urlOrPath.optional(),
    bg: z.string().min(1),
    title: z.string().min(1).optional(),
    author: z.string().min(1).optional(),
  }),
  people: z.array(z.object({
    role: z.string().min(1),
    name: z.string().min(1),
    avatar: urlOrPath.optional(),
  })).min(0).max(8),
  // The catalogue keeps only verified excerpts or original listening notes; length is content-driven.
  quotes: z.array(QuoteSchema).min(1).max(10),
  doubanUrl: urlOrPath.optional(),
  publishedDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  meta: z.object({
    duration: z.number().int().positive().optional(),
    pages: z.number().int().positive().optional(),
    category: z.string().min(1).optional(),
    album: z.string().min(1).optional(),
    version: z.string().min(1).optional(),
    storefront: z.string().regex(/^[A-Z]{2}$/).optional(),
    trackId: z.number().int().positive().optional(),
    credits: z.array(z.string().min(1)).min(1).max(8).optional(),
    externalUrl: urlOrPath.optional(),
    player: z.object({
      platform: PlayerPlatformSchema,
      embedUrl: urlOrPath,
      externalUrl: urlOrPath,
    }).optional(),
  }).optional(),
}).superRefine((work, ctx) => {
  if (work.kind !== 'music' && work.rating === undefined) {
    ctx.addIssue({ code: 'custom', path: ['rating'], message: 'Film and book works require a rating' });
  }
});

export type PlayerPlatform = z.infer<typeof PlayerPlatformSchema>;
export type WorkKind = z.infer<typeof WorkKindSchema>;
export type Quote = z.infer<typeof QuoteSchema>;
export type Work = z.infer<typeof WorkSchema>;
