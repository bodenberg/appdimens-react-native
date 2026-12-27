import React from 'react';
import {hsp, sem, ssp, useDimenMetrics, wsp} from 'appdimens-react-native';
import {logssp} from 'appdimens-react-native/logarithmic';
import {pwssp} from 'appdimens-react-native/power';
import {Card, Label, Row} from '../kit';

const SIZES = [
  ['ssp(14)', () => ssp(14), 'follows the font size of the device'],
  ['sem(14)', () => sem(14), 'ignores the font size of the device'],
  ['hsp(14)', () => hsp(14), 'follows the height'],
  ['wsp(14)', () => wsp(14), 'follows the width'],
  ['pwssp(14)', () => pwssp(14), 'grows less than the screen'],
  ['logssp(14)', () => logssp(14), 'grows slowly: long text'],
] as const;

export function TextSizes() {
  const {fontScale} = useDimenMetrics();
  return (
    <Card
      title="Text and font size"
      note={`Font size ${Math.round(fontScale * 100)} %. The numbers are what you see on the screen.`}>
      {SIZES.map(([call, size, note]) => (
        <React.Fragment key={call}>
          <Row call={call} note={note} value={size() * fontScale} />
          <Label fontSize={size()}>Breakfast is served one hour before arrival.</Label>
        </React.Fragment>
      ))}
    </Card>
  );
}
