# Jazz UI Kit — Assets

Wallpaper backgrounds for heroes and glass scenes. All four are original
AI-generated artwork created for this kit (2048×1152 WebP), copied here with
friendly names from the liquid-glass UI asset set. No external images, no
hotlinking — everything ships locally.

## Wallpapers (`wallpapers/`)

| File | Scene | Good for |
|---|---|---|
| `classical-painting.webp` | Classical oil-painting landscape — golden-hour valley, river, hill town (922 KB) | Default hero background (used in `../demo/index.html`); warm, premium, readable under glass |
| `warm-classical.webp` | Warm liquid-glass marble — amber gold, ruby red, teal waves on deep navy (726 KB) | Warm accent sites, amber/ruby gem themes |
| `dubai-night.webp` | Dubai skyline at night with liquid-glass waves (578 KB) | Dubai / travel / night themes, sapphire gem |
| `marble-glass.webp` | Multicolour marble-glass swirl — emerald, violet, coral, gold (725 KB) | Colourful dashboards, emerald/amethyst gem themes |

## Usage

```css
.hero {
  background: url("assets/wallpapers/classical-painting.webp") center / cover no-repeat;
}
```

Rules that keep text readable (see the kit's opacity ladder):

- Text never sits directly on the wallpaper — put it on a Card or Reading
  glass tier above the scene.
- Keep **one accent (gem) per site** and pick the wallpaper that matches it.
- Wallpapers are decorative: mark them `aria-hidden` / empty `alt` when used
  as `<img>`, and never bake text into them.
- On slow connections, pair with a solid `--lg-solid` background colour so
  the page is readable before the image loads.

## License

Original artwork generated for Jazz UI Kit; use freely within projects built
on this kit (MIT, same terms as `../icons/README.md`). Do not redistribute
the wallpapers as a standalone stock pack.
