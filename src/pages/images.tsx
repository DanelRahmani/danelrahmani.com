import { AnimatePresence } from 'framer-motion';
import { NextSeo } from 'next-seo';
import Image from 'next/image';
import { useRouter } from 'next/router';
import { useEffect, useRef, useState } from 'react';

import { Lightbox, photoPill } from '../components/Lightbox';
import { PageLayout } from '../components/PageLayout';
import { photoSlug, photoUrl, travelImages } from '../images/travel';
import { buildOpenGraphUrl } from '../lib/og';

const seoTitle = 'Images';
const seoDescription = 'Photos from Japan, Australia, Switzerland and closer to home.';

export default function Images() {
  const router = useRouter();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  // Set while a linked photo is about to open, so the address is not cleared in between.
  const opening = useRef(false);

  // A link like /images?photo=jingu-gaien-avenue opens that photo straight away.
  useEffect(() => {
    if (!router.isReady) return;
    const wanted = router.query.photo;
    if (typeof wanted !== 'string') return;
    const index = travelImages.findIndex((photo) => photoSlug(photo) === wanted);
    if (index !== -1) {
      opening.current = true;
      setOpenIndex(index);
    }
    // Only on arrival: afterwards the open photo drives the address, not the reverse.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router.isReady]);

  // Keep the address in step with the open photo, so it can be copied from the
  // browser bar too. Replacing (not pushing) keeps Back leaving the page.
  useEffect(() => {
    if (!router.isReady) return;
    if (opening.current) {
      if (openIndex === null) return;
      opening.current = false;
    }
    const slug = openIndex === null ? undefined : photoSlug(travelImages[openIndex]);
    if (router.query.photo === slug) return;
    const query = slug ? { photo: slug } : {};
    router.replace({ pathname: router.pathname, query }, undefined, {
      shallow: true,
      scroll: false,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openIndex, router.isReady]);

  return (
    <>
      <NextSeo
        title={seoTitle}
        description={seoDescription}
        canonical={`${process.env.NEXT_PUBLIC_URL}/images`}
        openGraph={{
          images: [{ url: buildOpenGraphUrl({ title: seoTitle, description: seoDescription }) }],
        }}
      />
      <PageLayout
        title="Images"
        intro="Photos I have taken along the way: Tokyo, Kyoto and Osaka, Sydney and the Blue Mountains, CERN, Geneva and Bern, and the occasional cat. Click any of them to see it larger."
      >
        {/* A columns masonry: every photo keeps its own aspect ratio, so the wide shots and the
            upright ones both appear whole rather than cropped to a common shape. */}
        <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
          {travelImages.map(({ img, title, alt }, index) => (
            <figure key={img.src} className="mb-5 break-inside-avoid">
              <button
                type="button"
                onClick={() => setOpenIndex(index)}
                aria-label={`View ${title} larger`}
                className="group relative block w-full overflow-hidden rounded-2xl bg-zinc-100 ring-1 ring-zinc-900/5 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:bg-zinc-800 dark:ring-white/10"
              >
                <Image
                  src={img}
                  alt={alt}
                  placeholder="blur"
                  sizes="(min-width: 1024px) 21rem, (min-width: 640px) 45vw, 90vw"
                  className="h-auto w-full transition duration-300 motion-safe:group-hover:scale-[1.03]"
                />
                <span
                  className={`pointer-events-none absolute bottom-3 left-3 right-3 w-fit max-w-[calc(100%-1.5rem)] truncate text-left ${photoPill}`}
                >
                  {title}
                </span>
              </button>
            </figure>
          ))}
        </div>
      </PageLayout>

      <AnimatePresence>
        {openIndex !== null && (
          <Lightbox
            photos={travelImages}
            index={openIndex}
            onClose={() => setOpenIndex(null)}
            onNavigate={setOpenIndex}
            shareUrl={photoUrl}
          />
        )}
      </AnimatePresence>
    </>
  );
}
