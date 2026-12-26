/**
 * AppDimens for React Native: the complete example. Every page runs inside a window you choose:
 * this device, or a phone, tablet, TV, laptop or split window drawn to scale.
 */
import React, {useState} from 'react';
import {Pressable, ScrollView, Text, View} from 'react-native';
import {createDimenStyles, hdp, sdp, useDimenMetrics} from 'appdimens-react-native';
import {Label, colors} from './kit';
import {Preview, SCREENS, ScreenName} from './Preview';
import {Conditions} from './pages/Conditions';
import {Custom} from './pages/Custom';
import {Departures} from './pages/Departures';
import {Resize} from './pages/Resize';
import {Strategies} from './pages/Strategies';
import {TextSizes} from './pages/TextSizes';
import {Units} from './pages/Units';

const PAGES = {
  Departures,
  Strategies,
  Conditions,
  Text: TextSizes,
  'Your own': Custom,
  Resize,
  Units,
};
type PageName = keyof typeof PAGES;

const FONT_SIZES = [1, 1.3, 1.6];

const useStyles = createDimenStyles(() => ({
  menuRow: {flexGrow: 0, borderBottomWidth: 1, borderColor: colors.line},
  menuRowContent: {paddingHorizontal: sdp(8)},
  menuColumn: {width: sdp(92), paddingTop: hdp(12), borderRightWidth: 1, borderColor: colors.line},
  menuItem: {paddingVertical: sdp(9), paddingHorizontal: sdp(8)},
  page: {padding: sdp(14), gap: sdp(12)},
}));

/** The app itself. The menu is a column on wide windows and a row on the others. */
function Gallery({page, onPage}: {page: PageName; onPage: (page: PageName) => void}) {
  const {screenWidthDp, isLandscape} = useDimenMetrics(); // renders again when the window changes
  const styles = useStyles();
  const wide = isLandscape && screenWidthDp >= 700;
  const Page = PAGES[page];
  const items = (Object.keys(PAGES) as PageName[]).map(name => (
    <Pressable
      key={name}
      accessibilityRole="tab"
      accessibilityState={{selected: name === page}}
      style={styles.menuItem}
      onPress={() => onPage(name)}>
      <Label size={13} bold={name === page} color={name === page ? colors.lamp : colors.dim}>
        {name}
      </Label>
    </Pressable>
  ));
  return (
    <View style={{flex: 1, flexDirection: wide ? 'row' : 'column'}}>
      {wide ? (
        <View style={styles.menuColumn}>{items}</View>
      ) : (
        <ScrollView horizontal style={styles.menuRow} contentContainerStyle={styles.menuRowContent}>
          {items}
        </ScrollView>
      )}
      <ScrollView key={page} style={{flex: 1}} contentContainerStyle={styles.page}>
        <Page />
      </ScrollView>
    </View>
  );
}

/**
 * A button of the bar on top. The bar belongs to the real window while `sdp` answers for the chosen
 * one, so the bar uses fixed sizes.
 */
function BarButton({title, on, onPress}: {title: string; on?: boolean; onPress: () => void}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{selected: on}}
      onPress={onPress}
      style={{
        minHeight: 44,
        justifyContent: 'center',
        paddingHorizontal: 14,
        borderRadius: 22,
        borderWidth: 1,
        borderColor: on ? colors.lamp : colors.line,
      }}>
      <Text style={{color: on ? colors.lamp : colors.ink, fontSize: 14}}>{title}</Text>
    </Pressable>
  );
}

export default function App() {
  const [page, setPage] = useState<PageName>('Departures');
  const [screen, setScreen] = useState<ScreenName>('This device');
  const [rotated, setRotated] = useState(false);
  const [fontScale, setFontScale] = useState<number | undefined>();
  const nextFont = FONT_SIZES[(FONT_SIZES.indexOf(fontScale ?? 1) + 1) % FONT_SIZES.length];
  return (
    <View style={{flex: 1, backgroundColor: colors.night}}>
      <ScrollView
        horizontal
        style={{flexGrow: 0, backgroundColor: colors.panel}}
        contentContainerStyle={{padding: 8, gap: 8}}>
        {(Object.keys(SCREENS) as ScreenName[]).map(name => (
          <BarButton key={name} title={name} on={name === screen} onPress={() => setScreen(name)} />
        ))}
        {SCREENS[screen] && <BarButton title="Rotate" onPress={() => setRotated(!rotated)} />}
        <BarButton
          title={fontScale ? `Font ${Math.round(fontScale * 100)} %` : 'Font size'}
          onPress={() => setFontScale(nextFont)}
        />
      </ScrollView>
      <Preview screen={screen} rotated={rotated} fontScale={fontScale}>
        <Gallery page={page} onPage={setPage} />
      </Preview>
    </View>
  );
}
