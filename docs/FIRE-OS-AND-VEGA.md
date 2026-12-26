# Fire OS and Vega OS

Amazon devices run two systems. The library is pure JavaScript with no native module, so it needs no port for either of them.

| System | What it is | React Native | Use |
|---|---|---|---|
| Fire OS (Fire TV, Fire tablets) | Android | the usual Android build | this library, as on Android |
| Vega OS (newer Fire TV devices) | Amazon's own system, not Android | [React Native for Vega](https://developer.amazon.com/en-US/vega) (`Platform.OS === 'kepler'`) | this library, as below |

Status: the values and TV detection below are covered by unit tests with the sizes Amazon documents. They have not been run on a
physical Vega device or its simulator.

## Vega OS

```bash
npm install appdimens-react-native
```

```tsx
import {sdp, ssp, sdpMode, UiModeType, useDimenMetrics} from 'appdimens-react-native';

function Tile() {
  useDimenMetrics();
  return (
    <View style={{width: sdp(90), padding: sdpMode(16, 10, UiModeType.TELEVISION)}}>
      <Text style={{fontSize: ssp(12)}}>Watch</Text>
    </View>
  );
}
```

| React Native for Vega | Layout units | Window on a 1080p Fire TV | `sdp(16)` | On screen |
|---|---|---|---|---|
| 0.83 | [dp by default](https://developer.amazon.com/docs/vega/2.0/rn-migration-dip) | 960 × 540, `PixelRatio.get()` = 2 | 28.8 | 57.6 px |
| 0.72 | physical pixels, unless dp rendering is on | 1920 × 1080, ratio 1 | 57.6 | 57.6 px |

- **Moving from 0.72 to 0.83:** sizes written with `sdp`, `hdp`, `wdp` and `ssp` keep the same size on screen. Do **not** halve their
  arguments, as you do for hard-coded numbers. Curved strategies (`asdp`, `logsdp`, `pwsdp`, `fsdp`…) and `sw` thresholds do change,
  because the smallest width goes from 1080 to 540: check those screens again.
- **TV mode:** read from `Platform.isTV` or `Platform.constants.uiMode`. To force it: `DimenCache.setUiModeType(UiModeType.TELEVISION)`.
- **Several app components:** the library follows `Dimensions.get('window')`, which is the first component of the process. Metrics
  are shared by the whole process, so a second component of another size gets the values of the first.
- **Content in the Vega WebView** is a web page: use [webdimens](https://github.com/bodenberg/appdimens-web) in it.

## Fire OS

Nothing changes from Android. Fire TV reports 960 × 540 dp for both 1080p and 720p interfaces, so `sdp(16)` is 28.8 dp on both. Fire
tablets behave like any Android tablet.

[Back to the guides](README.md)
