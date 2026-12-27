/** Quadratic regular expressions took seconds with these inputs; linear code takes a few milliseconds. */
import {DimenStyleSheet} from '../src';
import {parseStrategiesDocument} from '../src/custom';

const quick = (run: () => unknown): void => {
  const start = Date.now();
  run();
  expect(Date.now() - start).toBeLessThan(1000);
};

test('a style value with a very long run of digits is read in linear time', () => {
  const digits = '0'.repeat(200000);
  quick(() => expect(DimenStyleSheet.resolve(digits)).toBe(digits));
});

test('an unclosed string in a strategies document is refused in linear time', () => {
  const none = () => undefined;
  quick(() =>
    expect(() => parseStrategiesDocument(`"${'\\"'.repeat(200000)}`, none)).toThrow(SyntaxError),
  );
  expect(() => parseStrategiesDocument('['.repeat(65), none)).toThrow(/nested more than 64/);
  const quoted = `{"id":"${'['.repeat(100)}\\"${'{'.repeat(100)}"}`;
  expect(() => parseStrategiesDocument(quoted, none)).not.toThrow(/nested/);
});
