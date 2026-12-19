# Fix proposals for the 19 Dec review

**Status (19 Dec): FILED on branch `claude/review-pass-2026-12-19`, not yet on `main`.** The user approved all of it. It was filed with three changes from the text below:

1. **#2 was replaced by the mews version.** Nathaniel never sees Alice in his mother's house. Josephine sees her privately (she uses the servants' stair) and sends her to watch from the mews. Sc 11 and Sc 14 happen in the mews. The sewing-girl cover was dropped. Alice's Ep 6 confession is a complete surprise again.
2. **#5: the ticket is held back until Ep 10 (showrunner move).** In Ep 6 Sc 13 Nathaniel reaches for it while Alice confesses, and keeps it. He hands it over on the cellar step in Ep 10, right after Alice tells him his mother killed Miriam. It confirms what the bridge was for (Jamie was leaving and Alice had a berth), and it pays off "Tomorrow you choose where" (Ep 1 Sc 8). At the ramp the ticket stays in Alice's pocket, and she offers the Lost One the ship instead. Holding it back also makes his keeping it part of the season's question: he "kept everything".
3. **#10: the wedding night.** Nathaniel spends it alone at the Tyburn terminus. That's why Tamara is still dressed on the stair before dawn (Ep 9 Sc 2), and why Byron says "Master Nat hadn't come home".

Also: `handoff/` was **kept and added to the map** as a newcomer digest, rather than archived, because the root README sends newcomers there. Its clock line was corrected. The tracker rebuild (#22) is still pending, because there's no Python on this machine. The VOICEPRESS files (#26) are untouched.

---

**Original proposal text follows.** These were proposals answering `review-pass-2026-12-19.md`, and the item numbers match it. Nothing goes into `canon/`, `characters/` or `episodes/` until you approve it. Approve items one by one, or by thread.

The fixes aren't meant to be separate patches. Most of them hang on four threads the season already has. Following those threads closes several holes at once and makes the story tighter rather than just patched.

---

## The four threads

### Thread 1: "Keep her from my father" (Nathaniel's motive, Eps 3–10)
Nathaniel never shelters the Lost One out of softness. He does it because **his father named the frost in Jamie's study before anyone asked him to**, and his father's first question that night was "did Jamie open anything?" Whatever came out of that ornament, Nathaniel wants to reach it before Eldgard does.
- This motive is already in canon, scattered: the shard (Ep 2), the Newgate demand "before Eldgard sees the record" (Ep 8), turning the wheel "the other way" (Ep 10).
- Fixes **#4, #5 and #6** make it one line from start to finish. The season-one promise, "hunts his brother's killer while sheltering her", then reads as a single motive rather than a contradiction.

### Thread 2: Names on paper ("what gets written down", a theme already listed in `season-one.md`)
Through the season, people's names keep ending up on paper:
- Grise's envelope with Nathaniel's name on it;
- Jennie's two signed statements;
- the custody book with two destinations;
- the carts in Tamara's name;
- the parish register;
- the heir paper;
- Alistair's ledger: "she gave her life freely".

Fix **#5** adds one piece of paper that starts the chain: **the three berths Miriam bought in Ep 1**. Fixes **#12** and **#19** use the same thread.

### Thread 3: Addresses (Alice's mistakes come home)
- The **Bounds room** is the address everyone knows: the Guard's parish check (Ep 5) and Grise.
- **Jennie's dyehouse room** is the one address nobody has. The only reason anyone ever finds it is that Alice mentioned it herself while fastening Josephine's cuff (Ep 4).

Fix **#3** makes Alice send the Lost One to Jennie's in Ep 7 *because* it's the safe address. That makes the Ep 8 trap crueller: the one place she thought was safe is the one she gave away herself.

### Thread 4: Buttons and cuffs (Alice's cover)
The season already runs a button motif:
- the children's buttons (Ep 2);
- the crooked waistcoat (Ep 3);
- Josephine's pearl cuff (Ep 4);
- stopping at two buttons (Ep 8);
- Tamara doing up Hector's cuff (Eps 8 and 9).

Fix **#2** gives Alice a real job that sits inside that motif: **she sews for Josephine**. That job is her cover, and it's the lie inside the lie.

---

## A. Logic breaks and canon conflicts

### #1. Hector never learns what the light is. (Keep the dossier; fix the world file.)
**Why this version:** it's more tragic, and it gives Tamara a secret her brother doesn't share. Hector dies thinking he's fighting a coal war. His sister has known since Ep 6 that the light is alive, and she never told him. "Two books, two houses, and each one shut on what it knows" (Ep 6 Sc 15) then becomes literally true. It's also the first time she keeps something from someone she loves, which rehearses what she later does with Nixon (Ada) and with Nathaniel (the beacon).

**Changes:**
- `canon/world-and-rules.md`, Factions → The Lambricks: replace "When he learns what the light is, he wants to own it" with: *"He wants the light dead and London on coal. He never learns what the light is. His sister does."*
- `canon/continuity-and-reveals.md`, setups and payoffs: change the row "The chief engineer's yield figures (Ep 4) → Lambrick learns the secret" to "→ Lambrick learns the light is **failing** (Ep 4)".

### #7. Who knows the light is alive: Tamara yes, the engineer no.
**Goes with #1.**
- **The engineer** knows the yield is dying, not why. In the Ep 4 tag, Eldgard reads the engineer's figures and makes the inference himself: *"At this yield, the mother won't see the winter out. When the mother dies, we use the child."* The engineer is no longer quoted.
- **Tamara** gets a row in `continuity-and-reveals.md` under *The light is Morgana*: "Tamara: Ep 6 (Eldgard: 'the mother', 'the child'), confirmed by the book (Ep 8). Never tells Hector."
- **What it adds:** her silence at the Ep 8 wedding breakfast is no longer a bride's nerves. She has known for two days that the thing in the pod is a mother. She keeps that from her husband just as she kept it from her brother.

### #2. Alice sews for Josephine, and Nathaniel knows it.
**The fix:** Grise's placement in Ep 2 comes with a cover job. Alice is Josephine's private sewing girl, paid out of Josephine's own purse. That's why she isn't on the staff ledger, a detail Ep 5 Sc 13 already uses.

**Where Nathaniel learns it:** Ep 3 Sc 9, the waistcoat scene, which is already about buttons. One extra exchange:
> "How did you find my workshop?"
> "I mend your mother's cuffs. Your address is on half her letters."

It's true, and it's the cover. He laughs, because of course his mother employs everyone.

**What this fixes:**
- **Ep 5 Sc 6.** Nathaniel hears that his mother's sewing girl is waiting upstairs. That's ordinary, and nothing jars.
- **Ep 6 Sc 13.** The confession gets sharper: *"The sewing was the cover. The job was you."* He knew she worked for his mother. He didn't know what the work was. "Paid. All of it?" lands harder.
- **Ep 4 Sc 8.** Alice's boast to Grise, "I lace the mistress's sleeves myself", is now literally her job. She's showing off her cover in front of the laundry, and that's why Grise files it away.
- **Ep 8.** "Josephine expects Alice to dress her for the wedding" is already canon. It now follows from the job.

**Logic check:**
- Would Nathaniel hide the sisters with his mother's employee? He hides them *with Alice*. Alice is the one guarding the girl, and that's exactly why he trusts her.
- One line in Ep 4 lets him name the risk: *"Does my mother know about her?" "Your mother knows what I tell her."* It's true both ways.

### #3. Ep 7: the Bounds room is the known address. Make the danger part of the scene.
**Keep the stair.** The Lost One walking home on Miriam's feet and waiting without a key is your beat, and it stays.

**The fix:**
1. **Why nobody comes (Sc 6–8).** When Byron puts his name to "the green came up through the floor before the girl arrived", the relief clerks pass it along the street. The mob is told the Frost Killer is at the canal basin, and every Lantern goes there for the riot (Sc 7). Gin Lane is left to the relief carts.
   - This ties Byron's testimony to the plot: his first act of speaking up clears the street the Lost One walks home through.
   - Add one line to Sc 8: the Bounds stair is in the row that's still standing, and it **faces the crater**. The Lost One waits with her back to the door, looking at the washhouse that isn't there.
2. **Why Alice sends her to Jennie's (Sc 10).** Add one line: *"This room's on their list. Jennie's isn't. Go to Jennie."* Sending her away is now both heartbreak and the safe move.
3. **The payoff (Ep 8 Sc 4).** Alice realises she put Jennie's room on Josephine's list herself, in Ep 4. The trap from Ep 4 closes on her own words.

### #4. Ep 3: write the scene where Nathaniel decides. (New Sc 7b, "The workshop door".)
This is the missing beat between "it is Nathaniel's turn to decide" and "One finger".

**Proposed scene:**
- Nathaniel was at Leadenhall (Sc 5), two stalls from Alice, and he saw the frost go up. Now two women are at his workshop door. One has a nosebleed and her hand is frozen into a fist. The other has a knife out.
- His gauntlet coil hums on the bench when the girl comes near. It's the same hum as Jamie's study, and the imprint flickering is part of the Eps 3–5 thread.
- Alice: *"Call the Guard, then."*
- Nathaniel: *"My father named the frost in my brother's room before anyone asked him. If the Guard takes her, he gets her first."* He steps back from the door. *"I want her first."*

**Why it works:**
- It's selfish and righteous at once, which is Nathaniel.
- It's the seed of Thread 1. It pays off in Ep 5 (he refuses to give her up), Ep 8 ("before Eldgard sees the record") and Ep 10 (he turns the wheel the other way).
- "I want her first" also hits the season's question, *is keeping someone the same as loving them?* He starts out keeping her as evidence, and he ends up letting her be free.

### #5. The three berths: how Nathaniel connects Miriam to Jamie. (Fixes #5 and starts Thread 2.)
**The seed is already in canon:** Ep 1 Sc 9–10. Miriam buys three berths on the dawn packet, for herself, Jamie and Alice, and shows Jamie the tickets in the coach.

**The fix:**
- **Ep 1 Sc 10.** Miriam gives Jamie his ticket. One gesture.
- **Ep 2 Sc 14.** In the study Nathaniel finds the shard. In Jamie's coat on the back of the door he finds **a packet ticket: Southampton, dawn, three berths: J. Harding, M. Bounds, A. Bounds.** He pockets both. Both go into the lie he tells Nixon ("Was anything disturbed?" "No.").
  - Jamie was leaving, and Nathaniel never knew. His grief now carries a second betrayal: his brother was getting out without him.
- **Ep 3.** Alice calls the girl "Miriam", and "Bounds" is on Grise's envelope. The names click for Nathaniel. That gives him a second reason to open the door in #4: this is the woman his brother was running away with.
- **Ep 4 Sc 3.** "Did Jamie ever show you this?" is now the obvious question to ask.
- **The payoff, Ep 6 Sc 13.** After Alice puts Grise's envelope on the bench, Nathaniel puts the ticket beside it. Two pieces of paper with names on them: one paid to watch him, one bought to save her. *"Your sister bought you a berth. She was coming back for you."*
  - It answers "Go back for my sister" (Ep 1).
  - His "We take a train north" turns out to repeat Miriam's escape plan. It's also Josephine's mirror, a girl getting out by way of a Harding.
  - It makes Ep 7 worse for Alice: she learns Miriam was coming back for her, and then that Miriam died.
- **A possible echo, Ep 10 Sc 12 (your call):** Alice has the ticket in her pocket at the ramp. She doesn't use it. She offers the ship instead.

**Continuity row:** "Miriam and Jamie meant to run (the berths): Josephine (black wax), Nathaniel (Ep 2, the ticket) → Alice (Ep 6)."

### #6. Ep 6: Nixon doesn't follow him over the roofs. He's already there.
**The fix, in Sc 10:**
- Nathaniel stops at the chimneys and checks the street. It's empty. He's lost the tail, and he goes left.
- Cut to Nixon, already two roofs ahead, sitting on a parapet in the snow. He didn't follow. He knew. *"You always went left at the chimneys."* (He says it to himself, so Nathaniel doesn't hear.)

**Why:** Nathaniel isn't careless; he does everything right. What beats him is the friendship. Nixon knows him too well, and that's what makes the Ep 5 break hurt.

### #8. Ep 6: Tamara argues about the branch at the morning meeting.
**The fix, in Sc 1:**
- Tamara has the engineer's figures. She puts her finger on "fractured district housing" next to Gin Lane: *"Drain the branch before you cut it, or it goes."*
- Eldgard: *"Next estimate."* Then her existing question: "And when do they come back on?"
- The corridor scene (Sc 2) now works as written. In Sc 16 she asks a second time, and sends her runner.

**How it ties in:** in Ep 7 she sees Hector's Gin Lane audit in his drawer. She realises she argued from a guess, while her brother had the **proof** locked away and said nothing. That sets up "You knew this street would go" (Ep 9). She was right with nothing in her hands; he had the evidence and stayed silent.

---

## B. Seams

### #9. Nixon's coat: he gives it back, then has to take it.
**Ep 7 Sc 13.** Nixon comes in wearing the coat. Before he says anything he takes it off and lays it on the bed between them, giving it back. *"You chose this."* … *"The rest is me."* She doesn't answer. She picks the coat up and holds it out. He takes it, because it's freezing.

The rejection is undone by the cold. This matches "the coat handed back (Ep 7)" in her dossier, and it means he's wearing it across the street in Ep 10.

### #10. Ada's stair: move it whole into Ep 9.
- **Ep 8 Sc 13** keeps the yard: Nixon sends Nathaniel and Alice to the terminus for the first train *at first light*. Cut the second paragraph (Ada reading the destination upside down).
- **Ep 9 Sc 2** opens with that paragraph, at 05:00 on Sunday. Nixon checks the departure. Ada reads it upside down. She takes her lamp up toward Eldgard's rooms, and then the stair as written.
- Ep 8 still ends on the Morgana tag, "My child."

**Also fix Ep 9 Sc 7.** "Their first minute face-to-face since Ep 7's door" can't be right, because they run for the station together in Ep 8. Proposal: Nathaniel spends his wedding night alone at the terminus, waiting for the first train with the gauntlet unbuckled. This matches Byron's line "Master Nat hadn't come home" (Ep 9 Sc 10). Alice goes back to Jennie's empty room and sits in the one chair. They meet at dawn, and it's *their first minute alone since Ep 7's door*.

### #11. Ep 8: the Shadwell–Mayfair run.
- **Nixon** takes a Guard cab both ways.
- **Jennie** rides the van's rear step the Vykra way, which is how she keeps up.
- **Retime it:** arrest about 08:45, station about 09:30, Jennie at Harding House about 09:40. The flower errand covers the gap. Alice is back and at the second button when Jennie arrives.
- Update the clock row in `continuity-and-reveals.md` to match.

### #12. Tamara keeps her name on purpose.
- **Ep 8 Sc 9.** She signs the register "Tamara Lambrick". The priest pauses. She says: *"The coal's in my name. It stays there."*
- The Duke's "Miss Lambrick" (Ep 9) is then deliberate respect, and it turns "Whose name is on the East's carts?" into a pun.
- **Hector's line in Ep 9 Sc 6 changes** from "She's a Harding now" to: *"She kept our name. If she dies, her contracts come home, and home is me."* That makes his motive tighter.
- The heir paper reads "Tamara Lambrick", and that's the same name she refused to give up at the altar.

### #13. Alice's hands are burned by the Lost One's cold.
- **Ep 9 Sc 9.** When the frost leaps across the restraints (dual resonance), Alice is holding the straps. The frost goes through the leather and into her hands.
- **Ep 10 Sc 8.** Change "burned from the wheel" to "burned from the straps".

Now both of their hands are marked by the same cold: his took two fingers, hers took the skin. "Burned hand in ruined hand" means both of them paid for her.

### #14. Morgana and the Lost One spend the night on the gallows field.
**A new silent beat, Ep 10, between Sc 7 and Sc 8:**
- Tyburn field, above the Works, in the dark and the snow. Morgana sits where the gallows stood, too weak to go farther, waiting for what the beacon called. The Lost One sits beside her.
- The Lost One holds one of Miriam's red mittens in her bare hand and turns it over.
- No words; Morgana stays in the background.

That's where the ship lands, so the ramp scene is already set up. Alice doesn't know where they are until the ship's shadow shows her (Sc 9 as written).

### #15. Ep 10: Nathaniel watches the carts from the ground, not the terrace.
- Move him from the Harding terrace to the cellar mouth in Shadwell (Sc 7), between stretchers.
- The first Lambrick cart stops in front of him, and the family he just carried up is warmed by his nemesis's coal.
- It's closer, and it's the right street.

### #16. Ep 10 Sc 7: put the Royal Engineers first.
Open Sc 7 at dusk with the Engineers' lanterns finding the man in crystal. Then go into the first night. It's in story order, and the eyes following the lanterns set the mood for the cold that comes next.

### #17. Ep 6 Sc 8: the line becomes "Forty years for one of them, thirty for the other, and neither of them with a drop of Harding blood."

### #18. Write the three missing scenes.
- **Ep 2, "The tea urn"** (place it after Sc 8): Eldgard watches Tamara write the hour on the tally. *"Your father has a clever daughter. Does he know?" "He knows my price." "That isn't the same thing."* This sets up Ep 6, when he trusts her with the book.
- **Ep 4 Sc 8:** Grise says *"Jennie. Walk them out."* Then, once they're at the door: *"…and follow them."* This lines up with Ep 5 Sc 1 and with Jennie's dossier.
- **Ep 5, new Sc 15, "Find her"** (the tag): written straight from the beat list, which already contains the full scene.

### #19. The thread grid in `season-one.md`: under Ep 9, the "killer" row should read "Jennie signs against Josephine".

### #20. `tamara-lambrick.md`: change "telling Nathaniel where the prisoner is" to "giving Nixon the Hargrave pages".

### #21. "Aura moments" becomes **"Alice's edge moments"**. The aura stays a Harding-blood term only. (A one-word change in `season-one.md`.)

---

## C. Housekeeping (no story decisions involved)
- **#22, the tracker:** I can update its HTML by hand to the new canon. Or you can install Python and run the build script.
- **#23:** update the status line in `PROJECT.md`.
- **#24:** move `handoff/` into `archive/`. Point `season-one.md` at `PROJECT.md` for what's open instead.
- **#25:** remove the blank line that splits the timeline table.
- **#26:** move the VOICEPRESS files out of this repo, or leave them untracked.

---

## How the fixes depend on each other
- **#1 and #7** go together: Hector never knows, and Tamara does.
- **#2** depends on Ep 3 Sc 9. **#4 and #5** both land in Ep 3 and should be written together.
- **#5** pays off in Ep 6 Sc 13, the same scene as #2's sharper confession. Write both at once.
- **#3** feeds Ep 8 Sc 4, and **#11** retimes that same morning.
- **#10 and #13** both touch Ep 9. **#14, #15 and #16** all touch Ep 10.
