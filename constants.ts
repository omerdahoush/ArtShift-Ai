import { ArtStyle } from "./types";

export const ART_STYLES: ArtStyle[] = [
  {
    id: 'oil_painting',
    name: 'Oil Painting',
    description: 'Rich textures, visible brushstrokes, and vibrant color blending typical of classical oil paintings.',
    promptModifier: 'Use thick impasto brushstrokes, rich oil textures, deep shadows, and classical lighting reminiscent of Impressionist or Renaissance oil paintings.',
    previewColor: 'from-amber-700 to-orange-900',
    iconName: 'Palette'
  },
  {
    id: 'van_gogh',
    name: 'Van Gogh',
    description: 'Swirling clouds, vibrant yellows and blues, and expressive brushwork inspired by Starry Night.',
    promptModifier: 'Transform into a post-impressionist painting in the style of Vincent van Gogh. Use swirling clouds, thick expressive impasto brushstrokes, vibrant blues and yellows, and emotional texture similar to The Starry Night.',
    previewColor: 'from-blue-600 to-yellow-400',
    iconName: 'Wind'
  },
  {
    id: 'roman_mosaic',
    name: 'Roman Mosaic',
    description: 'Ancient aesthetic constructed from small stone tesserae tiles with earthy tones.',
    promptModifier: 'Render as an ancient Roman mosaic. Create the image using small tessellated stone tiles (tesserae), earthy tones (terracotta, ochre, olive), and visible grout lines.',
    previewColor: 'from-orange-700 to-stone-600',
    iconName: 'Landmark'
  },
  {
    id: 'watercolor',
    name: 'Watercolor',
    description: 'Soft, fluid, translucent colors with paper texture and organic bleeds.',
    promptModifier: 'Create a soft watercolor painting style with fluid wet-on-wet techniques, translucent layers, paper texture visibility, and gentle color gradients.',
    previewColor: 'from-blue-400 to-cyan-200',
    iconName: 'Droplets'
  },
  {
    id: 'surrealism',
    name: 'Surrealism',
    description: 'Dream-like logic, bizarre juxtapositions, and hyper-realistic rendering of impossible scenes.',
    promptModifier: 'Apply a Salvador Dali-esque surrealist style. Melt shapes slightly, add dream-like atmosphere, strange lighting, and hyper-realistic details in an impossible arrangement.',
    previewColor: 'from-purple-600 to-indigo-900',
    iconName: 'Eye'
  },
  {
    id: 'cyberpunk',
    name: 'Cyberpunk',
    description: 'High contrast, neon lights, futuristic tech elements, and dark gritty atmosphere.',
    promptModifier: 'Render in a cyberpunk style with neon cyan and magenta lighting, dark rainy atmosphere, futuristic technological overlays, and high contrast.',
    previewColor: 'from-pink-500 to-purple-900',
    iconName: 'Cpu'
  },
  {
    id: 'ukiyo_e',
    name: 'Ukiyo-e',
    description: 'Traditional Japanese woodblock print style with flat colors and bold outlines.',
    promptModifier: 'Imitate the Japanese Ukiyo-e woodblock print style. Use flat colors, bold outlines, traditional patterns, and a limited color palette similar to Hokusai.',
    previewColor: 'from-red-700 to-orange-200',
    iconName: 'Mountain'
  },
  {
    id: 'pop_art',
    name: 'Pop Art',
    description: 'Bold, flat colors, thick outlines, and halftone patterns inspired by comic strips.',
    promptModifier: 'Convert to a Pop Art style masterpiece. Use bold, saturated flat colors, thick black outlines, high contrast, and halftone dot patterns inspired by Roy Lichtenstein and Andy Warhol.',
    previewColor: 'from-yellow-400 to-pink-500',
    iconName: 'Zap'
  },
  {
    id: 'pencil_sketch',
    name: 'Pencil Sketch',
    description: 'Monochrome graphite shading, cross-hatching, and rough paper texture.',
    promptModifier: 'Convert to a detailed graphite pencil sketch. Use cross-hatching for shading, rough sketch lines, monochrome grey tones, and white paper background.',
    previewColor: 'from-gray-400 to-gray-700',
    iconName: 'PenTool'
  },
  {
    id: 'anime',
    name: 'Anime/Manga',
    description: 'Vibrant colors, cel-shading, and stylized character features.',
    promptModifier: 'Transform into a high-quality anime style. Use cel-shading, vibrant colors, clean lines, and stylized features typical of modern anime movies.',
    previewColor: 'from-pink-400 to-rose-500',
    iconName: 'Sparkles'
  },
  {
    id: 'stained_glass',
    name: 'Stained Glass',
    description: 'Fragmented geometric shapes with bold black lead lines and glowing light.',
    promptModifier: 'Render as a stained glass window. Use fragmented geometric shapes of vibrant glowing glass separated by thick black lead lines.',
    previewColor: 'from-emerald-600 to-yellow-500',
    iconName: 'Grid'
  },
  {
    id: 'claymation',
    name: 'Claymation',
    description: 'Stop-motion aesthetic with soft plasticine textures and studio lighting.',
    promptModifier: 'Transform into a stop-motion claymation style. Render subjects as if made of plasticine clay with soft rounded edges, visible fingerprints, and miniature studio lighting.',
    previewColor: 'from-orange-400 to-green-500',
    iconName: 'Shapes'
  },
];