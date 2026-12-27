import React, {useState} from 'react';
import {TextInput} from 'react-native';
import {sdp, sem, useDimenMetrics} from 'appdimens-react-native';
import {
  CustomPresets,
  ScalingStrategiesDocument,
  cdp,
  csp,
  customScaleStrategy,
  getFormulaCustomStrategy,
  loadCustomStrategies,
  scalingFormula,
  useCustomStrategy,
} from 'appdimens-react-native/custom';
import {Card, Label, Row, colors} from '../kit';
import document from '../strategies.json';

// The JSON document works on every AppDimens platform. Its strategies are found by id.
loadCustomStrategies(document as ScalingStrategiesDocument);

// In code: a factor for every value, or a formula for the final value.
const product = customScaleStrategy(({width, clamp}) => clamp(width / 360, 0.85, 1.8));
const hud = scalingFormula(({base, sw, pow}) => base * pow(sw / 360, 0.8));

const ROWS = [
  ["cdp(48, 'brand')", 'brand', 'from strategies.json'],
  ["cdp(48, 'brandDense')", 'brandDense', 'extends brand, 15 % smaller'],
  ['cdp(48, product)', product, 'code: a factor'],
  ['cdp(48, hud)', hud, 'code: a formula'],
  ['cdp(48, TABLET_FRIENDLY)', CustomPresets.TABLET_FRIENDLY, 'preset'],
  ['cdp(48, TV_SAFE)', CustomPresets.TV_SAFE, 'preset'],
] as const;

function parse(formula: string) {
  try {
    return {strategy: getFormulaCustomStrategy(formula), error: ''};
  } catch (e) {
    return {strategy: null, error: (e as Error).message};
  }
}

function FormulaCard() {
  const [formula, setFormula] = useState('base * clamp(pow(sw / 360, 0.6), 0.85, 1.6)');
  const {strategy, error} = parse(formula);
  return (
    <Card title="Type a formula" note="The result is the size. Try sw, width, height, tablet, min.">
      <TextInput
        accessibilityLabel="Formula"
        autoCapitalize="none"
        autoCorrect={false}
        value={formula}
        onChangeText={setFormula}
        allowFontScaling={false}
        style={{
          color: colors.ink,
          backgroundColor: colors.night,
          fontSize: sem(13),
          padding: sdp(10),
          borderRadius: sdp(8),
        }}
      />
      {strategy ? (
        <Row call="cdp(48, formula)" value={cdp(48, strategy)} />
      ) : (
        <Label color={colors.lamp}>{error}</Label>
      )}
    </Card>
  );
}

export function Custom() {
  useDimenMetrics();
  const brand = useCustomStrategy('brand');
  const values = ROWS.map(([, strategy]) => cdp(48, strategy));
  const largest = Math.max(...values);
  return (
    <>
      <Card title="Your own strategy" note={brand.explain()}>
        {ROWS.map(([call, , note], i) => (
          <Row key={call} call={call} note={note} value={values[i]} largest={largest} />
        ))}
        <Label fontSize={csp(16, 'brand')}>
          Text with brand: it stops following the font size at 130 %.
        </Label>
      </Card>
      <FormulaCard />
    </>
  );
}
