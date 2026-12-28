// Photos in the "Our Favorite Places" section, in display order.
// Add `href` to make a photo open a website instead of a larger version.
import type { ImageMetadata } from "astro";

import antelopeCanyon from "../assets/places/antelope-canyon.jpg";
import cancun from "../assets/places/cancun.jpg";
import caribbean from "../assets/places/caribbean.jpg";
import cliffsOfMoher from "../assets/places/cliffs-of-moher.jpg";
import iceland from "../assets/places/iceland.jpg";
import italy from "../assets/places/italy.jpg";
import kyoto from "../assets/places/kyoto.jpg";
import paris from "../assets/places/paris.jpg";
import sydney from "../assets/places/sydney.jpg";

interface Place {
  name: string;
  photo: ImageMetadata;
  href?: string;
}

export const places: Place[] = [
  { name: "Iceland", photo: iceland },
  { name: "Italy", photo: italy },
  { name: "Cancun, Mexico", photo: cancun },
  { name: "Paris, France", photo: paris },
  { name: "Sydney", photo: sydney },
  {
    name: "Caribbean",
    photo: caribbean,
    href: "https://www.sandals.com/?referral=147912",
  },
  { name: "Antelope Canyon", photo: antelopeCanyon },
  { name: "Ireland - Cliffs of Moher", photo: cliffsOfMoher },
  { name: "Kyoto, Japan", photo: kyoto },
];
