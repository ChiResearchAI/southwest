# NVDA same-page link control (Windows, Chrome, Guidepup)

Page: http://localhost:8765/tests/screen-reader/fixtures/anchor-control.html

- Windows: Microsoft Windows Server 2025 Datacenter (Microsoft Windows [Version 10.0.26100.34034])
- Chrome: 159.0.8154.59
- NVDA: 2026.3.2
- Started: Saturday, December 19, 2026 at 8:59:30 AM EST
- Finished: Saturday, December 19, 2026 at 9:03:11 AM EST

"Focus probe" is the element Chrome reports as focused, read through its debugging port; it is not speech.

## Case 0: Setup: open the control page in Chrome

Expected: 

- **(open page, wait 6s, no input)** (Saturday, December 19, 2026 at 8:59:42 AM EST): _(nothing spoken)_ — focus probe: `body | url hash: (none)`
- **F5 (refresh, wait 5s)** (Saturday, December 19, 2026 at 8:59:48 AM EST): "NVDA same-page link control, document" — focus probe: `body | url hash: (none)`

## Case A: Static same-page link, nothing else focused: arrow to it, press Enter

Expected: Focus moves to input#fa

- **Control + Home** (Saturday, December 19, 2026 at 8:59:50 AM EST): "heading, level 1, Same-page link control" — focus probe: `body | url hash: (none)`
- **Down Arrow** (Saturday, December 19, 2026 at 8:59:52 AM EST): "heading, level 2, Case A: static link, nothing else focused" — focus probe: `body | url hash: (none)`
- **Down Arrow** (Saturday, December 19, 2026 at 8:59:54 AM EST): "same page, link, Alpha link to field A" — focus probe: `body | url hash: (none)`
- **Enter on link** (Saturday, December 19, 2026 at 8:59:56 AM EST): "Field A, edit, blank" — focus probe: `input#fa | url hash: #fa`

## Case B: Static same-page link inside a focused tabindex=-1 container: focus container, arrow to link, Enter

Expected: Focus moves to input#fb

- **Focus container B (script)** (Saturday, December 19, 2026 at 8:59:57 AM EST): _(nothing spoken)_ — focus probe: `div#boxb | url hash: #fa`
- **Control + Home** (Saturday, December 19, 2026 at 8:59:59 AM EST): "heading, level 1, Same-page link control" — focus probe: `div#boxb | url hash: #fa`
- **Down Arrow** (Saturday, December 19, 2026 at 9:00:01 AM EST): "heading, level 2, Case A: static link, nothing else focused" — focus probe: `div#boxb | url hash: #fa`
- **Down Arrow** (Saturday, December 19, 2026 at 9:00:03 AM EST): "visited, same page, link, Alpha link to field A" — focus probe: `div#boxb | url hash: #fa`
- **Down Arrow** (Saturday, December 19, 2026 at 9:00:04 AM EST): "heading, level 2, Case B: static link inside a focused container" — focus probe: `div#boxb | url hash: #fa`
- **Down Arrow** (Saturday, December 19, 2026 at 9:00:06 AM EST): "same page, link, Bravo link to field B" — focus probe: `div#boxb | url hash: #fa`
- **Enter on link** (Saturday, December 19, 2026 at 9:00:08 AM EST): "Field B, edit, blank" — focus probe: `input#fb | url hash: #fb`

## Case C: Link added by script to a hidden container that is shown and focused (no click handler)

Expected: Focus moves to input#fc

- **Show Charlie (script click)** (Saturday, December 19, 2026 at 9:00:10 AM EST): _(nothing spoken)_ — focus probe: `div#boxc | url hash: #fb`
- **(wait 2s)** (Saturday, December 19, 2026 at 9:00:13 AM EST): _(nothing spoken)_ — focus probe: `div#boxc | url hash: #fb`
- **Control + Home** (Saturday, December 19, 2026 at 9:00:15 AM EST): "out of list, heading, level 1, Same-page link control" — focus probe: `div#boxc | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:00:17 AM EST): "heading, level 2, Case A: static link, nothing else focused" — focus probe: `div#boxc | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:00:18 AM EST): "visited, same page, link, Alpha link to field A" — focus probe: `div#boxc | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:00:20 AM EST): "heading, level 2, Case B: static link inside a focused container" — focus probe: `div#boxc | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:00:22 AM EST): "visited, same page, link, Bravo link to field B" — focus probe: `div#boxc | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:00:24 AM EST): "blank" — focus probe: `div#boxc | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:00:25 AM EST): "heading, level 2, Case C: link added by script into a hidden container that then takes focus" — focus probe: `div#boxc | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:00:27 AM EST): "list, with 1 item, bullet, same page, link, Charlie link to field C" — focus probe: `div#boxc | url hash: #fb`
- **Enter on link** (Saturday, December 19, 2026 at 9:00:30 AM EST): "" — focus probe: `div#boxc | url hash: #fb`

## Case D: Like C, with a click handler that cancels navigation and focuses the field

Expected: Focus moves to input#fd

- **Show Delta (script click)** (Saturday, December 19, 2026 at 9:00:31 AM EST): _(nothing spoken)_ — focus probe: `div#boxd | url hash: #fb`
- **(wait 2s)** (Saturday, December 19, 2026 at 9:00:35 AM EST): _(nothing spoken)_ — focus probe: `div#boxd | url hash: #fb`
- **Control + Home** (Saturday, December 19, 2026 at 9:00:37 AM EST): "out of list, heading, level 1, Same-page link control" — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:00:38 AM EST): "heading, level 2, Case A: static link, nothing else focused" — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:00:40 AM EST): "visited, same page, link, Alpha link to field A" — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:00:42 AM EST): "heading, level 2, Case B: static link inside a focused container" — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:00:44 AM EST): "visited, same page, link, Bravo link to field B" — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:00:46 AM EST): "blank" — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:00:47 AM EST): "heading, level 2, Case C: link added by script into a hidden container that then takes focus" — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:00:49 AM EST): "list, with 1 item, bullet, same page, link, Charlie link to field C" — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:00:51 AM EST): "out of list, blank" — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:00:53 AM EST): "button, Show Charlie" — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:00:54 AM EST): "heading, level 2, Case D: like C, with a click handler that cancels navigation and focuses the field" — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:00:56 AM EST): "list, with 1 item, bullet, same page, link, Delta link to field D" — focus probe: `div#boxd | url hash: #fb`
- **Enter on link** (Saturday, December 19, 2026 at 9:00:59 AM EST): "" — focus probe: `div#boxd | url hash: #fb`

## Case E: Echo case (see fixture)

Expected: Focus moves to input#fe

- **Show Echo (script click)** (Saturday, December 19, 2026 at 9:01:00 AM EST): _(nothing spoken)_ — focus probe: `div#boxe | url hash: #fb`
- **(wait 2s)** (Saturday, December 19, 2026 at 9:01:04 AM EST): _(nothing spoken)_ — focus probe: `div#boxe | url hash: #fb`
- **Control + Home** (Saturday, December 19, 2026 at 9:01:06 AM EST): "out of list, heading, level 1, Same-page link control" — focus probe: `div#boxe | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:01:08 AM EST): "heading, level 2, Case A: static link, nothing else focused" — focus probe: `div#boxe | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:01:09 AM EST): "visited, same page, link, Alpha link to field A" — focus probe: `div#boxe | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:01:11 AM EST): "heading, level 2, Case B: static link inside a focused container" — focus probe: `div#boxe | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:01:13 AM EST): "visited, same page, link, Bravo link to field B" — focus probe: `div#boxe | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:01:15 AM EST): "blank" — focus probe: `div#boxe | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:01:16 AM EST): "heading, level 2, Case C: link added by script into a hidden container that then takes focus" — focus probe: `div#boxe | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:01:18 AM EST): "list, with 1 item, bullet, same page, link, Charlie link to field C" — focus probe: `div#boxe | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:01:20 AM EST): "out of list, blank" — focus probe: `div#boxe | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:01:22 AM EST): "button, Show Charlie" — focus probe: `div#boxe | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:01:23 AM EST): "heading, level 2, Case D: like C, with a click handler that cancels navigation and focuses the field" — focus probe: `div#boxe | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:01:25 AM EST): "list, with 1 item, bullet, same page, link, Delta link to field D" — focus probe: `div#boxe | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:01:27 AM EST): "out of list, blank" — focus probe: `div#boxe | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:01:29 AM EST): "button, Show Delta" — focus probe: `div#boxe | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:01:31 AM EST): "heading, level 2, Case E: link already in the page, in a hidden container that is shown and focused" — focus probe: `div#boxe | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:01:32 AM EST): "list, with 1 item, bullet, same page, link, Echo link to field E" — focus probe: `div#boxe | url hash: #fb`
- **Enter on link** (Saturday, December 19, 2026 at 9:01:35 AM EST): "" — focus probe: `div#boxe | url hash: #fb`

## Case F: Foxtrot case (see fixture)

Expected: Focus moves to input#ff

- **Show Foxtrot (script click)** (Saturday, December 19, 2026 at 9:01:37 AM EST): _(nothing spoken)_ — focus probe: `div#boxf | url hash: #fb`
- **(wait 2s)** (Saturday, December 19, 2026 at 9:01:40 AM EST): _(nothing spoken)_ — focus probe: `div#boxf | url hash: #fb`
- **Control + Home** (Saturday, December 19, 2026 at 9:01:42 AM EST): "heading, level 1, Same-page link control" — focus probe: `div#boxf | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:01:44 AM EST): "heading, level 2, Case A: static link, nothing else focused" — focus probe: `div#boxf | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:01:45 AM EST): "visited, same page, link, Alpha link to field A" — focus probe: `div#boxf | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:01:47 AM EST): "heading, level 2, Case B: static link inside a focused container" — focus probe: `div#boxf | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:01:49 AM EST): "visited, same page, link, Bravo link to field B" — focus probe: `div#boxf | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:01:51 AM EST): "blank" — focus probe: `div#boxf | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:01:52 AM EST): "heading, level 2, Case C: link added by script into a hidden container that then takes focus" — focus probe: `div#boxf | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:01:54 AM EST): "list, with 1 item, bullet, same page, link, Charlie link to field C" — focus probe: `div#boxf | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:01:56 AM EST): "out of list, blank" — focus probe: `div#boxf | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:01:58 AM EST): "button, Show Charlie" — focus probe: `div#boxf | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:02:00 AM EST): "heading, level 2, Case D: like C, with a click handler that cancels navigation and focuses the field" — focus probe: `div#boxf | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:02:01 AM EST): "list, with 1 item, bullet, same page, link, Delta link to field D" — focus probe: `div#boxf | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:02:03 AM EST): "out of list, blank" — focus probe: `div#boxf | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:02:05 AM EST): "button, Show Delta" — focus probe: `div#boxf | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:02:07 AM EST): "heading, level 2, Case E: link already in the page, in a hidden container that is shown and focused" — focus probe: `div#boxf | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:02:08 AM EST): "list, with 1 item, bullet, same page, link, Echo link to field E" — focus probe: `div#boxf | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:02:10 AM EST): "out of list, blank" — focus probe: `div#boxf | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:02:12 AM EST): "button, Show Echo" — focus probe: `div#boxf | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:02:14 AM EST): "heading, level 2, Case F: link added by script to a container that is already visible, then focused" — focus probe: `div#boxf | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:02:15 AM EST): "list, with 1 item, bullet, same page, link, Foxtrot link to field F" — focus probe: `div#boxf | url hash: #fb`
- **Enter on link** (Saturday, December 19, 2026 at 9:02:18 AM EST): "" — focus probe: `div#boxf | url hash: #fb`

## Case G: Golf case (see fixture)

Expected: Focus moves to input#fg

- **Show Golf (script click)** (Saturday, December 19, 2026 at 9:02:20 AM EST): _(nothing spoken)_ — focus probe: `div#boxg | url hash: #fb`
- **(wait 2s)** (Saturday, December 19, 2026 at 9:02:23 AM EST): _(nothing spoken)_ — focus probe: `div#boxg | url hash: #fb`
- **Control + Home** (Saturday, December 19, 2026 at 9:02:25 AM EST): "heading, level 1, Same-page link control" — focus probe: `div#boxg | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:02:27 AM EST): "heading, level 2, Case A: static link, nothing else focused" — focus probe: `div#boxg | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:02:29 AM EST): "visited, same page, link, Alpha link to field A" — focus probe: `div#boxg | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:02:30 AM EST): "heading, level 2, Case B: static link inside a focused container" — focus probe: `div#boxg | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:02:32 AM EST): "visited, same page, link, Bravo link to field B" — focus probe: `div#boxg | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:02:34 AM EST): "blank" — focus probe: `div#boxg | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:02:36 AM EST): "heading, level 2, Case C: link added by script into a hidden container that then takes focus" — focus probe: `div#boxg | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:02:37 AM EST): "list, with 1 item, bullet, same page, link, Charlie link to field C" — focus probe: `div#boxg | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:02:39 AM EST): "out of list, blank" — focus probe: `div#boxg | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:02:41 AM EST): "button, Show Charlie" — focus probe: `div#boxg | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:02:43 AM EST): "heading, level 2, Case D: like C, with a click handler that cancels navigation and focuses the field" — focus probe: `div#boxg | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:02:44 AM EST): "list, with 1 item, bullet, same page, link, Delta link to field D" — focus probe: `div#boxg | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:02:46 AM EST): "out of list, blank" — focus probe: `div#boxg | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:02:48 AM EST): "button, Show Delta" — focus probe: `div#boxg | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:02:50 AM EST): "heading, level 2, Case E: link already in the page, in a hidden container that is shown and focused" — focus probe: `div#boxg | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:02:51 AM EST): "list, with 1 item, bullet, same page, link, Echo link to field E" — focus probe: `div#boxg | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:02:53 AM EST): "out of list, blank" — focus probe: `div#boxg | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:02:55 AM EST): "button, Show Echo" — focus probe: `div#boxg | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:02:57 AM EST): "heading, level 2, Case F: link added by script to a container that is already visible, then focused" — focus probe: `div#boxg | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:02:59 AM EST): "list, with 1 item, bullet, same page, link, Foxtrot link to field F" — focus probe: `div#boxg | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:03:00 AM EST): "out of list, blank" — focus probe: `div#boxg | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:03:02 AM EST): "button, Show Foxtrot" — focus probe: `div#boxg | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:03:04 AM EST): "heading, level 2, Case G: like C, but the container is shown first and the link is added and focused after a short" — focus probe: `div#boxg | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:03:06 AM EST): "heading, level 2, delay" — focus probe: `div#boxg | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 9:03:07 AM EST): "list, with 1 item, bullet, same page, link, Golf link to field G" — focus probe: `div#boxg | url hash: #fb`
- **Enter on link** (Saturday, December 19, 2026 at 9:03:10 AM EST): "" — focus probe: `div#boxg | url hash: #fb`

