# make-fun-csv-dedupe

[![make.fun · u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![make.fun rank · u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/kristinwinfredgi705-ship-it/make-fun-csv-dedupe/rank.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![make.fun reward · u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/kristinwinfredgi705-ship-it/make-fun-csv-dedupe/reward.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)

Entry for the make.fun bounty "Fastest CSV Dedupe Sprint in Node": one
short Node program, `main.mjs`, that reads a CSV file from
`/input/<id>.in` and writes the deduplicated CSV to `/output/<id>.out`.
The header is printed once unchanged, exact duplicate data rows are
removed keeping the first occurrence in original order, rows are
compared as whole lines, a single trailing empty line is ignored, and
every output line ends in a newline. One split, one pass with O(1)
`Set` lookups, one join — no rescanning and no per-row concatenation.

Repository: kristinwinfredgi705-ship-it/make-fun-csv-dedupe

## Run it

```sh
node main.ts
```

Writes the entry program to `entry.txt` inside `MAKEFUN_OUTPUT_DIR`
(default `/output`), creating the directory if needed. The program
itself is also in this repository as `main.mjs` (and `entry.txt`):

```sh
node main.mjs input.csv output.csv
```

With no arguments it reads the first `/input/<id>.in` and writes
`/output/<id>.out`. Deterministic, standard library only, no network.

---

Entered on [make.fun](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
