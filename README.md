# The light was on

A moth puzzle written in [Blood](https://blood-lang.org/) 0.0.21, played in the browser.

**[Play it](https://natevick.com/blood/the-light-was-on/)**

- `moth.blood` has the rules, level generator and hints.
- `moth_tests.blood` asks Blood's model checker to prove the moth never gets home. The counterexample is the solution. It does this for all 60 levels.
- `space.blood`, `room.blood` and `flight.blood` are the path tracer, the room and the moth. Each bulb is traced into its own layer.
- `fate.blood` maps every reachable position. Tests check it against the model checker.
- `band.blood` synthesises the soundtrack and sound effects.
- `web.blood` exports it all to WebAssembly. `page.html` runs it across web workers.

`./b` runs a command in the `blood-toy` container (`docker build -t blood-toy toolchain`). `toolchain/install.sh` is Blood's own installer, under the license beside it.

    ./b blood pkg fetch
    ./b blood test
    ./build.sh          # writes dist/index.html

`node tools/shot.mjs moth.wasm 20 out` renders night 20 to PNG files. `tools/audio.mjs` measures the soundtrack.
`tools/play.mjs . 1 60` taps through the nights in Chrome and needs `playwright-core`.

## License

[MIT](LICENSE)
