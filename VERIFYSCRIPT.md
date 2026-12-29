# VerifyScript study of Ramda

Run `sh verify-study.sh` from this checkout with the [VerifyScript CLI](https://github.com/bhouston/verifyscript) on your path. Set `VSC` to use a specific executable.

The 54 checks include arithmetic, argument order, comparisons, negative offsets, loop boundaries and first and last matches. The branch lifts selected callbacks out of currying and dispatch expressions and extracts index calculations. The exported API still applies the original wrappers. The proofs cover the named helpers in isolation, under their individual type, range and callback assumptions.

Run `npm run spec` after installing development dependencies to exercise the public API. The study reproduces two separate boundary failures in the [case study report](https://github.com/bhouston/verifyscript/blob/main/packages/docs/docs/case-studies/ramda.md).
