import React from 'react';
import {View} from 'react-native';
import {
  DimenStyleSheet,
  DpQualifier,
  Orientation,
  UiModeType,
  createDimenStyles,
  scaledDp,
  sdp,
  sdpa,
  useDimenMetrics,
} from 'appdimens-react-native';
import {Label, colors} from '../kit';

const TRAINS = [
  ['21:52', 'Vienna', 'via Salzburg'],
  ['22:15', 'Zagreb', 'via Villach'],
  ['22:40', 'Rome', 'via Bologna'],
  ['23:05', 'Hamburg', 'via Hannover'],
];

// One declaration for every window: the first entry that matches wins.
const heroPadding = scaledDp(18)
  .screen(UiModeType.TELEVISION, 24)
  .screen(DpQualifier.SMALL_WIDTH, 600, 22)
  .screen(Orientation.LANDSCAPE, 12);

const useStyles = createDimenStyles(() => ({
  hero: {
    padding: heroPadding.sdp,
    gap: sdp(6),
    borderRadius: sdpa(14),
    backgroundColor: colors.lamp,
  },
  list: {flexDirection: 'row' as const, flexWrap: 'wrap' as const, gap: sdp(8)},
}));

// The same thing with sizes written as text, like units in CSS.
const useTokens = DimenStyleSheet.create({
  train: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: '14sdp',
    padding: '12sdp',
    borderRadius: '10sdp',
    backgroundColor: colors.panel,
  },
});

/** A real screen: two columns when the window is wide. */
export function Departures() {
  const {screenWidthDp} = useDimenMetrics();
  const styles = useStyles();
  const tokens = useTokens();
  return (
    <>
      <View style={styles.hero}>
        <Label size={28} bold color={colors.night}>
          Night trains
        </Label>
        <Label size={14} color={colors.night}>
          Fall asleep here, have breakfast there. Beds from 39 €.
        </Label>
      </View>
      <View style={styles.list}>
        {TRAINS.map(([time, city, via]) => (
          <View
            key={city}
            style={[tokens.train, {flexGrow: 1, flexBasis: screenWidthDp >= 700 ? '40%' : '100%'}]}>
            <Label size={20} bold color={colors.lamp}>
              {time}
            </Label>
            <View style={{flexShrink: 1}}>
              <Label size={15} bold>
                {city}
              </Label>
              <Label size={12} color={colors.dim}>
                {via}
              </Label>
            </View>
          </View>
        ))}
      </View>
    </>
  );
}
