# Contributing to Before/After Comparison & Slideshow Generator

Thank you for considering contributing to this project! We welcome contributions from everyone.

## How to Contribute

### Reporting Bugs

If you find a bug, please create an issue with:
- Clear title describing the problem
- Steps to reproduce the issue
- Expected vs actual behavior
- Screenshots if applicable
- Browser and OS information
- Console errors if any

### Suggesting Features

We love new ideas! For feature requests:
- Check existing issues to avoid duplicates
- Describe the feature in detail
- Explain the use case and benefits
- Provide examples or mockups if possible

### Pull Requests

1. **Fork the repository**
   ```bash
   git clone https://github.com/your-username/Before-After-Comparison-Auto-Slideshow-Generator.git
   ```

2. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make your changes**
   - Follow the existing code style
   - Add comments for complex logic
   - Update documentation if needed

4. **Test your changes**
   ```bash
   npm run dev
   # Test all functionality
   npm run build
   # Ensure build succeeds
   ```

5. **Commit your changes**
   ```bash
   git add .
   git commit -m "Add: Brief description of your changes"
   ```

6. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

7. **Create a Pull Request**
   - Provide clear description of changes
   - Reference any related issues
   - Include screenshots for UI changes

## Development Guidelines

### Code Style

- Use TypeScript for all new code
- Follow React best practices
- Use functional components with hooks
- Keep components small and focused
- Use meaningful variable names
- Add JSDoc comments for complex functions

### Component Structure

```typescript
'use client'; // If using client-side features

import React from 'react';
import { /* types */ } from './types';

interface ComponentProps {
  // Props with JSDoc comments
}

export const ComponentName: React.FC<ComponentProps> = ({
  prop1,
  prop2,
}) => {
  // Component logic

  return (
    // JSX
  );
};
```

### File Organization

- Components go in `components/`
- Utilities go in `lib/`
- Types can be in separate `.types.ts` files
- Keep related code together

### Git Commit Messages

Use clear, descriptive commit messages:

- `Add: New feature description`
- `Fix: Bug fix description`
- `Update: Changes to existing feature`
- `Refactor: Code improvement without feature change`
- `Docs: Documentation updates`
- `Style: Formatting, missing semicolons, etc.`
- `Test: Adding tests`

### Testing

Before submitting:
1. Test on multiple browsers (Chrome, Firefox, Safari)
2. Test responsive design on mobile
3. Test with different image sizes
4. Verify video generation works
5. Check for console errors
6. Test with and without optional features

## Areas Needing Contribution

### High Priority
- [ ] Implement actual GIF generation (currently placeholder)
- [ ] Add comprehensive error handling
- [ ] Improve loading states and user feedback
- [ ] Add unit tests for utility functions
- [ ] Optimize video generation performance

### Medium Priority
- [ ] Add more Instagram presets (Stories, IGTV)
- [ ] Multiple transition effects (slide, zoom, etc.)
- [ ] Custom font selection for text
- [ ] Color picker for text overlay
- [ ] Batch processing multiple comparisons

### Nice to Have
- [ ] Dark mode improvements
- [ ] Keyboard shortcuts
- [ ] Drag-and-drop file upload
- [ ] Preset templates
- [ ] Undo/redo functionality
- [ ] Save project functionality
- [ ] Export to other formats (WebM, GIF)

## Project Structure

```
Before-After-Comparison-Auto-Slideshow-Generator/
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Main page
├── components/            # React components
│   ├── ImageUploader.tsx
│   ├── InteractiveSlider.tsx
│   ├── PresetSelector.tsx
│   └── ExportPanel.tsx
├── lib/                   # Utility functions
│   ├── canvasUtils.ts
│   ├── gifGenerator.ts
│   └── videoGenerator.ts
├── public/               # Static assets
│   └── sample-images/
└── [config files]
```

## Technology Stack

- **Next.js 15.0**: React framework
- **TypeScript**: Type safety
- **TailwindCSS**: Styling
- **FFmpeg.wasm**: Video processing
- **HTML5 Canvas**: Image manipulation

## Getting Help

- Read the [README.md](README.md) for project overview
- Check [USAGE.md](USAGE.md) for user guide
- Review existing code for patterns
- Ask questions in issues before starting work

## Code of Conduct

### Our Pledge

We pledge to make participation in our project a harassment-free experience for everyone, regardless of age, body size, disability, ethnicity, gender identity and expression, level of experience, nationality, personal appearance, race, religion, or sexual identity and orientation.

### Our Standards

**Positive behavior includes:**
- Using welcoming and inclusive language
- Being respectful of differing viewpoints
- Gracefully accepting constructive criticism
- Focusing on what is best for the community
- Showing empathy towards others

**Unacceptable behavior includes:**
- Trolling, insulting/derogatory comments
- Public or private harassment
- Publishing others' private information
- Other conduct which could reasonably be considered inappropriate

## Review Process

1. **Automated checks**: Code must pass linting
2. **Manual review**: Maintainer reviews code quality
3. **Testing**: Verify functionality works as expected
4. **Approval**: At least one maintainer approval required
5. **Merge**: Changes merged to main branch

## Recognition

Contributors will be:
- Listed in project contributors
- Credited in release notes
- Thanked in the README

## Questions?

Feel free to open an issue with the `question` label.

Thank you for contributing! 🎉
