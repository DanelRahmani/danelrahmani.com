// src/images/travel/index.ts
import { StaticImageData } from 'next/image';

import akihabara1 from './Akihabara1.jpg';
import akihabara2 from './Akihabara2.jpg';
import akihabara3 from './Akihabara3.jpg';
import axiomDigitalFounding from './AxiomDigitalFounding.jpg';
import bernAare from './BernAare.jpg';
import bernBundeshaus from './BernBundeshaus.jpg';
import bernBundeshausFront from './BernBundeshausFront.jpg';
import bernHillside from './BernHillside.jpg';
import bernMinster from './BernMinster.jpg';
import cernAntimatterFactory from './CernAntimatterFactory.jpg';
import cernControlPanel from './CernControlPanel.jpg';
import cernDataCentre from './CernDataCentre.jpg';
import cernDetector from './CernDetector.jpg';
import cernIsolde from './CernIsolde.jpg';
import cernLeir from './CernLEIR.jpg';
import cernLhcb from './CernLHCb.jpg';
import genevaAriana from './GenevaAriana.jpg';
import genevaBrunswick from './GenevaBrunswick.jpg';
import genevaFlowerClock from './GenevaFlowerClock.jpg';
import genevaFountain from './GenevaFountain.jpg';
import genevaJetDeau from './GenevaJetDeau.jpg';
import genevaPalaisWilson from './GenevaPalaisWilson.jpg';
import genevaPark from './GenevaPark.jpg';
import genevaScienceMuseum from './GenevaScienceMuseum.jpg';
import ginza1 from './Ginza1.jpg';
import ginza2 from './Ginza2.jpg';
import groningen1 from './Groningen1.jpg';
import ikebukuro1 from './Ikebukuro1.jpg';
import inari1 from './Inari1.jpg';
import metbuilding1 from './MetBuilding1.jpg';
import metbuilding2 from './MetBuilding2.jpg';
import metbuilding3 from './MetBuilding3.jpg';
import osakacastle1 from './OsakaCastle1.jpg';
import osakacastle2 from './OsakaCastle2.jpg';
import randomcat1 from './RandomCat1.jpg';
import randomcat2 from './RandomCat2.jpg';
import skytree1 from './SkyTree1.jpg';
import skytree2 from './SkyTree2.jpg';
import skytree3 from './SkyTree3.jpg';
import skytree4 from './SkyTree4.jpg';
import toji1 from './Toji1.jpg';
import toji2 from './Toji2.jpg';
import tokyoMisc1 from './TokyoMisc1.jpg';
import tokyoMisc2 from './TokyoMisc2.jpg';
import uenoPark from './UenoPark.jpg';
import unAssemblyHall from './UnAssemblyHall.jpg';
import unCouncilRoom from './UnCouncilRoom.jpg';
import unFlags from './UnFlags.jpg';
import unPalaisDesNations from './UnPalaisDesNations.jpg';
import unPalaisEntrance from './UnPalaisEntrance.jpg';
import akihabara4 from './Akihabara4.jpg';
import blueMountains from './BlueMountains.jpg';
import bondiBeach from './BondiBeach.jpg';
import illawarraCoast from './IllawarraCoast.jpg';
import sensojiHozomon from './SensojiHozomon.jpg';
import sensojiNakamise from './SensojiNakamise.jpg';
import sydneyCircularQuay from './SydneyCircularQuay.jpg';
import sydneyHarbour from './SydneyHarbour.jpg';
import sydneyOperaHouse1 from './SydneyOperaHouse1.jpg';
import sydneyOperaHouse2 from './SydneyOperaHouse2.jpg';
import sydneyStMarys from './SydneyStMarys.jpg';
import threeSisters from './ThreeSisters.jpg';
import kabukichoDusk from './KabukichoDusk.jpg';
import kabukichoNight from './KabukichoNight.jpg';
import omoideYokocho from './OmoideYokocho.jpg';
import sensojiMainHall from './SensojiMainHall.jpg';
import shinjukuGodzilla from './ShinjukuGodzilla.jpg';
import shinjukuRain from './ShinjukuRain.jpg';
import tokyoSunset from './TokyoSunset.jpg';
import jinguGaienAvenue from './JinguGaienAvenue.webp';
import jinguGaienBacklit from './JinguGaienBacklit.webp';
import jinguGaienPath from './JinguGaienPath.webp';
import jinguGaienPortrait1 from './JinguGaienPortrait1.webp';
import jinguGaienPortrait2 from './JinguGaienPortrait2.webp';

import mtFujiSunset from './MtFujiSunset.svg';
import melbourneTram from './MelbourneTram.svg';
import xiamenBay from './XiamenBay.svg';
import shibuyaAerial from './ShibuyaAerial.svg';
import parisEiffelTower from './ParisEiffelTower.svg';
import parisArcDeTriomphe from './ParisArcDeTriomphe.svg';
import parisNotreDame from './ParisNotreDame.svg';
import hamburgTower from './HamburgTower.svg';
import groningenSnow from './GroningenSnow.svg';
import melbourneYarra from './MelbourneYarra.svg';

type TravelImage = { img: StaticImageData; title: string; alt: string };

const jinguGaien = 'Jingu Gaien Ginkgo Avenue, Tokyo (Japan)';

/**
 * Photos from Australia and Tokyo, added in November 2026, plus the Jingu
 * Gaien ginkgo photos from December 2026 (WebP, to keep them light). They are woven
 * evenly through the older set below (see `weave`) so the newest trip is
 * spread across the collage instead of sitting in one block. Ordered here so
 * consecutive entries come from different places.
 */
const recentImages: TravelImage[] = [
  {
    img: mtFujiSunset,
    title: 'Mt Fuji, Tokyo (Japan)',
    alt: 'Mt Fuji at sunset over Tokyo, seen from the Skytree',
  },
  {
    img: parisEiffelTower,
    title: 'Eiffel Tower, Paris (France)',
    alt: 'The Eiffel Tower, Paris',
  },
  {
    img: melbourneTram,
    title: 'Melbourne (Australia)',
    alt: 'A City Circle tram in Melbourne',
  },
  {
    img: xiamenBay,
    title: 'Xiamen (China)',
    alt: 'The bay at Xiamen',
  },
  {
    img: shibuyaAerial,
    title: 'Shibuya, Tokyo (Japan)',
    alt: 'Shibuya seen from above',
  },
  {
    img: hamburgTower,
    title: 'Hamburg (Germany)',
    alt: 'The Heinrich Hertz Tower, Hamburg',
  },
  {
    img: parisArcDeTriomphe,
    title: 'Arc de Triomphe, Paris (France)',
    alt: 'The Arc de Triomphe, Paris',
  },
  {
    img: groningenSnow,
    title: 'Groningen (Netherlands)',
    alt: 'A snowy park in Groningen',
  },
  {
    img: melbourneYarra,
    title: 'Melbourne (Australia)',
    alt: 'The Melbourne skyline along the Yarra River',
  },
  {
    img: parisNotreDame,
    title: 'Notre-Dame, Paris (France)',
    alt: 'Notre-Dame, Paris',
  },
  {
    img: omoideYokocho,
    title: 'Omoide Yokocho, Shinjuku, Tokyo (Japan)',
    alt: 'A narrow alley in the rain, hung with red lanterns and autumn maple leaves',
  },
  {
    img: sydneyOperaHouse1,
    title: 'Sydney Opera House (Australia)',
    alt: 'The Sydney Opera House on Bennelong Point, seen from above the harbour',
  },
  {
    img: jinguGaienPortrait1,
    title: jinguGaien,
    alt: 'Standing in a long grey coat beneath a gnarled ginkgo tree in full yellow leaf',
  },
  {
    img: sensojiNakamise,
    title: 'Nakamise-dori, Asakusa, Tokyo (Japan)',
    alt: 'A crowded Nakamise shopping street leading to the Hozomon gate of Senso-ji, framed by red maple leaves',
  },
  {
    img: kabukichoDusk,
    title: 'Kabukicho, Shinjuku, Tokyo (Japan)',
    alt: 'Billboards and neon signs lighting up over Kabukicho at dusk',
  },
  {
    img: threeSisters,
    title: 'Three Sisters, Blue Mountains (Australia)',
    alt: 'The Three Sisters sandstone pillars above the Jamison Valley',
  },
  {
    img: jinguGaienAvenue,
    title: jinguGaien,
    alt: 'Two rows of tall golden ginkgo trees framing a strip of blue sky',
  },
  {
    img: sydneyHarbour,
    title: 'Sydney Harbour (Australia)',
    alt: 'The Opera House, the city skyline and the Harbour Bridge across the water',
  },
  {
    img: sensojiHozomon,
    title: 'Senso-ji, Asakusa, Tokyo (Japan)',
    alt: 'The Hozomon gate and five-storey pagoda of Senso-ji in evening light',
  },
  {
    img: tokyoSunset,
    title: 'Sunset, Tokyo (Japan)',
    alt: 'A pink and violet sunset behind bare trees and power lines on a quiet street',
  },
  {
    img: bondiBeach,
    title: 'Bondi Beach, Sydney (Australia)',
    alt: 'Waves rolling onto Bondi Beach with the northern headland beyond',
  },
  {
    img: jinguGaienBacklit,
    title: jinguGaien,
    alt: 'Sunlight shining through the yellow canopy of a ginkgo tree',
  },
  {
    img: shinjukuGodzilla,
    title: 'Godzilla, Shinjuku, Tokyo (Japan)',
    alt: 'The Godzilla head peering over a rooftop in Kabukicho',
  },
  {
    img: sydneyStMarys,
    title: "St Mary's Cathedral, Sydney (Australia)",
    alt: "The twin sandstone spires of St Mary's Cathedral under a grey sky",
  },
  {
    img: akihabara4,
    title: 'Akihabara, Tokyo (Japan)',
    alt: 'Rooftop view over the signs and towers of Akihabara',
  },
  {
    img: jinguGaienPortrait2,
    title: jinguGaien,
    alt: 'Standing in a grey overcoat against a clear blue sky, with ginkgo trees on either side',
  },
  {
    img: sensojiMainHall,
    title: 'Senso-ji Main Hall, Asakusa, Tokyo (Japan)',
    alt: 'The red main hall of Senso-ji glowing in low evening sun',
  },
  {
    img: illawarraCoast,
    title: 'Illawarra Coast (Australia)',
    alt: 'A grassy clifftop looking south along the coast under heavy cloud',
  },
  {
    img: jinguGaienPath,
    title: jinguGaien,
    alt: 'Crowds walking under a tunnel of ginkgo trees on a path carpeted with fallen yellow leaves',
  },
  {
    img: sydneyOperaHouse2,
    title: 'Sydney Opera House (Australia)',
    alt: 'The tiled sails of the Sydney Opera House from the forecourt',
  },
  {
    img: shinjukuRain,
    title: 'Shinjuku in the Rain, Tokyo (Japan)',
    alt: 'A wet Shinjuku street at dusk, neon signs reflected on the pavement',
  },
  {
    img: blueMountains,
    title: 'Blue Mountains (Australia)',
    alt: 'Forested ridges and sandstone cliffs across the Jamison Valley',
  },
  {
    img: kabukichoNight,
    title: 'Kabukicho at Night, Tokyo (Japan)',
    alt: 'Giant illustrated billboards and red neon above a crowded crossing in Kabukicho',
  },
  {
    img: sydneyCircularQuay,
    title: 'Circular Quay, Sydney (Australia)',
    alt: 'Ferries docked at Circular Quay beneath the city towers',
  },
];

/** Spreads `added` evenly through `base`, keeping both in their own order. */
const weave = (base: TravelImage[], added: TravelImage[]): TravelImage[] => {
  const result = [...base];
  const step = (base.length + added.length) / added.length;
  added.forEach((item, index) => {
    result.splice(Math.min(result.length, Math.round(index * step) + 1), 0, item);
  });
  return result;
};

const earlierImages: TravelImage[] = [
  { img: skytree1, title: 'Tokyo Skytree (Japan)', alt: 'The Tokyo Skytree tower' },
  {
    img: unFlags,
    title: 'Palais des Nations, Geneva (Switzerland)',
    alt: 'Member-state flags lining the approach to the United Nations Palais des Nations',
  },
  {
    img: inari1,
    title: 'Fushimi Inari, Kyoto (Japan)',
    alt: 'Rows of vermilion torii gates at Fushimi Inari Taisha, Kyoto',
  },
  {
    img: cernLhcb,
    title: 'LHCb, CERN (Switzerland)',
    alt: 'The red LHCb detector in its underground cavern at CERN',
  },
  { img: akihabara1, title: 'Akihabara, Tokyo (Japan)', alt: 'Street scene in Akihabara, Tokyo' },
  {
    img: bernMinster,
    title: 'Bern (Switzerland)',
    alt: 'The spire of the Bern Minster rising over the old town rooftops',
  },
  {
    img: genevaJetDeau,
    title: 'Jet d’Eau, Geneva (Switzerland)',
    alt: 'The Jet d’Eau fountain on Lake Geneva',
  },
  { img: osakacastle1, title: 'Osaka Castle (Japan)', alt: 'The grounds of Osaka Castle' },
  {
    img: cernControlPanel,
    title: 'LHCb Control Room, CERN (Switzerland)',
    alt: 'The emergency panel in the LHCb control room at CERN',
  },
  { img: randomcat1, title: 'A Cat', alt: 'A cat photographed on a walk' },
  {
    img: unAssemblyHall,
    title: 'Assembly Hall, Geneva (Switzerland)',
    alt: 'Seated at the rostrum of an assembly hall beneath the United Nations emblem',
  },
  { img: groningen1, title: 'Groningen (Netherlands)', alt: 'A view of Groningen' },
  {
    img: cernDataCentre,
    title: 'Data Centre, CERN (Switzerland)',
    alt: 'Rows of server racks in the CERN data centre',
  },
  {
    img: metbuilding1,
    title: 'Metropolitan Government Building, Tokyo (Japan)',
    alt: 'The Tokyo Metropolitan Government Building',
  },
  {
    img: genevaBrunswick,
    title: 'Brunswick Monument, Geneva (Switzerland)',
    alt: 'The neo-Gothic Brunswick Monument beside Lake Geneva',
  },
  { img: toji1, title: 'Toji Temple, Kyoto (Japan)', alt: 'The pagoda at Toji Temple, Kyoto' },
  {
    img: bernBundeshaus,
    title: 'Bundeshaus, Bern (Switzerland)',
    alt: 'The Swiss Federal Palace seen across its empty square',
  },
  {
    img: cernLeir,
    title: 'LEIR, CERN (Switzerland)',
    alt: 'The Low Energy Ion Ring accelerator hall at CERN',
  },
  { img: ginza1, title: 'Ginza, Tokyo (Japan)', alt: 'The Ginza shopping district, Tokyo' },
  {
    img: axiomDigitalFounding,
    title: 'Registering Axiom Digital (Netherlands)',
    alt: 'Holding the welcome pack after registering Axiom Digital at the Chamber of Commerce',
  },
  {
    img: genevaAriana,
    title: 'Musée Ariana, Geneva (Switzerland)',
    alt: 'The Musée Ariana behind its fountain in Geneva',
  },
  { img: skytree2, title: 'Tokyo Skytree (Japan)', alt: 'The Tokyo Skytree at dusk' },
  {
    img: unPalaisDesNations,
    title: 'Palais des Nations, Geneva (Switzerland)',
    alt: 'The long facade of the Palais des Nations',
  },
  {
    img: cernAntimatterFactory,
    title: 'Antimatter Factory, CERN (Switzerland)',
    alt: 'Experiments and beamlines in the Antimatter Factory at CERN',
  },
  { img: uenoPark, title: 'Ueno Park, Tokyo (Japan)', alt: 'Ueno Park in Tokyo' },
  {
    img: genevaFountain,
    title: 'Geneva (Switzerland)',
    alt: 'An ornate bronze fountain running in a Geneva park',
  },
  { img: randomcat2, title: 'A Cat', alt: 'Another cat photographed on a walk' },
  {
    img: bernAare,
    title: 'The Aare, Bern (Switzerland)',
    alt: 'The Aare winding below the rooftops of Bern',
  },
  { img: akihabara2, title: 'Akihabara, Tokyo (Japan)', alt: 'Akihabara at night, Tokyo' },
  {
    img: cernIsolde,
    title: 'ISOLDE, CERN (Switzerland)',
    alt: 'Beamline equipment at the ISOLDE facility, CERN',
  },
  {
    img: genevaFlowerClock,
    title: 'Flower Clock, Geneva (Switzerland)',
    alt: 'The Horloge Fleurie, a working clock planted in flowers, Geneva',
  },
  { img: osakacastle2, title: 'Osaka Castle (Japan)', alt: 'The main tower of Osaka Castle' },
  {
    img: unCouncilRoom,
    title: 'Palais des Nations, Geneva (Switzerland)',
    alt: 'A panelled council room with tall windows inside the Palais des Nations',
  },
  { img: ikebukuro1, title: 'Ikebukuro, Tokyo (Japan)', alt: 'The Ikebukuro area of Tokyo' },
  {
    img: bernBundeshausFront,
    title: 'Bundeshaus, Bern (Switzerland)',
    alt: 'The dome of the Swiss Federal Palace from the square below',
  },
  {
    img: cernDetector,
    title: 'A Detector, CERN (Switzerland)',
    alt: 'A cylindrical particle detector on display at CERN',
  },
  { img: toji2, title: 'Toji Temple, Kyoto (Japan)', alt: 'The grounds of Toji Temple, Kyoto' },
  {
    img: genevaPark,
    title: 'Geneva (Switzerland)',
    alt: 'Flower beds and lawns in a park in Geneva',
  },
  {
    img: metbuilding2,
    title: 'Metropolitan Government Building, Tokyo (Japan)',
    alt: 'The Tokyo skyline seen from the Metropolitan Government Building',
  },
  {
    img: unPalaisEntrance,
    title: 'Palais des Nations, Geneva (Switzerland)',
    alt: 'The colonnaded entrance to the Palais des Nations',
  },
  { img: skytree3, title: 'Tokyo Skytree (Japan)', alt: 'The Tokyo Skytree seen from a distance' },
  {
    img: genevaScienceMuseum,
    title: 'Museum of the History of Science, Geneva (Switzerland)',
    alt: 'The villa housing the Museum of the History of Science, Geneva',
  },
  { img: tokyoMisc1, title: 'Tokyo (Japan)', alt: 'A street scene in Tokyo' },
  {
    img: bernHillside,
    title: 'Bern (Switzerland)',
    alt: 'A church on a wooded hillside outside Bern',
  },
  { img: ginza2, title: 'Ginza, Tokyo (Japan)', alt: 'Streets and storefronts in Ginza, Tokyo' },
  {
    img: genevaPalaisWilson,
    title: 'Palais Wilson, Geneva (Switzerland)',
    alt: 'The Palais Wilson on the Geneva lakefront',
  },
  { img: akihabara3, title: 'Akihabara, Tokyo (Japan)', alt: 'Shops and signs in Akihabara, Tokyo' },
  {
    img: metbuilding3,
    title: 'Metropolitan Government Building, Tokyo (Japan)',
    alt: 'The observation deck of the Tokyo Metropolitan Government Building',
  },
  { img: skytree4, title: 'Tokyo Skytree (Japan)', alt: 'The Tokyo Skytree lit up at night' },
  { img: tokyoMisc2, title: 'Tokyo (Japan)', alt: 'Another scene in Tokyo' },
];

/**
 * Every photo, shown in full on /images. Ordered so neighbouring photos come from different
 * places, since the collage is read as one field rather than in runs.
 */
export const travelImages: TravelImage[] = weave(earlierImages, recentImages);

/**
 * The homepage strip crops each photo into a tall 9:10 card, which butchers a landscape shot.
 * These are the upright ones, picked to span the places rather than dwell on one — the wide
 * photographs live on /images, where nothing is cropped.
 */
export const homeImages = [
  travelImages.find((i) => i.img === skytree1)!,
  travelImages.find((i) => i.img === omoideYokocho)!,
  travelImages.find((i) => i.img === sydneyStMarys)!,
  travelImages.find((i) => i.img === unFlags)!,
  travelImages.find((i) => i.img === sensojiNakamise)!,
  travelImages.find((i) => i.img === inari1)!,
  travelImages.find((i) => i.img === bernMinster)!,
  travelImages.find((i) => i.img === akihabara1)!,
  travelImages.find((i) => i.img === cernControlPanel)!,
  travelImages.find((i) => i.img === osakacastle1)!,
  travelImages.find((i) => i.img === genevaFountain)!,
  travelImages.find((i) => i.img === axiomDigitalFounding)!,
  travelImages.find((i) => i.img === randomcat1)!,
  travelImages.find((i) => i.img === groningen1)!,
  travelImages.find((i) => i.img === genevaBrunswick)!,
];

/**
 * A stable, readable id for a photo, used in share links like
 * `/images?photo=jingu-gaien-avenue`. It comes from the source file name
 * (`JinguGaienAvenue.webp`), which Next.js keeps in the bundled path ahead of
 * the content hash, so it stays the same when the image is recompressed.
 */
export const photoSlug = (photo: { img: StaticImageData }): string => {
  const file = photo.img.src.split('/').pop() ?? '';
  const name = file.split('.')[0];
  return name
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/([A-Za-z])([0-9])/g, '$1-$2')
    .toLowerCase();
};

/** The shareable address of one photo on the Images page. */
export const photoUrl = (photo: { img: StaticImageData }): string => {
  const origin =
    typeof window !== 'undefined' ? window.location.origin : (process.env.NEXT_PUBLIC_URL ?? '');
  return `${origin}/images?photo=${photoSlug(photo)}`;
};
