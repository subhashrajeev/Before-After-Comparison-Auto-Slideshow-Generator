# Before/After Comparison & Slideshow Generator

A powerful web application for creating stunning before/after image comparisons and animated videos with professional watermarks, text overlays, and Instagram-ready export options.

![Demo](https://img.shields.io/badge/Demo-Live-brightgreen)
![Next.js](https://img.shields.io/badge/Next.js-15.0-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-38bdf8)

## Features

### Interactive Comparison Slider
- Drag-and-drop slider to compare before and after images
- Smooth, responsive interaction on both desktop and mobile
- Real-time visual comparison

### Video Generation
- Generate high-quality MP4 videos with smooth fade transitions
- Powered by FFmpeg.wasm for client-side video processing
- Customizable duration (5-15 seconds)
- Adjustable frame rate (24, 30, or 60 FPS)
- No server-side processing required

### Instagram-Ready Exports
- **Square (1:1)**: 1080x1080px - Perfect for Instagram feed
- **Portrait (4:5)**: 1080x1350px - Optimized for Instagram posts
- **Landscape (16:9)**: 1080x608px - Great for landscape content

### Customization Options
- **Logo Watermark**: Add your brand logo with transparency support
- **Text Overlay**: Include project names or descriptions (up to 50 characters)
- **Background Audio**: Add custom music to your videos
- **Fade Transitions**: Professional-looking fade effects between images

## Tech Stack

- **Next.js 15.0** - React framework with App Router
- **TypeScript** - Type-safe development
- **TailwindCSS** - Utility-first CSS framework
- **FFmpeg.wasm** - Client-side video processing
- **HTML5 Canvas** - Image manipulation and rendering

## Getting Started

### Prerequisites

- Node.js 18.0 or higher
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Before-After-Comparison-Auto-Slideshow-Generator
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:3000
```

### Building for Production

```bash
npm run build
npm start
```

## Usage Guide

### 1. Upload Images

**Before Image**: Upload the "before" state of your comparison
- Click the upload area or drag and drop your image
- Supported formats: PNG, JPG, GIF
- Maximum file size: 10MB

**After Image**: Upload the "after" state of your comparison
- Same upload process as before image
- Images will be automatically resized to fit the selected preset

### 2. Interactive Preview

Once both images are uploaded, an interactive comparison slider appears:
- Drag the slider left or right to compare images
- The slider shows "Before" label on the left side
- "After" label appears on the right side

### 3. Customize Your Export

**Instagram Preset**:
- Choose between Square (1:1), Portrait (4:5), or Landscape (16:9)
- Each preset shows the exact dimensions and aspect ratio

**Text Overlay** (Optional):
- Add project name or description
- Maximum 50 characters
- Appears at the bottom center of the video
- White text with black outline for visibility

**Logo/Watermark** (Optional):
- Upload your brand logo (PNG with transparency recommended)
- Appears in the bottom-right corner with 70% opacity
- Automatically scaled to fit

**Background Audio** (Optional):
- Upload MP3 or other audio files
- Audio will be mixed with the video
- Trimmed to match video duration

### 4. Export Settings

**Duration**:
- Adjust from 5 to 15 seconds
- Longer duration = more time showing each image

**FPS (Frames Per Second)**:
- 24 FPS: Cinematic look, smaller file size
- 30 FPS: Standard video (recommended)
- 60 FPS: Smooth motion, larger file size

### 5. Generate & Download

1. Click "Export as MP4 Video"
2. Wait for the generation process (may take 1-2 minutes)
3. Progress bar shows current status
4. Video automatically downloads when complete

## Video Timeline

The generated video follows this timeline:
- **0-40%**: Display "before" image
- **40-50%**: Smooth fade transition from before to after
- **50-90%**: Display "after" image
- **90-100%**: Fade back to before (creates loop effect)

## Project Structure

```
Before-After-Comparison-Auto-Slideshow-Generator/
├── app/
│   ├── globals.css          # Global styles and Tailwind imports
│   ├── layout.tsx            # Root layout component
│   └── page.tsx              # Main application page
├── components/
│   ├── ImageUploader.tsx     # Image upload component
│   ├── InteractiveSlider.tsx # Before/after slider component
│   ├── PresetSelector.tsx    # Instagram preset selector
│   └── ExportPanel.tsx       # Export settings and generation
├── lib/
│   ├── canvasUtils.ts        # Canvas manipulation utilities
│   ├── gifGenerator.ts       # GIF generation (placeholder)
│   └── videoGenerator.ts     # Video generation with FFmpeg
├── public/
│   └── sample-images/        # Sample images for testing
├── next.config.js            # Next.js configuration
├── tailwind.config.ts        # Tailwind CSS configuration
├── tsconfig.json             # TypeScript configuration
└── package.json              # Project dependencies
```

## Key Components

### ImageUploader
Handles image file selection with drag-and-drop support and preview display.

### InteractiveSlider
Implements the before/after comparison slider with mouse and touch support.

### PresetSelector
Provides Instagram format presets with visual previews.

### ExportPanel
Manages export settings, video generation, and download functionality.

## Utility Functions

### canvasUtils.ts
- `loadImage()` - Load images from File or URL
- `resizeImage()` - Maintain aspect ratio while resizing
- `getInstagramDimensions()` - Get dimensions for presets
- `drawImageWithOverlays()` - Render image with watermark and text
- `drawFadeTransition()` - Create fade effect between images
- `canvasToBlob()` - Convert canvas to downloadable blob
- `downloadBlob()` - Trigger file download

### videoGenerator.ts
- `loadFFmpeg()` - Initialize FFmpeg.wasm
- `generateVideo()` - Create MP4 from images
- `generateVideoWithAudio()` - Add audio track to video

## Performance Considerations

### FFmpeg.wasm Loading
- FFmpeg loads on first use (not on page load)
- Initial load may take 10-20 seconds
- Subsequent uses are faster (cached)

### Video Generation Time
Factors affecting generation time:
- **Duration**: Longer videos take more time
- **FPS**: Higher frame rates require more frames
- **Preset**: Larger dimensions take longer to process
- **Browser**: Modern browsers perform better

Typical generation times:
- 5s video at 30 FPS: ~30-45 seconds
- 10s video at 30 FPS: ~60-90 seconds
- 15s video at 60 FPS: ~2-3 minutes

### Memory Usage
- Large images are automatically resized
- Canvas operations are optimized
- Temporary files cleaned up after export

## Browser Compatibility

Tested and working on:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

**Note**: FFmpeg.wasm requires SharedArrayBuffer support, which needs these HTTP headers:
- `Cross-Origin-Opener-Policy: same-origin`
- `Cross-Origin-Embedder-Policy: require-corp`

These headers are configured in `next.config.js`.

## Troubleshooting

### Video generation fails
- **Issue**: SharedArrayBuffer not available
- **Solution**: Ensure you're running on localhost or HTTPS
- **Alternative**: Check browser console for CORS errors

### Images not loading
- **Issue**: File too large or unsupported format
- **Solution**: Use images under 10MB in PNG/JPG format

### Slow generation
- **Issue**: High FPS or long duration
- **Solution**: Reduce FPS to 24 or decrease duration

### Audio not working
- **Issue**: Audio codec not supported
- **Solution**: Use MP3 format for best compatibility

## Sample Workflow

1. **Prepare Your Images**
   - Take before and after photos
   - Ensure good lighting and similar framing
   - Export as JPG or PNG

2. **Upload to Generator**
   - Upload both images
   - Preview using interactive slider
   - Verify images look correct

3. **Customize**
   - Select Instagram preset (Square recommended)
   - Add your brand logo
   - Include project name as text overlay
   - (Optional) Add background music

4. **Configure Export**
   - Set duration to 10 seconds
   - Choose 30 FPS for best balance
   - Review export details

5. **Generate & Download**
   - Click export button
   - Wait for progress bar to complete
   - Video downloads automatically

6. **Share on Instagram**
   - Upload to Instagram as post or reel
   - Video is already optimized for the platform
   - Add captions and hashtags

## Advanced Features

### Custom Watermark Positioning
Edit `lib/canvasUtils.ts` to customize watermark position:
```typescript
// Current: bottom-right
// Change to bottom-left:
ctx.drawImage(
  watermark,
  padding, // instead of: options.width - wmWidth - padding
  options.height - watermarkSize - padding,
  wmWidth,
  watermarkSize
);
```

### Custom Text Styling
Edit text appearance in `lib/canvasUtils.ts`:
```typescript
ctx.font = `bold ${textSize}px Arial`; // Change font
ctx.fillStyle = textColor; // Change color
ctx.strokeStyle = '#000000'; // Change outline
ctx.lineWidth = 3; // Change outline width
```

### Adjust Transition Timing
Modify timeline in `lib/videoGenerator.ts`:
```typescript
// Current timeline:
// 0-40%: Before
// 40-50%: Fade
// 50-90%: After
// 90-100%: Fade back

// Adjust percentages to change timing
if (progress < 0.4) { // Change 0.4 to adjust before duration
  // Show before image
}
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Acknowledgments

- FFmpeg.wasm team for client-side video processing
- Next.js team for the amazing framework
- Tailwind CSS for the utility-first CSS framework

## Support

For issues, questions, or suggestions:
1. Check the troubleshooting section above
2. Review existing GitHub issues
3. Create a new issue with detailed description

## Future Enhancements

Planned features:
- [ ] Multiple image slideshow (3+ images)
- [ ] More transition effects (slide, zoom, etc.)
- [ ] GIF export option (currently placeholder)
- [ ] Batch processing
- [ ] Custom font selection
- [ ] Advanced color grading
- [ ] Template presets
- [ ] Cloud storage integration

---

**Built with** ❤️ **using Next.js, TypeScript, and FFmpeg.wasm**
