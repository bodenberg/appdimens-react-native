# AppDimens example app

An Expo app that shows the whole library. It uses the sources of this repository.

```bash
cd example
npm install
npm run web        # or: npm run android, npm run ios
```

The bar on top chooses the window: this device, a phone, an unfolded phone, a tablet, a TV, a laptop or a split
window. **Rotate** turns it and **Font size** simulates the setting of the device.

| Page | Shows |
|---|---|
| Departures | a real screen: `createDimenStyles`, `DimenStyleSheet` (sizes as text) and a builder |
| Strategies | the 12 strategies side by side |
| Conditions | axes, inverters, `a` and `i`, pixels, values per orientation, device and size, `spaceW` |
| Text | `ssp` against `sem`, other text strategies |
| Your own | strategies from [`strategies.json`](strategies.json), from code, presets, and a formula you type |
| Resize | text and boxes that take the largest size that fits |
| Units | mm, cm and inches, with calibration against a real ruler |

`__tests__/example.test.tsx` opens every page and checks the values. The CI also bundles the app for Android, iOS and
the web. To use the pages in your own app, copy the `.tsx` files and `strategies.json`, and install
`appdimens-react-native`. `metro.config.js` is only needed here, to read the library from the folder above.
