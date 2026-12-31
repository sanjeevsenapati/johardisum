import { useState } from 'react';
import { X, Video, Image as ImageIcon, Maximize2 } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { SceneIllustration } from '../components/Artwork';
import { useStore } from '../context/StoreContext';
import { useLanguage } from '../context/LanguageContext';
import { CATEGORY_OR, GALLERY_OR_BY_ID, INNER_TEXT } from '../data/translationsInner';
import { GalleryCategory, GalleryItem } from '../types';

const CATEGORIES: ('All' | GalleryCategory)[] = [
  'All',
  'Community Development',
  'Sports Activities',
  'Social Welfare',
  'Cultural Events',
  'Meetings & Conferences',
  'Awareness Programmes',
];

function mapVariant(category: GalleryCategory) {
  switch (category) {
    case 'Sports Activities':
      return 'sports';
    case 'Social Welfare':
      return 'welfare';
    case 'Cultural Events':
      return 'culture';
    case 'Meetings & Conferences':
      return 'meeting';
    case 'Awareness Programmes':
      return 'awareness';
    default:
      return 'community';
  }
}

export function GalleryPage() {
  const { gallery } = useStore();
  const { lang } = useLanguage();
  const c = INNER_TEXT[lang].gallery;
  const [selectedCategory, setSelectedCategory] = useState<'All' | GalleryCategory>('All');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const catLabel = (cat: string) => (lang === 'or' ? CATEGORY_OR[cat] ?? cat : cat);

  const filtered = gallery.filter(
    (item) => selectedCategory === 'All' || item.category === selectedCategory
  );
  const images = filtered.filter((i) => i.type === 'image');
  const videos = filtered.filter((i) => i.type === 'video');

  return (
    <div>
      <PageHeader
        eyebrow={c.eyebrow}
        title={c.title}
        description={c.desc}
        breadcrumb={c.breadcrumb}
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap sm:overflow-visible">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                  selectedCategory === cat
                    ? 'bg-emerald-900 text-white'
                    : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                }`}
              >
                {catLabel(cat)}
              </button>
            ))}
          </div>

          <div>
            <div className="flex items-center gap-2 mb-6">
              <ImageIcon className="h-5 w-5 text-emerald-800" />
              <h2 className="font-display text-2xl font-bold text-emerald-950">
                {c.photosTitle} ({images.length})
              </h2>
            </div>

            {images.length === 0 ? (
              <p className="text-sm text-stone-500">{c.noPhotos}</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {images.map((item) => {
                  const orItem = lang === 'or' ? GALLERY_OR_BY_ID[item.id] : undefined;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setLightboxItem(item)}
                      className="group text-left rounded-2xl border border-stone-200 bg-stone-50 overflow-hidden shadow-xs hover:shadow-md transition-all"
                    >
                      <div className="relative overflow-hidden">
                        {item.mediaUrl ? (
                          <img
                            src={item.mediaUrl}
                            alt={orItem?.title ?? item.title}
                            className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        ) : (
                          <SceneIllustration
                            variant={mapVariant(item.category)}
                            className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        )}
                        <span className="absolute top-3 right-3 rounded-full bg-black/60 p-2 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                          <Maximize2 className="h-4 w-4" />
                        </span>
                      </div>
                      <div className="p-5 space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-orange-600">
                            {catLabel(item.category)}
                          </span>
                          {item.isDemoContent && (
                            <span className="text-[10px] font-medium bg-amber-100 text-amber-900 px-2 py-0.5 rounded-full">
                              {c.placeholderBadge}
                            </span>
                          )}
                        </div>
                        <h3 className="font-display text-lg font-bold text-stone-900">
                          {orItem?.title ?? item.title}
                        </h3>
                        <p className="text-xs text-stone-600 line-clamp-2">
                          {orItem?.caption ?? item.caption}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-stone-200">
            <div className="flex items-center gap-2 mb-6">
              <Video className="h-5 w-5 text-orange-600" />
              <h2 className="font-display text-2xl font-bold text-emerald-950">
                {c.videosTitle} ({videos.length})
              </h2>
            </div>

            {videos.length === 0 ? (
              <p className="text-sm text-stone-500">{c.noVideos}</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {videos.map((vid) => {
                  const orVid = lang === 'or' ? GALLERY_OR_BY_ID[vid.id] : undefined;
                  return (
                    <div
                      key={vid.id}
                      className="rounded-2xl border border-stone-200 bg-stone-50 overflow-hidden"
                    >
                      {vid.mediaUrl ? (
                        <div className="aspect-video bg-black">
                          <iframe
                            src={vid.mediaUrl}
                            title={orVid?.title ?? vid.title}
                            className="w-full h-full border-0"
                            allowFullScreen
                          />
                        </div>
                      ) : (
                        <div className="relative">
                          <SceneIllustration
                            variant={mapVariant(vid.category)}
                            className="w-full h-56 object-cover"
                          />
                          <div className="absolute inset-0 bg-black/35 flex items-center justify-center px-3">
                            <span className="rounded-full bg-white/90 px-4 py-2 text-xs font-semibold text-stone-900 text-center">
                              {c.videoSlotLabel}
                            </span>
                          </div>
                        </div>
                      )}
                      <div className="p-5">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-orange-600">
                          {catLabel(vid.category)}
                        </span>
                        <h3 className="font-display text-lg font-bold text-stone-900 mt-1">
                          {orVid?.title ?? vid.title}
                        </h3>
                        <p className="text-xs text-stone-600 mt-1">
                          {orVid?.caption ?? vid.caption}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative max-w-3xl w-full rounded-2xl bg-white overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close lightbox"
              onClick={() => setLightboxItem(null)}
              className="absolute top-3 right-3 z-10 rounded-full bg-black/70 p-2 text-white hover:bg-black"
            >
              <X className="h-5 w-5" />
            </button>
            {lightboxItem.mediaUrl ? (
              <img
                src={lightboxItem.mediaUrl}
                alt={
                  (lang === 'or' ? GALLERY_OR_BY_ID[lightboxItem.id]?.title : undefined) ??
                  lightboxItem.title
                }
                className="w-full max-h-[70vh] object-contain bg-stone-950"
              />
            ) : (
              <SceneIllustration
                variant={mapVariant(lightboxItem.category)}
                className="w-full h-80 object-cover"
              />
            )}
            <div className="p-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-orange-600">
                {catLabel(lightboxItem.category)}
              </span>
              <h3 className="font-display text-xl font-bold text-stone-900 mt-1">
                {(lang === 'or' ? GALLERY_OR_BY_ID[lightboxItem.id]?.title : undefined) ??
                  lightboxItem.title}
              </h3>
              <p className="text-sm text-stone-600 mt-2">
                {(lang === 'or' ? GALLERY_OR_BY_ID[lightboxItem.id]?.caption : undefined) ??
                  lightboxItem.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
