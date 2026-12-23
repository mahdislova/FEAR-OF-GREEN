# The Green Gallows

A ten-episode gothic drama. London, November 1889. The whole city glows green, and the light is a living thing in a freezer, stolen by a family that broke its word.

## Where everything lives

| Folder / file | Owns | Never put here |
| --- | --- | --- |
| `canon/world-and-rules.md` | The secret, the history, the technology, the rules, places, factions | Episode beats, character arcs |
| `canon/season-one.md` | The promise, the five changes, the episode summary table, the four threads, the cold opens | Scene detail, character biographies |
| `canon/continuity-and-reveals.md` | Timeline, who knows what and when, the reveal schedule, setups and payoffs | Anything that isn't a fact about time or knowledge |
| `characters/*.md` | One dossier per character: look, want, lie, secret, arc ladder, relationships, key lines | Plot outlines |
| `episodes/episode-NN.md` | One episode: its change, foreground and background, beats, and (later) numbered scenes | World rules or character biographies |
| `drafts/claude/` | Claude's new drafts and proposals. **Not canon.** (Earlier drafts are superseded and archived.) | Anything finalized |
| `tracker/` | The season tracker HTML, generated from canon by `tracker/build_tracker.js` (Node; `build_tracker.py` is the Python twin). A view, never a home for facts | New facts |
| `board/` | The user's scene board and its exports: the user's own writing | Claude's text |
| `reference/` | Craft material: the writers' room guide, `edit-and-sound-grammar.md` | Canon |
| `handoff/` | A short newcomer summary of canon. A digest, never a home for facts; where it differs, canon wins | New facts |
| `archive/` | **Superseded. Not the story.** The old season, early reboot logs, and Claude's superseded drafts. Where it conflicts with canon, canon wins | Anything new |

**One fact, one home.** If you need a fact from another file, point to it; don't copy it.

## Status

- Lore rebuilt and locked.
- Season spine locked: every episode has its change, foreground, heaviest moment and tag.
- **Canon rule:** only what the user writes or finalizes is canon. Claude's earlier scene drafts are superseded and archived.
- **Narrative upgrade pass merged into `main` and pushed (`e4d8ee8`, on top of `5f4f1a0`):** dual-resonance pod rule, five connective-tissue motifs, Ep 8 clock cues, action-weight grounding, Ep 6/9 edit cues, and `reference/edit-and-sound-grammar.md`.
- **19 Dec review and fixes** (branch `claude/review-pass-2026-12-19`): the findings are in `drafts/claude/review-pass-2026-12-19.md`, and what was filed is in `drafts/claude/review-fixes-proposal-2026-12-19.md`. The main changes are Jamie's packet ticket (Eps 1–10), the workshop-door motive (Ep 3), Alice kept out of Nathaniel's sight at Harding House (Ep 5 mews), Hector never learning what the light is, and Tamara keeping her name.
- **23 Dec development pass** (branch `claude/story-verdict-2026-12-22`): the revised episodes are filed in `episodes/`, and the character and canon files match them. What changed is in `drafts/claude/revised-episodes/CHANGES.md`. **`main` still has the older version,** and stays that way until the writer has reviewed the revised episodes and the screenplay pages.
- **Next:** scenes, one at a time, starting with Ep 1 Sc 11 (`drafts/claude/episode-01-scene-11-preparation.md`). The season structure isn't reopened unless a scene exposes a real break.
- The season tracker (`tracker/green-gallows-season-tracker.html`) is generated from canon; rebuild it with `node tracker/build_tracker.js` after canon changes.
- The showrunner tracker (`tracker/green-gallows-showrunner-tracker.html`) is the fuller one. Rebuild it with `node tracker/build_showrunner.js`. Scene text, dossiers, world and ledger come from canon; its short summaries, tags, secrets, objects and bonds are notes kept in `tracker/showrunner/`, not canon, and need updating by hand when a scene changes.

## Open questions

- Whether Nathaniel knows what opening the pod will call (the beacon).
- Marsh's arrest date; Nixon's mother's name.
- The Lantern Hymn: keep it, and is it Morgana's lullaby?
- **The intern merge (`claude/intern-merge`):** your calls are listed in `drafts/claude/intern-merge-review.md`.

## Settled

These used to be open. The answers are unchanged.

- The writer's plot twist: given and placed. Hector orders Tamara killed; Ajax sells him to her; she kills him in the Gin Lane crater (Ep 9 tag).
- **Ep 3:** the cold open: the Essex marsh line, Nixon's scarf.
- ~~Byron's secret~~ dropped. Ep 5 is titled **The Second Statement**.
- **Ep 7 staging:** Nathaniel arrives at the Bounds room from Ren's table. The Lost One walks home from the riot on Miriam's feet and waits on the stair without a key ("The stair").
- The tag at the end of Episode 9: Tamara kills Hector in the Gin Lane crater. (The fracture across Morgana's glass closes the vault scene before it.)
- Josephine's fate: Grise takes her downriver in the first dark night (Ep 10). They flee together. Season 2.
- The scale and staging of the ship's damage in Episode 10: it comes down over Tyburn; its wake bursts the dead lamps, street after street.
- The book Miriam stole from the Lambrick Narrows consignment (Ep 1): Hector's private audit proving the Gin Lane housings are fractured; Grise sells it back (Ep 4); Hector says nothing (Ep 6).
- The chief engineer's name: **Silas** (locked; his Ep 1 tag scene remains cut).
- ~~The aura~~ cut (December 2026 development pass).
