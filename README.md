# oxlint-config

The lint rules every project shares, run by [oxlint](https://oxc.rs): Airbnb's style guide with its React and
accessibility rules, our own readability limits, and two rules about comments.

- `oxlintrc.json`: every rule, with the reason beside anything that differs from Airbnb.
- `plugin.js`: the comment rules. `readable-comments/file-description` wants a first line that says what the file is for,
  and `readable-comments/disable-reason` wants a reason beside every rule that's switched off.

## Use it in a project

1. Install a release: `npm install --save-dev --save-exact oxlint "github:priorax/oxlint-config#v1.0.0"`
2. Extend it in `.oxlintrc.json`:

```jsonc
{
  "extends": ["./node_modules/oxlint-config/oxlintrc.json"],
  "env": { "browser": true, "es2024": true },
}
```

Two things to know:

- `env` isn't inherited, so each project sets its own.
- Setting a rule again replaces its options, it doesn't add to them. To add an entry to a list, repeat the list.

The rules leave layout to Prettier and types to TypeScript in strict mode, so a project needs both.

## Change a rule

Edit it, then run `npm test`, `npm run lint` and `npm run typecheck`. Raise the version in `package.json` and tag the
commit (`v1.1.0`). Each project gets the change when it moves to the new tag.
