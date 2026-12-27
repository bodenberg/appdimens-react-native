/** Opens the example app and checks that every page follows the window, the rotation and the font size. */
import React from 'react';
import TestRenderer, {act, ReactTestInstance} from 'react-test-renderer';
import App from '../example/App';
import {DimenCache} from '../src';
import {DimenPhysicalUnits} from '../src/units';
import {__setWindow} from '../__mocks__/react-native';

(globalThis as any).IS_REACT_ACT_ENVIRONMENT = true;

let app: TestRenderer.ReactTestRenderer;

beforeEach(() => {
  DimenCache.reset();
  act(() => __setWindow({width: 360, height: 740, scale: 3, fontScale: 1}));
  act(() => {
    app = TestRenderer.create(<App />);
  });
});
afterEach(() => {
  act(() => app.unmount());
  DimenPhysicalUnits.setDpPerInch(null);
});

const host = (type: string) => app.root.findAll(n => (n.type as unknown) === type);
const textOf = (n: ReactTestInstance): string =>
  n.children.map(c => (typeof c === 'string' ? c : textOf(c))).join('');
const texts = () => host('Text').map(textOf);

function press(title: string) {
  const button = host('Pressable').find(n => textOf(n) === title);
  if (!button) throw new Error(`No button '${title}'`);
  act(() => button.props.onPress());
}

/** The number shown next to a call: `sdp(16)` → 19.2. */
function shown(call: string): number {
  const all = texts();
  const i = all.indexOf(call);
  if (i < 0) throw new Error(`'${call}' is not on the page`);
  return parseFloat(all[i + 1]);
}

test('departures: one column on a phone, two on a TV', () => {
  const columns = () =>
    host('View')
      .flatMap(n => [n.props.style].flat())
      .filter(s => s?.flexBasis)[0].flexBasis;
  expect(texts()).toContain('Night trains');
  expect(columns()).toBe('100%');
  press('TV');
  expect(columns()).toBe('40%');
});

test('strategies: all 12, for the chosen window', () => {
  press('Strategies');
  const calls = texts().filter(t => t.endsWith('(16)'));
  expect(calls).toHaveLength(12);
  calls.forEach(call => expect(shown(call)).toBeGreaterThan(0));
  expect(shown('sdp(16)')).toBe(19.2);
  press('Tablet');
  expect(shown('sdp(16)')).toBeCloseTo(42.67);
  press('48');
  expect(shown('sdp(48)')).toBe(128);
  press('This device');
  expect(shown('sdp(48)')).toBe(57.6);
});

test('conditions: rotation, split window and TV', () => {
  press('Conditions');
  expect(shown('sdpRotate(80, 50)')).toBe(96);
  act(() => __setWindow({width: 740, height: 360})); // the real device rotates
  expect(shown('sdpRotate(80, 50)')).toBe(60);
  expect(shown('wdpLh(16)')).toBe(shown('hdp(16)'));
  press('Phone');
  expect(shown('sdpRotate(80, 50)')).toBe(96);
  press('Rotate');
  expect(shown('sdpRotate(80, 50)')).toBe(60);
  press('Split window');
  expect(shown('sdpi(16)')).toBe(16);
  press('TV');
  expect(shown('scaledDp(48).screen(…).sdp')).toBeCloseTo(96 * 1.8);
});

test('text: ssp follows the font size and sem does not', () => {
  press('Text');
  expect([shown('ssp(14)'), shown('sem(14)')]).toEqual([16.8, 16.8]);
  press('Font size');
  expect(shown('ssp(14)')).toBeCloseTo(16.8 * 1.3);
  expect(shown('sem(14)')).toBeCloseTo(16.8);
});

test('custom: JSON, code and a typed formula', () => {
  press('Your own');
  expect(shown("cdp(48, 'brand')")).toBe(48);
  expect(shown("cdp(48, 'brandDense')")).toBe(40.8);
  expect(shown('cdp(48, product)')).toBe(48);
  const type = (text: string) => act(() => host('TextInput')[0].props.onChangeText(text));
  type('base * 2');
  expect(shown('cdp(48, formula)')).toBe(96);
  type('base * sww');
  expect(texts().some(t => t.includes('sww'))).toBe(true);
  expect(texts()).not.toContain('cdp(48, formula)');
});

test('resize: text and boxes take the largest size that fits', () => {
  press('Resize');
  const layout = (width: number, height: number) =>
    act(() =>
      host('View')
        .filter(n => n.props.onLayout)
        .slice(1) // the first one is the preview
        .forEach(n => n.props.onLayout({nativeEvent: {layout: {x: 0, y: 0, width, height}}})),
    );
  const headline = () =>
    parseFloat(
      texts()
        .find(t => t.startsWith('At most'))!
        .split(': ')[1],
    );
  layout(300, 100);
  const wide = headline();
  expect(texts().some(t => t.startsWith('Square 100 dp, width 296 dp'))).toBe(true);
  layout(150, 60);
  expect(headline()).toBeLessThan(wide);
  expect(texts().some(t => t.startsWith('Square 60 dp, width 144 dp'))).toBe(true);
});

test('units: they ignore the window and follow the calibration', () => {
  press('Units');
  expect(shown('inch(1)')).toBe(160);
  press('Tablet');
  expect(shown('inch(1)')).toBe(160);
  press('Larger');
  expect(shown('inch(1)')).toBe(164);
  press('Reset');
  expect(shown('mm(10)')).toBeCloseTo(62.99);
});
