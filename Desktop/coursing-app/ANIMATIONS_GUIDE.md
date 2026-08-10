# Animation System Guide

Your Coursing app now has a comprehensive animation system built-in with no external animation libraries. All animations use pure CSS and a lightweight React hook for scroll-based reveals.

## Quick Start

Animations are **already integrated** into your app:
- ✅ `animations.css` loaded globally
- ✅ `useScrollReveal` hook automatically triggers on page changes
- ✅ Home.jsx already uses most animation classes

## Animation Classes

### 1. **Fade Animations**
```jsx
// Fade in
<div className="anim-fade-in">Fades from transparent to visible</div>

// Fade in from top
<h1 className="anim-fade-in-down">Heading slides down while fading in</h1>

// Fade in from bottom
<p className="anim-fade-in-up">Text slides up while fading in</p>

// Fade in from left
<div className="anim-fade-in-left">Slides from left</div>

// Fade in from right
<div className="anim-fade-in-right">Slides from right</div>
```

### 2. **Scale & Bounce**
```jsx
// Scale in smoothly
<div className="anim-scale-in">Grows from small to full size</div>

// Bounce effect (great for icons)
<span className="anim-bounce-in">Bounces into view</span>

// Zoom in
<div className="anim-zoom-in">Zooms from small</div>
```

### 3. **Slide Animations**
```jsx
// Slide from bottom
<div className="anim-slide-in-bottom">Slides up from bottom</div>

// Slide from top
<div className="anim-slide-in-top">Slides down from top</div>

// Big slide left
<div className="anim-slide-in-left-big">Slides from far left</div>

// Big slide right
<div className="anim-slide-in-right-big">Slides from far right</div>
```

### 4. **Continuous Animations**
```jsx
// Float effect (perfect for icons)
<span className="anim-float">Floats up and down continuously</span>

// Pulse effect (attention grabber)
<button className="anim-pulse">Pulses in and out</button>

// Spin effect (loading spinner)
<div className="anim-spin">Spins continuously</div>

// Glow effect
<button className="anim-glow">Glows with blue light</button>

// Heartbeat
<div className="anim-heart-beat">Beats like a heart</div>
```

### 5. **Scroll-Reveal (Intersection Observer)**
```jsx
// These trigger when scrolled into view
<div className="reveal">Slides up and fades in</div>
<div className="reveal-left">Slides in from left</div>
<div className="reveal-right">Slides in from right</div>
<div className="reveal-scale">Scales in</div>

// Add stagger effect to children
<div className="stagger">
  <div>Animates first</div>
  <div>Animates second</div>
  <div>Animates third</div>
</div>
```

### 6. **Hover Effects**
```jsx
// Lift on hover
<div className="hover-lift">Lifts up on hover with shadow</div>

// Scale on hover
<div className="hover-scale">Grows slightly on hover</div>

// Glow on hover
<button className="hover-glow">Glows on hover</button>
```

### 7. **Button Effects**
```jsx
// Press effect (shrinks when clicked)
<button className="btn-press">Scales down when pressed</button>

// Ripple effect on click
<button className="btn-ripple">Creates ripple wave</button>
```

### 8. **Special Effects**
```jsx
// Gradient text animation
<h1 className="gradient-text">Shifts through colors</h1>

// Animated underline (on hover)
<a className="animated-underline">Underline grows on hover</a>

// Skeleton loading
<div className="skeleton"></div>

// Shake effect
<div className="anim-shake">Shakes side to side</div>

// Rotate in
<div className="anim-rotate-in">Rotates while scaling in</div>
```

## Timing Classes

Add delay to stagger animations:

```jsx
<div className="anim-fade-in-up">First item</div>
<div className="anim-fade-in-up delay-1">0.1s delay</div>
<div className="anim-fade-in-up delay-2">0.2s delay</div>
<div className="anim-fade-in-up delay-3">0.3s delay</div>
<div className="anim-fade-in-up delay-4">0.4s delay</div>
<div className="anim-fade-in-up delay-5">0.5s delay</div>
<div className="anim-fade-in-up delay-6">0.6s delay</div>
<div className="anim-fade-in-up delay-7">0.7s delay</div>
<div className="anim-fade-in-up delay-8">0.8s delay</div>
```

## Examples from Your App

### Hero Section (Home.jsx)
```jsx
<h1 className="anim-fade-in-down">Learn. Grow. Succeed.</h1>
<p className="anim-fade-in-up delay-1">Explore thousands of courses...</p>
<div className="anim-fade-in-up delay-2">Search bar</div>
<div className="anim-fade-in-up delay-3">Action buttons</div>
```

### Stats Section
```jsx
{stats.map((s, i) => (
  <div key={i} className="stat-item reveal" style={{ animationDelay: `${i * 0.15}s` }}>
    <span className="stat-icon anim-bounce-in" style={{ animationDelay: `${0.3 + i * 0.15}s` }}>
      {s.icon}
    </span>
  </div>
))}
```

### Course Cards with Stagger
```jsx
<div className="courses-grid-home">
  {featured.map((course, idx) => (
    <div key={course._id} style={{ animation: `fadeInUp 0.6s ease both`, animationDelay: `${idx * 0.1}s` }}>
      <CourseCard course={course} />
    </div>
  ))}
</div>
```

### Category Cards with Hover
```jsx
{categories.map((cat, i) => (
  <Link key={i} to={`/courses?category=${cat.name}`} className="cat-card reveal hover-lift" style={{ animationDelay: `${i * 0.08}s` }}>
    <span className="cat-icon anim-float" style={{ animationDelay: `${i * 0.1}s` }}>
      {cat.icon}
    </span>
  </Link>
))}
```

## How It Works

### 1. Animations CSS
- Contains all keyframes and animation classes
- Loaded globally in App.jsx
- No external library needed

### 2. useScrollReveal Hook
- Automatically called on every page/route change
- Uses Intersection Observer API (very efficient)
- Adds `.visible` class to elements with `.reveal`, `.reveal-left`, `.reveal-right`, or `.reveal-scale`
- Only animates once (unobserves after)
- Threshold: triggers when 12% of element is visible
- Respects user's `prefers-reduced-motion` setting

### 3. How to Use

**For immediate animations:**
```jsx
<div className="anim-fade-in-up delay-2">Appears on page load</div>
```

**For scroll-triggered animations:**
```jsx
<div className="reveal">Animates when scrolled into view</div>
<div className="reveal hover-lift">Also lifts on hover</div>
```

**For staggered animations:**
```jsx
<div className="stagger">
  <div className="reveal">1st item</div>
  <div className="reveal">2nd item</div>
  <div className="reveal">3rd item</div>
</div>
```

## Performance Tips

1. **Use reveal for scroll sections** - Efficient and smooth
2. **Avoid anim-float/pulse on too many elements** - Limit to icons/badges
3. **Combine with hover-lift** for enhanced interactivity
4. **Use delay classes** for staggered reveals - looks professional
5. **Test on mobile** - smooth animations improve engagement

## Accessibility

✅ All animations respect `prefers-reduced-motion` media query
✅ Animations don't interfere with content access
✅ Hover effects work for keyboard navigation (focus states)

## Browser Support

- ✅ Chrome/Edge 88+
- ✅ Firefox 78+
- ✅ Safari 14+
- ✅ Mobile browsers

## Advanced: Creating Custom Animations

Add new keyframes to `animations.css`:

```css
@keyframes myCustomAnimation {
    from {
        opacity: 0;
        transform: translateY(20px) rotate(-5deg);
    }
    to {
        opacity: 1;
        transform: translateY(0) rotate(0deg);
    }
}

.anim-my-custom {
    animation: myCustomAnimation 0.6s ease both;
}
```

Then use in your component:
```jsx
<div className="anim-my-custom">My animated element</div>
```

## Troubleshooting

**Animations not working?**
1. Check if `animations.css` is imported in App.jsx ✅
2. Verify `useScrollReveal` is called ✅
3. For scroll reveals, ensure element has `.reveal` class
4. Check browser console for errors

**Animations too fast/slow?**
Adjust the duration in the class or use inline style:
```jsx
<div className="anim-fade-in-up" style={{ animationDuration: '1.2s' }}>
  Slower animation
</div>
```

**Want to disable animations temporarily?**
```css
/* Add to your CSS to disable all animations */
@media (prefers-reduced-motion: reduce) {
    * {
        animation: none !important;
    }
}
```

---

**Happy animating! 🎨✨**
