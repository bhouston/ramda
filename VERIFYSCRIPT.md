# VerifyScript study of Ramda

This branch adds contracts to the source for a [VerifyScript case study](https://github.com/bhouston/verifyscript/tree/main/studies/expansion). Run the following commands from the project root with the VerifyScript CLI on your path.

```sh
vsc check --isolated source/internal/_nth.js source/internal/_objectIs.js source/internal/_identity.js
```

Expect 3 verified functions and zero diagnostics. The checks cover relative indexing of integer arrays, numeric SameValue comparison and identity on strings. Currying and public dispatch are outside the proofs.
