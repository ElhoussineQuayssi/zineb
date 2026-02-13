# Star Map Memory Vault

A beautiful, interactive diary system for your wedding website that transforms memories into a constellation of stars.

## Features

### 🌟 **Star Map Interface**
- Each diary entry becomes a star in a digital night sky
- Interactive constellation lines connect related memories
- Smooth camera controls for zooming and panning
- Sentiment-based star colors (Happy, Neutral, Bittersweet, Deep)

### 🎨 **Rich Interactions**
- Click stars to zoom into memories with warp-speed animations
- Hover effects with tooltips showing memory previews
- Real-time collaboration - see new stars appear as your partner writes
- Smooth transitions between different views

### ✨ **Memory Management**
- Create, edit, and delete diary entries
- Sentiment analysis with emoji indicators
- Automatic constellation grouping by year
- Beautiful modal interface for reading memories

### 🎯 **Technical Highlights**
- Built with Next.js, Framer Motion, and Zustand
- Real-time updates with Supabase Realtime
- Responsive design that works on all devices
- Performance optimized with virtualization

## Architecture

### Components
- **StarMap**: Main container with camera controls and background
- **Star**: Individual memory stars with hover and click interactions
- **ConstellationLines**: SVG connections between related memories
- **DiaryModal**: Beautiful modal for viewing memories
- **DiaryEditor**: Rich editor for creating and editing entries
- **StarControls**: UI controls for filtering and zooming

### State Management
- **Zustand Store**: Centralized state for stars, entries, and camera
- **Real-time Updates**: Supabase subscriptions for live updates
- **Animation State**: Framer Motion for smooth transitions

### Database Schema
- **diary_entries**: Core memory data with sentiment scoring
- **diary_stars**: Star positioning and visual properties
- **star_connections**: Relationships between related memories

## Usage

### Adding a New Memory
1. Click the "+" button in the bottom-right corner
2. Choose a sentiment (Happy, Bittersweet, Deep, etc.)
3. Write your memory title and story
4. Watch as a new star appears in your constellation

### Exploring Memories
1. Pan and zoom to navigate your star map
2. Click stars to zoom into specific memories
3. Use the filter controls to view memories by year
4. Hover over stars to see quick previews

### Real-time Collaboration
- When your partner adds a memory, watch a new star appear
- See constellation lines form between related memories
- Experience the magic of building your love story together

## Customization

### Colors and Themes
The star map uses your existing wedding color palette:
- Primary: `#e9b9b1` (Wedding pink)
- Background: `#faf8f5` (Wedding cream)
- Text: `#3d2f2b` (Wedding brown)

### Animations
- Star creation: Supernova particle effects
- Zoom transitions: Warp-speed camera movement
- Hover effects: Gentle pulsing and glow
- Line drawing: Smooth SVG path animations

## Technical Implementation

### Dependencies
- `framer-motion`: Smooth animations and transitions
- `zustand`: Lightweight state management
- `@supabase/supabase-js`: Database and real-time updates
- `gsap`: Advanced animation control (optional)

### Performance Optimizations
- Virtualized star rendering for large memory collections
- Efficient camera calculations for smooth panning
- Debounced resize handlers for responsive design
- Lazy loading of heavy animations

## Future Enhancements

- **Voice Notes**: Record audio memories that play when clicking stars
- **Photo Integration**: Attach photos to memories that appear in the modal
- **Timeline View**: Switch between star map and traditional timeline
- **Export Features**: Download your constellation as art
- **AR Experience**: View your memories in augmented reality

## Integration

The Star Map Memory Vault integrates seamlessly with your existing wedding website:

1. **Navigation**: Add a link to `/diary` in your main navigation
2. **Styling**: Uses your existing color scheme and typography
3. **Authentication**: Works with your existing Supabase auth
4. **Responsive**: Adapts to mobile and desktop layouts

## Support

For questions or issues with the Star Map Memory Vault:

1. Check the console for any JavaScript errors
2. Verify your Supabase connection and permissions
3. Ensure all required dependencies are installed
4. Test with a small number of memories first

This feature transforms your wedding website into a living archive of your love story, where every memory becomes a star in your personal constellation.