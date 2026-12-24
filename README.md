# The light was on

A moth puzzle written in [Blood](https://blood-lang.org/) 0.0.21, played in the browser.

- `moth.blood` has the rules, level generator and hints.
- `moth_tests.blood` asks Blood's model checker to prove the moth never gets home. The counterexample is the solution. It does this for all 60 levels.
- `web.blood` exports the rules to WebAssembly. `page.html` draws them.

`./b` runs a command in the `blood-toy` container (`docker build -t blood-toy toolchain`).

    ./b blood pkg fetch
    ./b blood test
    ./build.sh          # writes dist/index.html
