# Tier 0: Placeholder 🧱

This tier has no lesson yet. It holds one example level that shows how a tutorial page is put together, ready to copy for future levels.

**See it first:** open [`00-level-name/index.html`](00-level-name/index.html). Then open that file in your editor next to the page. Every part has a comment saying what it's for.

---

## How a level fits together

```
Tutorial/
  p5.min.js              shared by every level
  tutorial.css           how the pages look
  tutorial.js            makes the key labels light up
  Tier0-Placeholder/
    README.md            the tier's written guide (this file)
    00-level-name/
      index.html         the page: title, controls and tips
      sketch.js          the code the reader changes
```

A level finds the shared files with `../../`, which means "two folders up". That's why every level must sit exactly two folders below `Tutorial`.

## What's on the page

| Part | In `index.html` | What it's for |
| --- | --- | --- |
| Small blue line | `class="crumb"` | Which tier and level this is |
| Title and stars | `<h1>` | Level name and difficulty |
| Buttons at the top | `class="nav"` | `<a>` is a link, `<span>` is greyed out |
| Sketch | `<main class="stage">` | Leave it empty, p5.js puts the canvas here |
| Controls | `<kbd data-code="KeyA">` | Key labels that light up |
| Blue card | `card idea` | The one thing to remember |
| Plain card | `card` | Explains one piece of code |
| Orange card | `card warn` | Common mistakes |
| Green card | `card try` | Challenges, easy to hard |

---

## Making a new level

- [ ] Copy the `00-level-name` folder into a tier folder and rename it, like `01-first-shapes`. Use a number, then lowercase words with dashes.
- [ ] Write `sketch.js` first. If the code is hard to split into numbered sections, the level is probably teaching too much.
- [ ] Decide the one big idea, and write the blue card.
- [ ] Go through the `TODO` comments in `index.html`, and replace every card marked **Placeholder**.
- [ ] Check that each "sketch.js → section" label points at the right section.
- [ ] Link the levels before and after it to each other.
- [ ] Add it to the tier's README.

## If something looks wrong

- **No colours or cards, only plain text:** the page can't find `tutorial.css`. The folder is probably too deep or not deep enough.
- **The page is there, but no sketch:** press **F12** and look for red text in the console.
- **A key label doesn't light up:** `data-code` needs the key's *code*, so `KeyA` and not `a`. Level 14 shows the code of any key you press.

## Writing a tier's README

[Tier 3's README](../Tier3-Input/README.md) is a finished example: how to run it, a table of levels, a section for each level, a challenge and a cheat sheet.
