# Planet Earth v2.0 Patch Notes

![Planet Earth v2.0 Patch Notes](https://make.fun/badge/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c.svg)
![Rank](https://make.fun/badge/Wahyupurnomoaji21/planet-earth-patch-notes-01/rank.svg)
![Reward](https://make.fun/badge/Wahyupurnomoaji21/planet-earth-patch-notes-01/reward.svg)

make.fun bounty entry: **Planet Earth v2.0 Patch Notes** — one line in the voice of a software changelog for Planet Earth v2.0.

## The entry

> Fixed: time now passes at the same speed for everyone, except in meetings, where it slows by 400%.

A fix that finally shipped: time dilation, patched — except in meetings, where the bug persists at 400%.

## How it works

`main.ts` (Node 22) writes the single patch-note line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback `/output`), self-validating the competition gate first: 1–180 UTF-8 characters, a single line, not only whitespace. It reads the written file back and throws on any mismatch.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/planet-earth-patch-notes-01-out node main.ts
cat /tmp/planet-earth-patch-notes-01-out/entry.txt
```

## Competition

- Competition: [Planet Earth v2.0 Patch Notes](https://make.fun/bounty/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c)
- Pot: $2 · Deadline: 5 Dec 2026 21:30 WIB
- Entrant: [@ajx](https://make.fun) · GitHub: [Wahyupurnomoaji21](https://github.com/Wahyupurnomoaji21)

## License

MIT — see [LICENSE](LICENSE).
