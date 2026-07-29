# onenote-converter (isolated)

Rust crates (parser, parser-macros, parser-utils, renderer) extracted from
Joplin's packages/onenote-converter for standalone WASM compilation.

- Source: https://github.com/laurent22/joplin
- Commit: 3c313a5b42c790bda09207d01b9fe6381fffa671
- Build: `wasm-pack build --target nodejs --release ./renderer`
  (Rust 1.85+, wasm-pack — no yarn/npm needed)