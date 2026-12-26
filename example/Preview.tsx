import React, {ReactNode, useState} from 'react';
import {View} from 'react-native';
import {AppDimensProvider, UiModeType} from 'appdimens-react-native';
import {colors} from './kit';

interface Screen {
  width: number;
  height: number;
  uiMode?: UiModeType;
  split?: boolean;
}

/** Windows to try, in dp. `null` is the real one. */
export const SCREENS = {
  'This device': null,
  Phone: {width: 360, height: 740},
  'Unfolded phone': {width: 673, height: 841, uiMode: UiModeType.FOLD_OPEN},
  Tablet: {width: 800, height: 1280},
  TV: {width: 960, height: 540, uiMode: UiModeType.TELEVISION},
  Laptop: {width: 1440, height: 900, uiMode: UiModeType.DESK},
  'Split window': {width: 360, height: 400, split: true},
} satisfies Record<string, Screen | null>;
export type ScreenName = keyof typeof SCREENS;

interface PreviewProps {
  screen: ScreenName;
  rotated: boolean;
  /** `undefined` follows the setting of the device. */
  fontScale?: number;
  children: ReactNode;
}

/**
 * Runs `children` in the chosen window. `AppDimensProvider` tells the library its size, and the
 * window is drawn smaller when it does not fit. A real app only needs `<AppDimensProvider>`, or
 * nothing at all: the library follows the device by itself.
 */
export function Preview({screen, rotated, fontScale, children}: PreviewProps) {
  const [room, setRoom] = useState<{width: number; height: number} | null>(null);
  const chosen: Screen | null = SCREENS[screen];
  const size =
    chosen && rotated ? {width: chosen.height, height: chosen.width} : (chosen ?? undefined);
  const scale = size && room ? Math.min(1, room.width / size.width, room.height / size.height) : 1;
  return (
    <View
      style={{flex: 1, alignItems: 'center'}}
      onLayout={e => {
        const {width, height} = e.nativeEvent.layout;
        setRoom({width, height});
      }}>
      <AppDimensProvider
        uiModeType={chosen?.uiMode}
        multiWindowMode={chosen ? chosen.split === true : undefined}
        metricsOverride={{
          ...(size && {width: size.width, height: size.height}),
          ...(size && {screenWidth: size.width, screenHeight: size.height}),
          ...(fontScale !== undefined && {fontScale}),
        }}>
        <View
          style={
            size
              ? {width: size.width * scale, height: size.height * scale, overflow: 'hidden'}
              : {flex: 1, alignSelf: 'stretch'}
          }>
          <View
            style={
              size
                ? {
                    width: size.width,
                    height: size.height,
                    backgroundColor: colors.night,
                    borderWidth: 1,
                    borderColor: colors.line,
                    transform: [{scale}],
                    transformOrigin: 'top left',
                  }
                : {flex: 1}
            }>
            {children}
          </View>
        </View>
      </AppDimensProvider>
    </View>
  );
}
