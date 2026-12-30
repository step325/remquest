# Study music

Every track is a score in `src/lib/music/tracks_*.ts`, turned into sound on the
spot. No audio files ship with the plugin, and nothing is downloaded.

## What the research says

The tracks lean on what holds up, and label what does not.

| Idea | Evidence | What we do |
| --- | --- | --- |
| No lyrics | Solid: [lyrics hurt memory and reading, instrumental music is about neutral](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10162369/) | Nobody sings, in any track |
| Fast tremolo (16 Hz) | Promising, small study: [helped listeners with attention difficulties](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11499863/) | Three tracks, gentler than in the study |
| Binaural beats | Mixed: [a medium pooled effect](https://pubmed.ncbi.nlm.nih.gov/35842538/), but [none on sustained attention](https://pubmed.ncbi.nlm.nih.gov/33978805/) at 16 Hz | Four tracks, headphones only |
| White and pink noise | [Small help with ADHD, small harm without](https://pubmed.ncbi.nlm.nih.gov/38428577/) | Rain and sea are there for taste, not as a cure |
| 432 Hz tuning | No good evidence for focus | One track, because it sounds nice, and its description says so |

Steady tempo, soft highs, even loudness and a repeated tune are design choices:
what you can predict does not pull you away from the card.

## How a loop has no seam

The buffer is a circle. A note ringing past the end lands at the start, slow
waves fit a whole number of times, and every filter runs a warm-up lap before
writing. There is no crossfade hiding a joint, because there is no joint.

## Hearing them outside RemNote

    node --import ./tests/loader/register.mjs scripts/export_music.ts <folder> [id...]

## Why there is a separate player

A browser only lets an iframe make sound after a click *inside that iframe*. The
hidden index widget stays suspended whatever the user clicks elsewhere, and a
sound dies with the iframe that makes it. Hence a small floating widget: one
click on play, and it survives page changes and closing the panel.
