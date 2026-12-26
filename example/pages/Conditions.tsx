import React from 'react';
import {
  DimenStyleSheet,
  DpQualifier,
  Orientation,
  UiModeType,
  hdp,
  scaledDp,
  sdp,
  sdpMode,
  sdpPh,
  sdpPx,
  sdpQualifier,
  sdpRotate,
  sdpScreen,
  sdpa,
  sdpi,
  useDimenMetrics,
  wdp,
  wdpLh,
} from 'appdimens-react-native';
import {spaceH, spaceSw, spaceW} from 'appdimens-react-native/percent';
import {Card, Row} from '../kit';

// Declared once, read anywhere.
const avatar = scaledDp(48)
  .screen(UiModeType.TELEVISION, 96)
  .screen(DpQualifier.SMALL_WIDTH, 600, 72)
  .screen(Orientation.LANDSCAPE, 40);

export function Conditions() {
  useDimenMetrics();
  return (
    <>
      <Card title="Which side it follows">
        <Row call="sdp(16)" note="smallest side: the same when you rotate" value={sdp(16)} />
        <Row call="hdp(16)" note="height" value={hdp(16)} />
        <Row call="wdp(16)" note="width" value={wdp(16)} />
        <Row call="sdpPh(16)" note="smallest side, but height in portrait" value={sdpPh(16)} />
        <Row call="wdpLh(16)" note="width, but height in landscape" value={wdpLh(16)} />
        <Row call="sdpa(16)" note="corrected by the aspect ratio" value={sdpa(16)} />
        <Row call="sdpi(16)" note="not scaled in a split window" value={sdpi(16)} />
        <Row call="sdpPx(16)" note="in physical pixels" unit="px" value={sdpPx(16)} />
        <Row
          call="'16sdp'"
          note="as text, in DimenStyleSheet"
          value={Number(DimenStyleSheet.resolve('16sdp'))}
        />
      </Card>
      <Card title="Another value for some windows">
        <Row call="sdpRotate(80, 50)" note="50 in landscape" value={sdpRotate(80, 50)} />
        <Row
          call="sdpMode(16, 24, TELEVISION)"
          note="24 on a TV"
          value={sdpMode(16, 24, UiModeType.TELEVISION)}
        />
        <Row
          call="sdpQualifier(16, 24, SMALL_WIDTH, 600)"
          note="24 from 600 dp on"
          value={sdpQualifier(16, 24, DpQualifier.SMALL_WIDTH, 600)}
        />
        <Row
          call="sdpScreen(16, 40, TELEVISION, SMALL_WIDTH, 540)"
          note="40 on a TV of at least 540 dp"
          value={sdpScreen(16, 40, UiModeType.TELEVISION, DpQualifier.SMALL_WIDTH, 540)}
        />
        <Row
          call="scaledDp(48).screen(…).sdp"
          note="96 on a TV, 72 from 600 dp on, 40 in landscape"
          value={avatar.sdp}
        />
      </Card>
      <Card title="A share of the window">
        <Row call="spaceW(10)" note="10 % of the width" value={spaceW(10)} />
        <Row call="spaceH(10)" note="10 % of the height" value={spaceH(10)} />
        <Row call="spaceSw(10)" note="10 % of the smallest side" value={spaceSw(10)} />
      </Card>
    </>
  );
}
