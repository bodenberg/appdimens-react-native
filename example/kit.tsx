import React, {ReactNode} from 'react';
import {Pressable, Text, View} from 'react-native';
import {createDimenStyles, sdp, ssp, useDimenMetrics} from 'appdimens-react-native';

export const colors = {
  night: '#0E1A2B',
  panel: '#17273D',
  line: '#2B4468',
  bar: '#5B7393',
  ink: '#F4F1E8',
  dim: '#9AA6B8',
  lamp: '#FFC53D',
};

// Computed once per window and shared by every component.
const useStyles = createDimenStyles(() => ({
  card: {padding: sdp(12), gap: sdp(8), borderRadius: sdp(10), backgroundColor: colors.panel},
  row: {gap: sdp(2)},
  line: {flexDirection: 'row' as const, justifyContent: 'space-between' as const, gap: sdp(8)},
  bar: {height: sdp(5), borderRadius: sdp(2.5), backgroundColor: colors.bar},
  buttons: {flexDirection: 'row' as const, flexWrap: 'wrap' as const, gap: sdp(8)},
  button: {
    paddingVertical: sdp(8),
    paddingHorizontal: sdp(12),
    borderRadius: sdp(8),
    borderWidth: 1,
  },
}));

interface LabelProps {
  children: ReactNode;
  /** Design size, scaled with `ssp`. */
  size?: number;
  /** Final `fontSize`, for sizes that come from another function. */
  fontSize?: number;
  bold?: boolean;
  color?: string;
  lines?: number;
  /** Keeps its width next to a longer text. */
  rigid?: boolean;
}

/**
 * Text. In an app you write `<Text style={{fontSize: ssp(16)}}>` and React Native applies the font
 * size of the device. Here the font size can be simulated, so the label applies it.
 */
export function Label({children, size = 13, fontSize, bold, color, lines, rigid}: LabelProps) {
  const {fontScale} = useDimenMetrics();
  return (
    <Text
      allowFontScaling={false}
      numberOfLines={lines}
      style={{
        color: color ?? colors.ink,
        fontSize: (fontSize ?? ssp(size)) * fontScale,
        fontWeight: bold ? '700' : '400',
        flexShrink: rigid ? 0 : 1,
      }}>
      {children}
    </Text>
  );
}

export function Card({title, note, children}: {title: string; note?: string; children: ReactNode}) {
  const styles = useStyles();
  return (
    <View style={styles.card}>
      <Label size={16} bold>
        {title}
      </Label>
      {note && <Label color={colors.dim}>{note}</Label>}
      {children}
    </View>
  );
}

interface RowProps {
  /** The call, as written in code. */
  call: string;
  value: number;
  note?: string;
  unit?: string;
  /** Draws a bar: `value` against the largest one. */
  largest?: number;
}

export function Row({call, value, note, unit = 'dp', largest}: RowProps) {
  const styles = useStyles();
  return (
    <View style={styles.row}>
      <View style={styles.line}>
        <Label>{call}</Label>
        <Label rigid color={colors.lamp}>{`${value.toFixed(2)} ${unit}`}</Label>
      </View>
      {note && (
        <Label size={11} color={colors.dim}>
          {note}
        </Label>
      )}
      {largest !== undefined && (
        <View style={[styles.bar, {width: `${(100 * value) / largest}%`}]} />
      )}
    </View>
  );
}

interface ChoiceProps<T> {
  options: ReadonlyArray<readonly [string, T]>;
  value?: T;
  onChange: (value: T) => void;
}

export function Choice<T>({options, value, onChange}: ChoiceProps<T>) {
  const styles = useStyles();
  return (
    <View style={styles.buttons}>
      {options.map(([title, option]) => {
        const on = option === value;
        return (
          <Pressable
            key={title}
            accessibilityRole="button"
            accessibilityState={{selected: on}}
            style={[styles.button, {borderColor: on ? colors.lamp : colors.line}]}
            onPress={() => onChange(option)}>
            <Label color={on ? colors.lamp : colors.ink}>{title}</Label>
          </Pressable>
        );
      })}
    </View>
  );
}
