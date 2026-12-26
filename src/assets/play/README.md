# Play page images

Place images in the matching section/subsection folders:

```text
src/assets/play/
  fiber-arts/
    knitting/
    crocheting/
    sewing/
  physical-art/
    ceramics/
    crafts/
    murals-paintings/
  media/
    photography/
    poetry/
    books/
    music/
  food/
    matcha-coffee/
    baking/
```

Use lowercase folder names and hyphens instead of spaces. Name files by
subcategory and a three-digit number, for example `knitting-001.jpg`.
Supported formats are JPG, JPEG, PNG, WebP, and AVIF. File extensions may
be uppercase or lowercase.

Vite discovers files in these folders automatically. Subfolders determine
where an image appears, and numeric names determine their display order.
