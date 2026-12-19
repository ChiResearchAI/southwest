# NVDA same-page link control (Windows, Chrome, Guidepup)

Page: http://localhost:8765/tests/screen-reader/fixtures/anchor-control.html

- Windows: Microsoft Windows Server 2025 Datacenter (Microsoft Windows [Version 10.0.26100.34034])
- Chrome: 159.0.8154.59
- NVDA: 2026.3.2
- Started: Saturday, December 19, 2026 at 8:52:55 AM EST
- Finished: Saturday, December 19, 2026 at 8:54:26 AM EST

"Focus probe" is the element Chrome reports as focused, read through its debugging port; it is not speech.

## Case 0: Setup: open the control page in Chrome

Expected: 

- **(open page, wait 6s, no input)** (Saturday, December 19, 2026 at 8:53:07 AM EST): _(nothing spoken)_ — focus probe: `body | url hash: (none)`
- **F5 (refresh, wait 5s)** (Saturday, December 19, 2026 at 8:53:15 AM EST): "NVDA same-page link control - Google Chrome, window" — focus probe: `body | url hash: (none)`

## Case A: Static same-page link, nothing else focused: arrow to it, press Enter

Expected: Focus moves to input#fa

- **Control + Home** (Saturday, December 19, 2026 at 8:53:16 AM EST): "heading, level 1, Same-page link control" — focus probe: `body | url hash: (none)`
- **Down Arrow** (Saturday, December 19, 2026 at 8:53:18 AM EST): "heading, level 2, Case A: static link, nothing else focused" — focus probe: `body | url hash: (none)`
- **Down Arrow** (Saturday, December 19, 2026 at 8:53:20 AM EST): "same page, link, Alpha link to field A" — focus probe: `body | url hash: (none)`
- **Enter on link** (Saturday, December 19, 2026 at 8:53:22 AM EST): "Field A, edit, blank" — focus probe: `input#fa | url hash: #fa`

## Case B: Static same-page link inside a focused tabindex=-1 container: focus container, arrow to link, Enter

Expected: Focus moves to input#fb

- **Focus container B (script)** (Saturday, December 19, 2026 at 8:53:23 AM EST): _(nothing spoken)_ — focus probe: `div#boxb | url hash: #fa`
- **Control + Home** (Saturday, December 19, 2026 at 8:53:25 AM EST): "heading, level 1, Same-page link control" — focus probe: `div#boxb | url hash: #fa`
- **Down Arrow** (Saturday, December 19, 2026 at 8:53:27 AM EST): "heading, level 2, Case A: static link, nothing else focused" — focus probe: `div#boxb | url hash: #fa`
- **Down Arrow** (Saturday, December 19, 2026 at 8:53:29 AM EST): "visited, same page, link, Alpha link to field A" — focus probe: `div#boxb | url hash: #fa`
- **Down Arrow** (Saturday, December 19, 2026 at 8:53:30 AM EST): "heading, level 2, Case B: static link inside a focused container" — focus probe: `div#boxb | url hash: #fa`
- **Down Arrow** (Saturday, December 19, 2026 at 8:53:32 AM EST): "same page, link, Bravo link to field B" — focus probe: `div#boxb | url hash: #fa`
- **Enter on link** (Saturday, December 19, 2026 at 8:53:34 AM EST): "Field B, edit, blank" — focus probe: `input#fb | url hash: #fb`

## Case C: Link added by script to a hidden container that is shown and focused (no click handler)

Expected: Focus moves to input#fc

- **Show Charlie (script click)** (Saturday, December 19, 2026 at 8:53:36 AM EST): _(nothing spoken)_ — focus probe: `div#boxc | url hash: #fb`
- **(wait 2s)** (Saturday, December 19, 2026 at 8:53:39 AM EST): _(nothing spoken)_ — focus probe: `div#boxc | url hash: #fb`
- **Control + Home** (Saturday, December 19, 2026 at 8:53:41 AM EST): "out of list, heading, level 1, Same-page link control" — focus probe: `div#boxc | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:53:43 AM EST): "heading, level 2, Case A: static link, nothing else focused" — focus probe: `div#boxc | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:53:44 AM EST): "visited, same page, link, Alpha link to field A" — focus probe: `div#boxc | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:53:46 AM EST): "heading, level 2, Case B: static link inside a focused container" — focus probe: `div#boxc | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:53:48 AM EST): "visited, same page, link, Bravo link to field B" — focus probe: `div#boxc | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:53:50 AM EST): "blank" — focus probe: `div#boxc | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:53:52 AM EST): "heading, level 2, Case C: link added by script into a hidden container that then takes focus" — focus probe: `div#boxc | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:53:53 AM EST): "list, with 1 item, bullet, same page, link, Charlie link to field C" — focus probe: `div#boxc | url hash: #fb`
- **Enter on link** (Saturday, December 19, 2026 at 8:53:56 AM EST): "" — focus probe: `div#boxc | url hash: #fb`

## Case D: Like C, with a click handler that cancels navigation and focuses the field

Expected: Focus moves to input#fd

- **Show Delta (script click)** (Saturday, December 19, 2026 at 8:53:58 AM EST): _(nothing spoken)_ — focus probe: `div#boxd | url hash: #fb`
- **(wait 2s)** (Saturday, December 19, 2026 at 8:54:01 AM EST): _(nothing spoken)_ — focus probe: `div#boxd | url hash: #fb`
- **Control + Home** (Saturday, December 19, 2026 at 8:54:03 AM EST): "out of list, heading, level 1, Same-page link control" — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:54:05 AM EST): "heading, level 2, Case A: static link, nothing else focused" — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:54:06 AM EST): "visited, same page, link, Alpha link to field A" — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:54:08 AM EST): "heading, level 2, Case B: static link inside a focused container" — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:54:10 AM EST): "visited, same page, link, Bravo link to field B" — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:54:12 AM EST): "blank" — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:54:13 AM EST): "heading, level 2, Case C: link added by script into a hidden container that then takes focus" — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:54:15 AM EST): "list, with 1 item, bullet, same page, link, Charlie link to field C" — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:54:17 AM EST): "out of list, blank" — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:54:19 AM EST): "button, Show Charlie" — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:54:21 AM EST): "heading, level 2, Case D: like C, with a click handler that cancels navigation and focuses the field" — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:54:22 AM EST): "list, with 1 item, bullet, same page, link, Delta link to field D" — focus probe: `div#boxd | url hash: #fb`
- **Enter on link** (Saturday, December 19, 2026 at 8:54:25 AM EST): "" — focus probe: `div#boxd | url hash: #fb`

