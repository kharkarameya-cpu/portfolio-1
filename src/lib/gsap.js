// Single central GSAP plugin registry for The Print Studio.
// Only GSAP controls transform/clip/draw/morph reveals (no mixing with Motion).
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { Flip } from 'gsap/Flip';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(
  ScrollTrigger,
  SplitText,
  Flip,
  ScrambleTextPlugin,
  DrawSVGPlugin,
  MorphSVGPlugin,
  useGSAP,
);

export {
  gsap,
  ScrollTrigger,
  SplitText,
  Flip,
  ScrambleTextPlugin,
  DrawSVGPlugin,
  MorphSVGPlugin,
  useGSAP,
};
