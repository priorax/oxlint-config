// Runs each rule of the plugin over short samples, some it should accept and some it should report.
import { RuleTester } from 'oxlint/plugins-dev';
import { describe, it } from 'vitest';
import plugin from './plugin.js';

RuleTester.describe = describe;
RuleTester.it = it;

const tester = new RuleTester({ languageOptions: { parserOptions: { lang: 'tsx' } } });
const UNDESCRIBED = [{ message: /Open with a \/\/ comment/, line: 1 }];
const UNEXPLAINED = [{ message: /Say why the rule is switched off/ }];

tester.run('file-description', plugin.rules['file-description'], {
  valid: [
    {
      name: 'accepts a first line that says what the file is for',
      code: '// Works out what each flip made after tax.\nexport const tax = 2;',
    },
  ],
  invalid: [
    { name: 'reports no comment', code: 'export const tax = 2;', errors: UNDESCRIBED },
    {
      name: 'reports a comment too short to say anything',
      code: '// Tax.\nexport const tax = 2;',
      errors: UNDESCRIBED,
    },
    {
      name: 'reports a description that comes after the first line',
      code: 'export const tax = 2;\n// Works out what each flip made after tax.',
      errors: UNDESCRIBED,
    },
  ],
});

tester.run('disable-reason', plugin.rules['disable-reason'], {
  valid: [
    {
      name: 'accepts a switched-off rule with a reason',
      code: "// oxlint-disable-next-line no-var -- the browser's own name\nvar top = 1;",
    },
    {
      name: 'accepts a string that only looks like one',
      code: "export const sample = '// oxlint-disable-next-line no-var';",
    },
  ],
  invalid: [
    ...[
      '// oxlint-disable-next-line no-var',
      '/* eslint-disable no-var */',
      '// @ts-expect-error',
      '// prettier-ignore',
    ].map((comment) => ({
      name: `reports ${comment} with no reason`,
      code: `${comment}\nexport const tax = 2;`,
      errors: UNEXPLAINED,
    })),
    {
      name: 'reports a reason too short to explain',
      code: '// oxlint-disable-next-line no-var -- needed\nvar tax = 2;',
      errors: UNEXPLAINED,
    },
    {
      name: 'reports one inside markup',
      code: 'export const Row = () => <b>{/* oxlint-disable-next-line no-var */}</b>;',
      errors: UNEXPLAINED,
    },
  ],
});
