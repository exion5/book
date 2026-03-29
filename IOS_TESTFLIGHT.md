# Deploy to iOS TestFlight

There are 3 main approaches to get this app on TestFlight:

---

## Option 1: Capacitor (Recommended - Easiest)

**Capacitor** wraps your web app as a native iOS app. Keep all your React code!

### Steps:

#### 1. Install Capacitor
```bash
npm install @capacitor/core @capacitor/cli @capacitor/ios
npx cap init
```

When prompted:
- **App name:** Book Tracker
- **App ID:** com.yourname.booktracker
- **Web directory:** dist

#### 2. Build your web app
```bash
npm run build
```

#### 3. Add iOS platform
```bash
npx cap add ios
```

#### 4. Open in Xcode
```bash
npx cap open ios
```

This opens Xcode with your iOS project!

#### 5. Configure in Xcode
- Set your **Team** (Apple Developer Account required)
- Set **Bundle Identifier**: com.yourname.booktracker
- Set **Version**: 1.0.0
- Add **App Icon** (1024x1024 PNG)

#### 6. Build & Upload to TestFlight
- Product → Archive
- Distribute App → App Store Connect
- Upload to TestFlight

### Update the app later:
```bash
npm run build
npx cap sync ios
npx cap open ios
# Then archive again in Xcode
```

---

## Option 2: Progressive Web App (PWA - Free!)

No App Store needed! Users add to home screen.

### Steps:

#### 1. Create manifest
Create `public/manifest.json`:
```json
{
  "name": "Book Tracker",
  "short_name": "Books",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#1D9E75",
  "icons": [
    {
      "src": "/icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/icon-512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}
```

#### 2. Create service worker
Create `public/sw.js`:
```javascript
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open('book-tracker-v1').then((cache) => {
      return cache.addAll([
        '/',
        '/index.html',
        '/manifest.json',
      ])
    })
  )
})

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((response) => {
      return response || fetch(e.request)
    })
  )
})
```

#### 3. Register in index.html
```html
<link rel="manifest" href="/manifest.json">
<script>
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js')
  }
</script>
```

#### 4. Deploy
Deploy to Vercel/Netlify with HTTPS. Users can add to home screen!

**Pros:** No $99/year Apple fee, instant updates
**Cons:** Limited native features, not in App Store

---

## Option 3: React Native (Most Native)

Complete rewrite to React Native. Most work but most native feel.

### Steps:

#### 1. Create React Native app
```bash
npx react-native init BookTracker --template react-native-template-typescript
```

#### 2. Copy your logic
- Copy `src/store/bookStore.ts` (works as-is!)
- Copy `src/services/bookApi.ts` (works as-is!)
- Copy `src/types/book.ts` (works as-is!)
- Rewrite UI with React Native components

#### 3. Install dependencies
```bash
cd BookTracker
npm install zustand
npm install @react-navigation/native @react-navigation/bottom-tabs
```

#### 4. Run on iOS
```bash
cd ios && pod install && cd ..
npx react-native run-ios
```

---

## Prerequisites for TestFlight

### Apple Developer Account
- **Cost:** $99/year
- **Sign up:** https://developer.apple.com/programs/

### Tools Needed
- **Mac computer** (required for iOS builds)
- **Xcode** (free from Mac App Store)
- **Apple Developer Account** ($99/year)

---

## Recommended: Capacitor + Expo

For the best of both worlds:

```bash
# Use Capacitor for iOS
npm install @capacitor/core @capacitor/cli @capacitor/ios

# Add native features as needed
npm install @capacitor/camera
npm install @capacitor/share
npm install @capacitor/push-notifications
```

---

## Cost Comparison

| Approach | One-time | Annual | Difficulty |
|----------|----------|--------|------------|
| **PWA** | $0 | $0 | Easy ⭐ |
| **Capacitor** | $0 | $99 | Medium ⭐⭐ |
| **React Native** | $0 | $99 | Hard ⭐⭐⭐⭐ |

---

## Next Steps

1. **Quick test:** Deploy as PWA (free, works now!)
2. **Best UX:** Use Capacitor for TestFlight ($99/year)
3. **Most native:** Rebuild in React Native (lots of work)

I recommend starting with **Capacitor** - it's the sweet spot!

---

## Need Help?

Check out:
- Capacitor docs: https://capacitorjs.com/docs/ios
- PWA guide: https://web.dev/progressive-web-apps/
- TestFlight guide: https://developer.apple.com/testflight/
