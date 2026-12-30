# Remquest

Turn RemNote flashcard reviews into a 16-bit RPG. Today's due cards are a
monster with hit points, every card you know takes it down a notch, and the day
is over when it falls.

Nothing in here makes reviewing lighter. It makes it clearer how far along you
are, and gives you a reason to come back tomorrow.

## Features

🐉 **Boss of the day.** Your due-card load, drawn as one of 46 hand-made
monsters. Its HP is the work ahead, and the damage you deal depends on how well
you answered, not on how fast. Which creature turns up depends on how heavy the
day is compared to *your* usual one, so a real boss stays rare: roughly one day
in eleven, and one in five when the pile is brutal.

⚔️ **Battle HUD in the queue.** HP and XP bars, damage numbers rising off the
monster, combo counter, day streak. Optional chiptune sounds.

🐣 **Companions.** Sixteen of them, three poses each, and sixteen accessories to
dress them in. Yours stands in front of the monster and lunges at every card you
complete.

🎯 **Daily quests.** Three drawn every day from a deck of eighteen, so the goals
change instead of becoming wallpaper. Their targets follow your usual day: ten
cards or two hundred, they ask for a normal effort.

🏆 **Deeds and bestiary.** Permanent milestones, and a 46-monster collection:
dark silhouette until you meet it, full colour once you take it down, and a story
that opens page by page as you beat it again. A golden version turns up about one
day in forty, and six seasonal bosses come back every year.

🏠 **Refuge.** A room of your own: the companion lives in it, trophies go up on
the wall, the light follows the clock. It never asks for anything.

📅 **Exam countdown.** Decks with an exam date show the days left.

🎨 **Shop.** 142 things to collect in four rarities: screen themes, companions,
battlefields, attack styles, chests, crest frames, sound sets, accessories,
furniture and music. Plus streak tokens, never stat boosts. A perfect day pays 35 coins;
small things cost 50 to 140, themes and companions 150 to 350.

🎵 **Study music.** 24 tracks that loop without a seam: lo-fi, medieval lo-fi,
flutes and nature. No lyrics, no files to download: the plugin plays them itself.
Listen before you buy, then keep the small player open while you study.
[What the research does and does not say](docs/music.md).

🌍 **Italian and English**, following RemNote's language unless you pick one.

## How it works

1. Open the review queue as usual. A game strip appears above the cards.
2. The monster's HP comes from the queue itself — whatever RemNote lined up for
   you today, so the number always matches the app. It is therefore unknown
   until you start a session. Each answer deals damage: 5 to 10 XP and 3 to 7
   damage depending on the button you press, doubled on a 20% critical hit.
3. The first card of the day pays 60 XP for showing up. The first time each card
   falls that day it pays a bonus too: 10 XP for the first ten cards, 5 up to
   thirty, 2 up to sixty. After that every answer still pays in full.
4. Complete quests, take down the boss, earn coins.
5. At local midnight, or at the later hour you choose, the day resets. The streak, the deeds and the bestiary do
   not.

Writing notes also pays: 10 XP per five-minute block, up to 60 a day. The
cap is there because the point is not to grind.

## The panel

Click **Remquest** in the sidebar. It opens as a floating box and stays put
while you move around; click again to close it, or use the × in its corner.
Drag it by the dotted strip along its top edge and it opens there next time; it
cannot be dragged off screen, and the command *Remquest: bring the panel back*
puts it in the corner if it ever ends up somewhere you cannot reach.

- **Journal**: level, XP today, cards done, streak, boss of the day, exams
  ahead, three daily quests
- **Chronicle**: the last thirty days as a strip, plus permanent deeds
- **Bestiary**: all 46 monsters, met and defeated
- **Refuge**: your companion's room, furniture and trophies
- **Shop**: coins, next unlock, four departments with a live preview
- **Settings**: language, when the day starts, and wiping your progress

## Three things it deliberately doesn't do

**No stat boosts for sale.** The monster is your review load. An XP multiplier
would not weaken it, it would drain the weight out of every single card. The
shop sells looks and conveniences, never numbers. There is a test enforcing it.

**No guilt.** The companion sleeps, it never gets sick. Streak tokens absorb a
missed day. People quit when something broke in their life, not out of boredom,
and whoever comes back after a week should not find a scolding waiting.

**No speed rewards.** In spaced repetition the effortful recall is the one that
sticks. Answering slowly and correctly is worth exactly as much as answering at
once.

## Settings

**Language.** Italian or English. By default it follows RemNote.

**Start of the day.** From 0:00 to 6:00, so late-night reviews count for the
evening before.

**Full-screen flashcards.** Widens the queue to the whole window.

**Danger zone.** Wipes XP, level, coins, streak, bestiary, deeds and history. It
asks twice and says exactly what you are about to lose. Your notes and cards are
never touched.

## Privacy

The plugin makes no network requests and sends nothing anywhere. All state lives
in RemNote's own synced storage, under keys prefixed `rq_`.

## Support

Remquest is free and stays free. If it made a wall of due cards easier to climb:

[Buy me a coffee](https://www.buymeacoffee.com/step325)
