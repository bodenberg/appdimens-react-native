import React, {useState} from 'react';
import {View} from 'react-native';
import {sdp, useDimenMetrics} from 'appdimens-react-native';
import {DimenPhysicalUnits, UnitType, cm, inch, mm, mmPx} from 'appdimens-react-native/units';
import {Card, Choice, Label, Row, colors} from '../kit';

function Ruler() {
  return (
    <View style={{width: cm(5), flexDirection: 'row', borderTopWidth: 1, borderColor: colors.lamp}}>
      {[0, 1, 2, 3, 4].map(n => (
        <View
          key={n}
          style={{width: cm(1), height: mm(4), borderLeftWidth: 1, borderColor: colors.lamp}}
        />
      ))}
      <View style={{width: 1, height: mm(4), backgroundColor: colors.lamp}} />
    </View>
  );
}

export function Units() {
  useDimenMetrics();
  const [dpPerInch, setDpPerInch] = useState(DimenPhysicalUnits.getDpPerInch());
  const calibrate = (step: number) => {
    // null goes back to the reference of the platform.
    DimenPhysicalUnits.setDpPerInch(step === 0 ? null : dpPerInch + step);
    setDpPerInch(DimenPhysicalUnits.getDpPerInch());
  };
  const coin = DimenPhysicalUnits.radiusFromDiameter(23.25, UnitType.MM);
  return (
    <>
      <Card title="Physical units" note="They do not grow with the screen.">
        <Row call="mm(10)" value={mm(10)} />
        <Row call="cm(1)" value={cm(1)} />
        <Row call="inch(1)" value={inch(1)} />
        <Row call="mmPx(10)" unit="px" value={mmPx(10)} />
        <Row
          call="toSpFromMm(4)"
          note="text 4 mm high, whatever the font size"
          unit="sp"
          value={DimenPhysicalUnits.toSpFromMm(4)}
        />
        <Label fontSize={DimenPhysicalUnits.toSpFromMm(4)}>Platform 7</Label>
      </Card>
      <Card
        title="Five centimetres and a 1 euro coin"
        note={
          `React Native does not know the real density, so ${dpPerInch} dp per inch is an estimate. ` +
          'Compare with a real ruler and adjust.'
        }>
        <Ruler />
        <View
          style={{
            width: coin * 2,
            height: coin * 2,
            borderRadius: coin,
            marginVertical: sdp(4),
            backgroundColor: colors.lamp,
          }}
        />
        <Choice
          options={[
            ['Smaller', -4],
            ['Larger', 4],
            ['Reset', 0],
          ]}
          onChange={calibrate}
        />
      </Card>
    </>
  );
}
