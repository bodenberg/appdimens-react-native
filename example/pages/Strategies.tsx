import React, {useState} from 'react';
import {sdp, useDimenMetrics} from 'appdimens-react-native';
import {asdp} from 'appdimens-react-native/auto';
import {dsdp} from 'appdimens-react-native/density';
import {dgsdp} from 'appdimens-react-native/diagonal';
import {flsdp} from 'appdimens-react-native/fill';
import {ftsdp} from 'appdimens-react-native/fit';
import {fsdp} from 'appdimens-react-native/fluid';
import {isdp} from 'appdimens-react-native/interpolated';
import {logsdp} from 'appdimens-react-native/logarithmic';
import {psdp} from 'appdimens-react-native/percent';
import {prsdp} from 'appdimens-react-native/perimeter';
import {pwsdp} from 'appdimens-react-native/power';
import {Card, Choice, Row} from '../kit';

const STRATEGIES = [
  ['sdp', sdp, 'scaled: grows with the smallest side'],
  ['asdp', asdp, 'auto: slows down from 480 dp on'],
  ['psdp', psdp, 'percent: a share of the smallest side'],
  ['pwsdp', pwsdp, 'power: grows less than the screen'],
  ['fsdp', fsdp, 'fluid: from 0.8 to 1.2 times'],
  ['isdp', isdp, 'interpolated: half of the growth'],
  ['logsdp', logsdp, 'logarithmic: grows very slowly'],
  ['dgsdp', dgsdp, 'diagonal'],
  ['prsdp', prsdp, 'perimeter: width plus height'],
  ['ftsdp', ftsdp, 'fit: the design always fits inside'],
  ['flsdp', flsdp, 'fill: the design always covers'],
  ['dsdp', dsdp, 'density: pixels per dp'],
] as const;

export function Strategies() {
  const m = useDimenMetrics();
  const [value, setValue] = useState(16);
  const rows = STRATEGIES.map(([name, size, note]) => ({name, note, result: size(value)}));
  const largest = Math.max(...rows.map(row => row.result));
  return (
    <Card
      title="The 12 strategies"
      note={
        `${Math.round(m.screenWidthDp)} × ${Math.round(m.screenHeightDp)} dp, ` +
        `${m.orientation.toLowerCase()}, density ${+m.density.toFixed(2)}`
      }>
      <Choice
        options={[8, 16, 48, 120].map(n => [String(n), n] as const)}
        value={value}
        onChange={setValue}
      />
      {rows.map(({name, note, result}) => (
        <Row key={name} call={`${name}(${value})`} note={note} value={result} largest={largest} />
      ))}
    </Card>
  );
}
