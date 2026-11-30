The site header — logo left, nav links center, "Book a Visit" button right. Transparent over a dark hero image, solid cream once scrolled.

```jsx
<NavHeader theme="dark" scrolled={false} />
```

Set `theme="dark"` when placed over a photographic hero so nav text stays legible before scroll; `scrolled` should flip to `true` past ~60px of scroll in a real page.
