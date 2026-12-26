// An oxlint plugin: every file opens by saying what it's for, and every switched-off rule says why.
// It's plain JavaScript because Node won't run TypeScript from node_modules, where other projects would install it.
// @ts-check
/** @import { RuleTester } from 'oxlint/plugins-dev' */
/** @typedef {Parameters<RuleTester['run']>[1]} Rule the shape oxlint expects of a rule */

const SHORTEST_DESCRIPTION = 30;
const SWITCH_OFF =
  /^\s*(?:oxlint-disable|eslint-disable|@ts-(?:ignore|expect-error|nocheck)|prettier-ignore)/;
const HAS_REASON = / -- \S.{9,}/;

/** @type {Rule} */
const fileDescription = {
  meta: {
    type: 'suggestion',
    docs: { description: 'Open every file with a // comment that says what it is for' },
    schema: [],
  },
  create: (context) => ({
    Program() {
      const [opening] = context.sourceCode.getAllComments();
      const isDescribed =
        opening?.type === 'Line' &&
        opening.loc.start.line === 1 &&
        opening.value.trim().length >= SHORTEST_DESCRIPTION;
      if (isDescribed) return;
      context.report({
        loc: { line: 1, column: 0 },
        message: `Open with a // comment of ${SHORTEST_DESCRIPTION} characters or more that says what this file is for.`,
      });
    },
  }),
};

/** @type {Rule} */
const disableReason = {
  meta: {
    type: 'suggestion',
    docs: { description: 'Say why beside every comment that switches a rule off' },
    schema: [],
  },
  create: (context) => ({
    Program() {
      for (const comment of context.sourceCode.getAllComments()) {
        if (SWITCH_OFF.test(comment.value) && !HAS_REASON.test(comment.value)) {
          context.report({
            loc: comment.loc,
            message: 'Say why the rule is switched off, after " -- ".',
          });
        }
      }
    },
  }),
};

export default {
  meta: { name: 'readable-comments' },
  rules: { 'file-description': fileDescription, 'disable-reason': disableReason },
};
