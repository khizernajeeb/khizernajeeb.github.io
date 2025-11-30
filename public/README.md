# Public Assets Folder

## How to Add Your Profile Image

1. **Save your profile photo** as `profile.jpg` in this folder (`/public/profile.jpg`)
2. The image will automatically appear in:
   - Main portfolio (if you add it to the Navbar)
   - Sample3 page with all variants

## Supported Formats

- JPEG/JPG (recommended as `profile.jpg`)
- PNG (can name as `profile.png` but update the image paths)
- WebP

## Current Setup

The portfolio is configured to use `/profile.jpg` which maps to this file:

```
/public/profile.jpg
```

## Steps to Add Your Image:

### Option 1: Drag & Drop (Easiest)

1. Open this folder in Finder: `/Users/khizernajeeb/Projects/portfolio/public/`
2. Drag your photo here
3. Rename it to `profile.jpg`

### Option 2: Command Line

```bash
# Navigate to the public folder
cd /Users/khizernajeeb/Projects/portfolio/public/

# Copy your image here and rename it
cp ~/path/to/your/image.jpg profile.jpg
```

Once added, refresh your browser to see the image!
