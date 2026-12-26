import React, {useState} from 'react';
import {View} from 'react-native';
import {hdp, sdp, useDimenMetrics} from 'appdimens-react-native';
import {
  AutoResizeText,
  useAutoResizeHeightSizePercent,
  useAutoResizeSquareSize,
  useAutoResizeTextSp,
  useAutoResizeWidthSize,
} from 'appdimens-react-native/resize';
import {Card, Choice, Label, colors} from '../kit';

const HEADLINE = 'The 22:15 to Zagreb leaves from platform 7';
// React Native cannot measure text before drawing it, so the library estimates. A little room keeps
// wide system fonts inside; `measure` takes an exact measurer when you have one.
const ROOM = 1.15;

export function Resize() {
  useDimenMetrics();
  const [width, setWidth] = useState(100);
  const text = useAutoResizeTextSp(HEADLINE, {
    minSp: 8,
    maxSp: 44,
    maxLines: 2,
    widthFactor: ROOM,
  });
  const square = useAutoResizeSquareSize({min: 24, max: 160, step: 4});
  const bar = useAutoResizeWidthSize({min: 40, max: 480, step: 8});
  const tower = useAutoResizeHeightSizePercent({minPercent: 20, maxPercent: 60});
  const box = {width: `${width}%`, backgroundColor: colors.night} as const;
  return (
    <>
      <Card title="Resize" note="Each size is the largest that fits. Make the boxes narrower.">
        <Choice
          options={[
            ['Wide', 100],
            ['Medium', 65],
            ['Narrow', 45],
          ]}
          value={width}
          onChange={setWidth}
        />
      </Card>
      <Card title="Text" note={`At most two lines: ${text.fontSize.toFixed(0)} sp`}>
        <View style={box} onLayout={text.onLayout}>
          <Label fontSize={text.fontSize} bold lines={2}>
            {HEADLINE}
          </Label>
        </View>
        <AutoResizeText
          minSp={8}
          maxSp={28}
          maxLines={1}
          fontScale={false}
          widthFactor={ROOM}
          containerStyle={box}
          style={{color: colors.dim}}>
          One line at any font size
        </AutoResizeText>
      </Card>
      <Card
        title="Boxes"
        note={
          `Square ${square.size.toFixed(0)} dp, width ${bar.size.toFixed(0)} dp, ` +
          `60 % of the height ${tower.size.toFixed(0)} dp`
        }>
        <View style={[box, {height: hdp(70)}]} onLayout={square.onLayout}>
          <View style={{width: square.size, height: square.size, backgroundColor: colors.lamp}} />
        </View>
        <View style={box} onLayout={bar.onLayout}>
          <View style={{width: bar.size, height: sdp(16), backgroundColor: colors.bar}} />
        </View>
        <View style={[box, {height: hdp(50)}]} onLayout={tower.onLayout}>
          <View style={{width: sdp(24), height: tower.size, backgroundColor: colors.bar}} />
        </View>
      </Card>
    </>
  );
}
