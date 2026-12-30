# Changelog

## 0.4.2

- **The figures move smoothly.** Boss, companion, strikes, falling chest, damage
  numbers and notices held only two or three poses per movement; they now get a
  new one on every frame of the screen. Timing and rhythm are unchanged.

## 0.4.1

- **Security: the page that opens the widgets only loads the plugin's own
  scripts.** It took the widget name from its address without checking it, so a
  crafted link could make it load a script from another site.
- 12 of the 14 known vulnerabilities in the dependencies are gone, all in the
  build tools. The last two are one flaw in zod, compiled into RemNote's SDK.

## 0.4.0

### Everything is redrawn

- Every picture is a new vector drawing: icon, monsters, companions, shop,
  chest, badges. The panel and the battle strip are laid out again around them.
- The fight has real moves: a wind-up and a slash, a heavier critical, a shield
  when you forget a card, a roar at half health, and a chest dropping out of the
  smoke when the boss falls. With reduced motion on, figures stay still.
- **20 new monsters**, 46 in all, and **20 new themes**, 24 in all, sorted by
  rarity in the shop.

### Much more to collect

- **The shop goes from 13 things to 143**, in five departments, each with a real
  preview before you pay. New shelves: 12 battlefields, 8 attack styles, 6 boss
  chests, 8 crest frames, 4 sound sets, 16 accessories for your companion and 24
  pieces of furniture. Companions go from 8 to 16.
- **The Refuge**, a new tab: the room your companion lives in. Furnish it and
  hang your trophies; the light follows the hour. Nothing in it decays.
- **Study music**: 24 looping tracks (lo-fi, medieval lo-fi, flutes, nature) and
  a small player that stays open while you review. Composed and played by the
  plugin itself, so nothing is downloaded.
- **Golden monsters**: about one day in forty the boss is golden and pays 20
  extra coins.
- **Six seasonal bosses**, each in its own weeks, back every year.
- **Every monster has a story**, opened a page at a time as you beat it again.
- The four original themes are redrawn with their own patterns and ornaments.
- Announcements wear the theme you bought, like everything else.

### XP and prices, rebalanced

- **Heavy days pay less XP than before.** The first-win bonus was a flat 15 per
  card and outweighed the answers themselves. It is now 10 for the first ten
  cards of the day, 5 up to thirty, 2 up to sixty. In exchange the first card of
  the day pays 60. At around ten cards a day you earn more than before, at
  thirty somewhat less, at eighty or more clearly less.
- Nobody loses anything: levels, coins, items and deeds stay as they are, and
  no price went up. Themes and companions all got cheaper, from 250-400 coins to
  150-350; the small new things start at 50.
- Quest targets follow your own usual day instead of being the same for all.
- **Four quests never paid**: clearing the queue and the three combo ones. They
  do now, along with the bonus for finishing all three.
- 14 new deeds and 8 new titles, up to level 65. New deeds you had already
  passed pay their 25 coins each, once, on your first card after the update.
- A fourth prestige rank at level 50, with a crystal crest. The 26-monster deed is now
  called the first volume of the bestiary; the complete one asks for all 46.

### Also new, and fixed

- **The day now starts at 4:00, like RemNote's own default**, so reviews done at
  one in the morning still count for the evening before. If you changed that hour
  in RemNote, pick the same one in Settings (0:00 to 6:00); plugins cannot read
  it.

- **RemNote's redesigned queue no longer confuses the count.** Its goal and setup
  screens were taken for cards: 8 XP and a hit on the boss each time. And
  leaving with *Done For Today* went unnoticed, so that session had no recap and
  no entry in the chronicle.
- "Boss down" is no longer covered by the deed it unlocks: announcements from
  the same card are shown together.
- Announcements no longer vanish the moment you answer the next card.
- Two announcements landing on the same card (a level up and a quest, say) could
  leave a toast on screen for good. Only one is ever open now.
- A boss already at zero the first time the queue was measured fell without
  paying: no announcement, no coins, no bestiary entry.
- Closing RemNote with the queue still open lost the last cards of that day from
  the chronicle. The day is now filed before the counters start over.
- Exams are looked up with far fewer calls to RemNote, several at a time, and
  never by two scans at once.
- Exam dates and the name of an untitled exam follow the plugin's language
  instead of always being Italian.

## 0.3.1

This page now has a link of its own on the plugin's page: the changelog was in
the repository all along, with nothing pointing at it.

## 0.3.0

Everything below was found by using the plugin for real against a knowledge
base with a PDF-based exam in it. The versions between this one and 0.1.0 never
left the workshop, so their fixes are listed here.

### The boss now reads RemNote's own numbers

It used to be counted by hand: find the decks, walk their descendants, count
what looked overdue. That was wrong at the root — cards live in documents
*referenced* by a deck rather than sitting under it, and RemNote's Daily Goal
belongs to no deck at all. On a real knowledge base it reported no cards due
while RemNote was asking for thirteen.

The boss is now sized from the queue itself, at the first card: *done today +
left in the session* is exactly what RemNote lined up. The trade is that it is
unknown until you start practising, and the panel says so rather than showing a
number nobody can trust.

Two smaller ones fixed along the way: an empty day showed the open chest and
"Boss down" to someone who had done nothing, and put a monster in the bestiary
that never turned up.

### The panel left the right sidebar

Clicking Remquest now opens a floating box that stays put while you move
around. Click again to close it, or use the × in its corner. Drag it by the
dotted strip along its top edge and it opens there next time; it cannot be
dragged off screen, and *Remquest: bring the panel back* rescues it if it ever
ends up somewhere you cannot reach.

The sidebar could not be made to work. RemNote gives a plugin one method for it
— open — and no way to close it, read it, or find out that you closed the panel
yourself. Opening Remquest and then clicking through to a document left
RemNote's own list of installed plugins sitting in the sidebar, which no plugin
can clear. *Keep the panel open* is gone with the problem it was working
around.

### The exam's "cards a day" is gone

It read 107 for an exam holding seven cards and a PDF. That figure is written
when the exam is set up and never re-reads reality. The countdown stays; it is
the part that was right.

## 0.1.0

First release.
