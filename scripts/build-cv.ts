/**
 * Builds `public/Cv-Andy.pdf` — a single A4 sheet — from the same data the site
 * renders. Run with `npm run cv:build`.
 *
 * Two guarantees, both enforced here instead of eyeballed:
 *   1. The PDF is exactly one page.
 *   2. No block ends below the bottom margin.
 * If either fails the script exits non-zero and leaves the previous PDF intact,
 * so a content edit that no longer fits is a build error, never a silent spill
 * onto a second sheet.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import PDFDocument from 'pdfkit';
import wawoff2 from 'wawoff2';
import { cv } from '../src/data/cv';
import { experiences } from '../src/data/experience';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'public/Cv-Andy.pdf');
const FONT_DIR = path.join(ROOT, 'src/assets/font/webfonts');

const PAGE_W = 595.28;
const PAGE_H = 841.89;
const MARGIN = 40;
const BOTTOM = 34;
const WIDTH = PAGE_W - MARGIN * 2;

const INK = '#1c1916';
const MUTED = '#635d58';
const RULE = '#d6cfc4';
const ACCENT = '#9a5a2b';

/** Weights used across the page; falls back to the PDF base fonts if Geist fails to embed. */
const FONTS = { regular: 'regular', medium: 'medium', bold: 'bold' } as const;
type FontKey = keyof typeof FONTS;

const doc = new PDFDocument({
  size: 'A4',
  margins: { top: MARGIN, bottom: BOTTOM, left: MARGIN, right: MARGIN },
  autoFirstPage: true,
  info: {
    Title: `CV — ${cv.name}`,
    Author: cv.name,
    Subject: cv.role,
  },
});

let pages = 1;
doc.on('pageAdded', () => {
  pages += 1;
});

/**
 * Geist ships as WOFF2 in the repo; fontkit's WOFF2 subsetting breaks on composite
 * glyphs, so each face is expanded to TTF in memory before PDFKit embeds it.
 */
const embedGeist = async (): Promise<boolean> => {
  const faces: [FontKey, string][] = [
    ['regular', 'Geist-Regular.woff2'],
    ['medium', 'Geist-Medium.woff2'],
    ['bold', 'Geist-Bold.woff2'],
  ];
  try {
    for (const [key, file] of faces) {
      const woff2 = readFileSync(path.join(FONT_DIR, file));
      const ttf = await wawoff2.decompress(woff2);
      doc.registerFont(key, Buffer.from(ttf));
    }
    return true;
  } catch {
    doc.registerFont('regular', 'Helvetica');
    doc.registerFont('medium', 'Helvetica-Bold');
    doc.registerFont('bold', 'Helvetica-Bold');
    return false;
  }
};

const embedded = await embedGeist();

type TextOptions = {
  x?: number;
  width?: number;
  size?: number;
  font?: FontKey;
  color?: string;
  lineGap?: number;
  align?: 'left' | 'right' | 'center';
  characterSpacing?: number;
};

/** Draws wrapped text at an explicit y and returns the y right after it. */
const text = (value: string, y: number, options: TextOptions = {}): number => {
  doc
    .font(FONTS[options.font ?? 'regular'])
    .fontSize(options.size ?? 8.4)
    .fillColor(options.color ?? INK);
  doc.text(value, options.x ?? MARGIN, y, {
    width: options.width ?? WIDTH,
    lineGap: options.lineGap ?? 1.1,
    align: options.align ?? 'left',
    characterSpacing: options.characterSpacing ?? 0,
  });
  return doc.y;
};

/** Section label with a hairline running to the right margin. */
const section = (title: string, y: number): number => {
  const label = title.toUpperCase();
  const spacing = 1.1;
  doc.font(FONTS.bold).fontSize(7.8).fillColor(ACCENT);
  doc.text(label, MARGIN, y, { lineBreak: false, characterSpacing: spacing });
  const labelWidth = doc.widthOfString(label) + spacing * label.length;
  const ruleY = y + 6.4;
  doc
    .moveTo(MARGIN + labelWidth + 8, ruleY)
    .lineTo(PAGE_W - MARGIN, ruleY)
    .lineWidth(0.6)
    .strokeColor(RULE)
    .stroke();
  return y + 15;
};

/**
 * Makes text already on the page clickable without restyling it. Measures with
 * the current font, so call it right after drawing with that font.
 */
const link = (label: string, x: number, y: number, href: string) => {
  doc.link(x, y, doc.widthOfString(label), doc.currentLineHeight(), href);
};

const bullet = (value: string, y: number): number => {
  // y + 6.1 is the middle of Geist's x-height on an 8.3pt line.
  doc.circle(MARGIN + 2.4, y + 6.1, 1.15).fillColor(MUTED).fill();
  return text(value, y, { x: MARGIN + 9, width: WIDTH - 9, size: 8.3, lineGap: 1.5 });
};

const bullets = (values: readonly string[], y: number): number => {
  let cursor = y;
  for (const value of values) {
    cursor = bullet(value, cursor) + 1.6;
  }
  return cursor;
};

const hostOf = (url?: string) => (url ? url.replace(/^https?:\/\//, '').replace(/\/$/, '') : undefined);

/* ---------------------------------------------------------------- header */

doc
  .font(FONTS.bold)
  .fontSize(19)
  .fillColor(INK)
  .text(cv.name, MARGIN, MARGIN, { lineBreak: false, characterSpacing: -0.2 });
let y = MARGIN + 25;

y = text(cv.role, y, { size: 9.4, font: 'medium', color: ACCENT, lineGap: 0 }) + 8.5;

const SEPARATOR = '  ·  ';

const contactEnd = text(
  [cv.contact.email, cv.contact.phone, cv.contact.location].join(SEPARATOR),
  y,
  { size: 7.8, color: MUTED, lineGap: 0 },
);
link(cv.contact.email, MARGIN, y, `mailto:${cv.contact.email}`);
y = contactEnd + 6;

const linksLine = cv.links.map(({ label }) => label).join(SEPARATOR);
const linksEnd = text(linksLine, y, { size: 7.8, color: MUTED, lineGap: 0 });
for (const { label, href } of cv.links) {
  link(label, MARGIN + doc.widthOfString(linksLine.slice(0, linksLine.indexOf(label))), y, href);
}
y = linksEnd + 9;

doc
  .moveTo(MARGIN, y)
  .lineTo(PAGE_W - MARGIN, y)
  .lineWidth(0.9)
  .strokeColor(INK)
  .stroke();
y += 13;


/* ---------------------------------------------------------------- profile */

y = section('Perfil', y);
y = text(cv.summary, y, { size: 8.5, lineGap: 2.1, color: INK }) + 11;


/* ------------------------------------------------------------- experience */

y = section('Experiencia profesional', y);

for (const [index, experience] of experiences.entries()) {
  const heading = `${experience.company} · ${experience.position}`;
  const leftEnd = text(heading, y, {
    size: 9.2,
    font: 'medium',
    width: WIDTH - 76,
    lineGap: 0.6,
  });
  const rightEnd = text(experience.period, y + 0.6, {
    size: 7.6,
    color: MUTED,
    align: 'right',
    lineGap: 0,
  });
  y = Math.max(leftEnd, rightEnd) + 1.5;

  const place = ['La Habana, Cuba', hostOf(experience.companyUrl)].filter(Boolean).join(' · ');
  y = text(place, y, { size: 7.6, color: MUTED, lineGap: 0 }) + 4;

  y = bullets(experience.cvBullets ?? experience.bullets, y);

  y += index === experiences.length - 1 ? 11 : 6;
}


/* ------------------------------------------------------------------ skills */

y = section('Habilidades técnicas', y);
for (const group of cv.skillGroups) {
  const labelWidth = 66;
  const labelEnd = text(group.category.toUpperCase(), y, {
    size: 7.2,
    font: 'medium',
    color: MUTED,
    width: labelWidth,
    lineGap: 0,
    characterSpacing: 0.4,
  });
  const itemsEnd = text(group.items, y - 0.6, {
    x: MARGIN + labelWidth + 4,
    width: WIDTH - labelWidth - 4,
    size: 8.2,
    lineGap: 1.5,
  });
  y = Math.max(labelEnd, itemsEnd) + 2.6;
}
y += 9;


/* --------------------------------------------------------------- education */

y = section('Educación', y);
const educationLeft = text(
  `${cv.education.degree} · ${cv.education.school} · ${cv.education.place}`,
  y,
  { size: 8.4, font: 'medium', lineGap: 1, width: WIDTH - 82 },
);
const educationRight = text(cv.education.period, y + 0.4, {
  size: 7.6,
  color: MUTED,
  align: 'right',
  lineGap: 0,
});
y = Math.max(educationLeft, educationRight) + 12;


/* ---------------------------------------------------------------- projects */

y = section('Proyectos destacados', y);
for (const [index, project] of cv.projects.entries()) {
  doc.font(FONTS.medium).fontSize(8.8).fillColor(INK);
  doc.text(project.name, MARGIN, y, { continued: true, width: WIDTH - 96, lineGap: 0 });
  doc.font(FONTS.regular).fontSize(7.6).fillColor(MUTED).text(`  ·  ${project.meta}`);
  const titleEnd = doc.y;
  const urlEnd = text(project.url, y + 0.4, {
    size: 7.6,
    color: ACCENT,
    align: 'right',
    lineGap: 0,
  });
  link(project.url, PAGE_W - MARGIN - doc.widthOfString(project.url), y + 0.4, `https://${project.url}`);
  y = Math.max(titleEnd, urlEnd) + 1;
  y = text(project.detail, y, { size: 8.2, lineGap: 1.4 }) + (index === cv.projects.length - 1 ? 0 : 5.5);
}

/* ------------------------------------------------------------------ asserts */

const bottomLimit = PAGE_H - BOTTOM;
const problems: string[] = [];
if (pages !== 1) problems.push(`el PDF ocupa ${pages} páginas (debe ser 1)`);
if (y > bottomLimit) {
  problems.push(`el contenido termina en y=${y.toFixed(1)} y el límite inferior es ${bottomLimit.toFixed(1)}`);
}

if (problems.length > 0) {
  console.error(`CV no generado — ${problems.join('; ')}. Recortá contenido en src/data/cv.ts o experience.ts.`);
  process.exit(1);
}

/* ------------------------------------------------------------------- write */

const chunks: Buffer[] = [];
doc.on('data', (chunk: Buffer) => chunks.push(chunk));
doc.on('end', () => {
  const pdf = Buffer.concat(chunks);
  writeFileSync(OUT, pdf);
  const free = bottomLimit - y;
  console.log(
    `public/Cv-Andy.pdf — 1 página A4, ${(pdf.length / 1024).toFixed(0)} KB, ` +
      `contenido hasta y=${y.toFixed(1)} (margen libre ${free.toFixed(1)} pt), ` +
      `fuente ${embedded ? 'Geist embebida' : 'Helvetica base (Geist no embebió)'}`,
  );
});
doc.end();
