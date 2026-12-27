import sableNoirImg from '../assets/images/sable-noir.webp';
import roseSombreImg from '../assets/images/rose-sombre.webp';
import vetiverDorImg from '../assets/images/vetiver-dor.webp';
import irisCendreImg from '../assets/images/iris-cendre.webp';
import oudVeloursImg from '../assets/images/oud-velours.webp';
import stoneTexture from '../assets/images/stone.webp';

// Single source of truth: brand + every perfume.
// used for hover zones and the preview zoom crop.
export const brand = {
  name: 'VELMARA',
  tagline: 'Maison de Parfum',
  collection: 'The Obsidian Hours',
  stoneTexture,
  collectionNote: 'Five extraits de parfum, 100 ml, composed for the dark hours.',
};

export const perfumes = [
  {
    id: 'sable-noir',
    image: sableNoirImg,
    name: 'Sable Noir',
    family: 'Amber · Spice',
    notes: { top: 'Black pepper, cardamom', heart: 'Smoked amber', base: 'Ebony wood, leather' },
    description: 'Warm sand after sunset — spice settling into dark amber.',
    price: 240,
    size: '100 ml',
    concentration: 'Extrait de Parfum',
    glow: '#e0a458',
  },
  {
    id: 'rose-sombre',
    image: roseSombreImg,
    name: 'Rose Sombre',
    family: 'Floral · Dark',
    notes: { top: 'Lychee, pink pepper', heart: 'Damask rose', base: 'Patchouli, incense' },
    description: 'A rose seen by candlelight, never by day.',
    price: 230,
    size: '100 ml',
    concentration: 'Extrait de Parfum',
    glow: '#e8a7b8',
  },
  {
    id: 'vetiver-dor',
    image: vetiverDorImg,
    name: "Vétiver d'Or",
    family: 'Green · Earthy',
    notes: { top: 'Bergamot, grapefruit', heart: 'Haitian vetiver', base: 'Cedar, ambergris' },
    description: 'Golden grass after rain — green, dry, luminous.',
    price: 215,
    size: '100 ml',
    concentration: 'Extrait de Parfum',
    glow: '#a8c3a0',
  },
  {
    id: 'iris-cendre',
    image: irisCendreImg,
    name: 'Iris Cendré',
    family: 'Powdery · Floral',
    notes: { top: 'Sea salt, violet leaf', heart: 'Blue iris, lavender', base: 'Cedar, ambergris' },
    description: 'Deep water and salt air. Blue iris over cedar, clear as a night at sea.',
    price: 225,
    size: '100 ml',
    concentration: 'Extrait de Parfum',
    glow: '#7d9fe8',
  },
  {
    id: 'oud-velours',
    image: oudVeloursImg,
    name: 'Oud Velours',
    family: 'Woody · Oud',
    notes: { top: 'Saffron', heart: 'Laos oud, rose absolute', base: 'Benzoin, dark vanilla' },
    description: 'Oud wrapped in velvet — deep, slow, unmistakable.',
    price: 290,
    size: '100 ml',
    concentration: 'Extrait de Parfum',
    glow: '#d65a6d',
  },
];
