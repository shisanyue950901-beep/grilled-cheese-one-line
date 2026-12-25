# One-Line Recipe for the Perfect Grilled Cheese Sandwich

A tiny contest entry that emits a single 198-character recipe line:

> Spread 1 tbsp mayo on the outsides of two ½-inch sourdough slices, press in 2 tsp grated Parmesan, fill with 1 oz each cheddar and Gruyere, and fry on low 4 minutes per side until golden and oozing.

## What it does

`main.ts` contains the recipe as a single string constant, asserts that it is non-empty and at most 200 characters (using `node:assert`, so a violation fails loudly with a non-zero exit), then:

1. creates the output directory if it does not exist,
2. writes the exact sentence plus a trailing newline to `<OUTPUT_DIR>/entry.txt` (`/output/entry.txt` by default),
3. prints the sentence plus a newline to stdout.

## How to run

Contest/default output location:

```sh
node main.ts
```

Local run with a relative output directory (the `OUTPUT_DIR` environment variable overrides the default `/output`):

```sh
OUTPUT_DIR=./out node main.ts
cat out/entry.txt
```

Requires Node.js 22.6+ (type stripping; verified on Node v24.22.1). No build step, no `package.json`, no `node_modules`.

## Dependencies

Uses only the Node.js standard library: `node:assert`, `node:fs`, `node:path`, and `node:process`. Nothing else is imported or installed.

## Character count

The sentence is 198 characters (including spaces and the single `½` character), comfortably under the 200-character limit. `entry.txt` is therefore 199 characters (200 bytes in UTF-8) including its trailing newline.

## License

MIT — see [LICENSE](LICENSE).
