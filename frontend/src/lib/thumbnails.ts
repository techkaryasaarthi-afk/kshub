/**
 * Curated marketplace thumbnail mapping for KS Hub
 * Provides professional, domain-relevant preview images for Academic, Code, Business, Design, and Research assets.
 */

export interface ThumbnailInfo {
  imageUrl: string
  alt: string
  accentColor: string
  fileBadge: string
}

export function getProjectThumbnail(project: {
  title?: string
  shortDescription?: string
  category?: { slug?: string; name?: string }
  fileType?: string
  slug?: string
  thumbnailUrl?: string
  previewUrl?: string
}): ThumbnailInfo {
  // If an explicit thumbnail or preview exists, use it
  if (project.thumbnailUrl) {
    return {
      imageUrl: project.thumbnailUrl,
      alt: project.title || 'Project thumbnail',
      accentColor: '#0E9E83',
      fileBadge: project.fileType || 'DIGITAL ASSET',
    }
  }

  const catSlug = (project.category?.slug || '').toLowerCase()
  const title = (project.title || '').toLowerCase()

  // 1. Tech & Coding Repositories
  if (
    catSlug.includes('tech') ||
    catSlug.includes('code') ||
    title.includes('react') ||
    title.includes('python') ||
    title.includes('algorithm') ||
    title.includes('api') ||
    title.includes('node') ||
    title.includes('app')
  ) {
    return {
      imageUrl:
        'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=700&auto=format&fit=crop&q=80',
      alt: 'Source Code & IDE Terminal Preview',
      accentColor: '#3B82F6',
      fileBadge: project.fileType || 'SOURCE CODE (ZIP)',
    }
  }

  // 2. Academic & University Thesis
  if (
    catSlug.includes('academic') ||
    title.includes('thesis') ||
    title.includes('dissertation') ||
    title.includes('coursework') ||
    title.includes('m.tech') ||
    title.includes('b.tech') ||
    title.includes('phd')
  ) {
    return {
      imageUrl:
        'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=700&auto=format&fit=crop&q=80',
      alt: 'Academic Thesis Document Preview',
      accentColor: '#0E9E83',
      fileBadge: project.fileType || 'ACADEMIC THESIS (PDF)',
    }
  }

  // 3. Design Systems & UI Kits
  if (
    catSlug.includes('design') ||
    title.includes('ui') ||
    title.includes('ux') ||
    title.includes('figma') ||
    title.includes('kit') ||
    title.includes('dashboard')
  ) {
    return {
      imageUrl:
        'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=700&auto=format&fit=crop&q=80',
      alt: 'UI/UX Design Kit Preview',
      accentColor: '#8B5CF6',
      fileBadge: project.fileType || 'FIGMA / UI KIT',
    }
  }

  // 4. Business & Pitch Decks
  if (
    catSlug.includes('business') ||
    title.includes('market') ||
    title.includes('finance') ||
    title.includes('pitch') ||
    title.includes('strategy')
  ) {
    return {
      imageUrl:
        'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=700&auto=format&fit=crop&q=80',
      alt: 'Business Financial Strategy & Analytics Preview',
      accentColor: '#D9A62E',
      fileBadge: project.fileType || 'FINANCIAL MODEL (XLSX)',
    }
  }

  // 5. Scientific Research Papers
  if (
    catSlug.includes('research') ||
    title.includes('paper') ||
    title.includes('journal') ||
    title.includes('survey') ||
    title.includes('ieee') ||
    title.includes('springer')
  ) {
    return {
      imageUrl:
        'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=700&auto=format&fit=crop&q=80',
      alt: 'Scientific Preprint & Research Paper Preview',
      accentColor: '#0B2545',
      fileBadge: project.fileType || 'RESEARCH PAPER (PDF)',
    }
  }

  // Fallback high-impact knowledge asset
  return {
    imageUrl:
      'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=700&auto=format&fit=crop&q=80',
    alt: 'KS Hub Digital Knowledge Resource',
    accentColor: '#0E9E83',
    fileBadge: project.fileType || 'DIGITAL DELIVERABLE',
  }
}
