# NVDA same-page link control (Windows, Chrome, Guidepup)

Page: http://localhost:8765/tests/screen-reader/fixtures/anchor-control.html

- Windows: Microsoft Windows Server 2025 Datacenter (Microsoft Windows [Version 10.0.26100.34034])
- Chrome: 159.0.8154.59
- NVDA: 2026.3.2
- Started: Saturday, December 19, 2026 at 8:46:54 AM EST
- Finished: Saturday, December 19, 2026 at 8:50:05 AM EST

"Focus probe" is the element Chrome reports as focused, read through its debugging port; it is not speech.

## Case 0: Setup: open the control page in Chrome

Expected: 

- **(open page, wait 6s, no input)** (Saturday, December 19, 2026 at 8:47:06 AM EST): _(nothing spoken)_ — focus probe: `body | url hash: (none)`
- **F5 (refresh, wait 5s)** (Saturday, December 19, 2026 at 8:47:13 AM EST): "NVDA same-page link control, document" — focus probe: `body | url hash: (none)`

## Case A: Static same-page link, nothing else focused: arrow to it, press Enter

Expected: Focus moves to input#fa

- **Control + Home** (Saturday, December 19, 2026 at 8:47:15 AM EST): "heading, level 1, Same-page link control" — focus probe: `body | url hash: (none)`
- **Down Arrow** (Saturday, December 19, 2026 at 8:47:17 AM EST): "heading, level 2, Case A: static link, nothing else focused" — focus probe: `body | url hash: (none)`
- **Down Arrow** (Saturday, December 19, 2026 at 8:47:18 AM EST): "same page, link, Alpha link to field A" — focus probe: `body | url hash: (none)`
- **Enter on link** (Saturday, December 19, 2026 at 8:47:20 AM EST): "Field A, edit, blank" — focus probe: `input#fa | url hash: #fa`

## Case B: Static same-page link inside a focused tabindex=-1 container: focus container, arrow to link, Enter

Expected: Focus moves to input#fb

- **Focus container B (script)** (Saturday, December 19, 2026 at 8:47:22 AM EST): _(nothing spoken)_ — focus probe: `div#boxb | url hash: #fa`
- **Control + Home** (Saturday, December 19, 2026 at 8:47:24 AM EST): "heading, level 1, Same-page link control" — focus probe: `div#boxb | url hash: #fa`
- **Down Arrow** (Saturday, December 19, 2026 at 8:47:25 AM EST): "heading, level 2, Case A: static link, nothing else focused" — focus probe: `div#boxb | url hash: #fa`
- **Down Arrow** (Saturday, December 19, 2026 at 8:47:27 AM EST): "visited, same page, link, Alpha link to field A" — focus probe: `div#boxb | url hash: #fa`
- **Down Arrow** (Saturday, December 19, 2026 at 8:47:29 AM EST): "heading, level 2, Case B: static link inside a focused container" — focus probe: `div#boxb | url hash: #fa`
- **Down Arrow** (Saturday, December 19, 2026 at 8:47:31 AM EST): "same page, link, Bravo link to field B" — focus probe: `div#boxb | url hash: #fa`
- **Enter on link** (Saturday, December 19, 2026 at 8:47:33 AM EST): "Field B, edit, blank" — focus probe: `input#fb | url hash: #fb`

## Case C: Link added by script to a hidden container that is shown and focused (no click handler)

Expected: Focus moves to input#fc

- **Show Charlie (script click)** (Saturday, December 19, 2026 at 8:47:34 AM EST): _(nothing spoken)_ — focus probe: `div#boxc | url hash: #fb`
- **(wait 2s)** (Saturday, December 19, 2026 at 8:47:38 AM EST): _(nothing spoken)_ — focus probe: `div#boxc | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:47:40 AM EST): "out of list, button, Show Charlie" — focus probe: `div#boxc | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:47:41 AM EST): "heading, level 2, Case D: like C, with a click handler that cancels navigation and focuses the field" — focus probe: `div#boxc | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:47:43 AM EST): "button, Show Delta" — focus probe: `div#boxc | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:47:45 AM EST): "heading, level 2, Fields" — focus probe: `div#boxc | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:47:47 AM EST): "Field A, edit, " — focus probe: `div#boxc | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:47:48 AM EST): "Field B, edit, " — focus probe: `div#boxc | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:47:50 AM EST): "Field C, edit, " — focus probe: `div#boxc | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:47:52 AM EST): "Field D, edit, " — focus probe: `div#boxc | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:47:54 AM EST): "Field D, edit, " — focus probe: `div#boxc | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:47:55 AM EST): "Field D, edit, " — focus probe: `div#boxc | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:47:57 AM EST): "Field D, edit, " — focus probe: `div#boxc | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:47:59 AM EST): "Field D, edit, " — focus probe: `div#boxc | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:48:01 AM EST): "Field D, edit, " — focus probe: `div#boxc | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:48:03 AM EST): "Field D, edit, " — focus probe: `div#boxc | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:48:04 AM EST): "Field D, edit, " — focus probe: `div#boxc | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:48:06 AM EST): "Field D, edit, " — focus probe: `div#boxc | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:48:08 AM EST): "Field D, edit, " — focus probe: `div#boxc | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:48:10 AM EST): "Field D, edit, " — focus probe: `div#boxc | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:48:11 AM EST): "Field D, edit, " — focus probe: `div#boxc | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:48:13 AM EST): "Field D, edit, " — focus probe: `div#boxc | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:48:15 AM EST): "Field D, edit, " — focus probe: `div#boxc | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:48:17 AM EST): "Field D, edit, " — focus probe: `div#boxc | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:48:18 AM EST): "Field D, edit, " — focus probe: `div#boxc | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:48:20 AM EST): "Field D, edit, " — focus probe: `div#boxc | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:48:22 AM EST): "Field D, edit, " — focus probe: `div#boxc | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:48:24 AM EST): "Field D, edit, " — focus probe: `div#boxc | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:48:26 AM EST): "Field D, edit, " — focus probe: `div#boxc | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:48:27 AM EST): "Field D, edit, " — focus probe: `div#boxc | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:48:29 AM EST): "Field D, edit, " — focus probe: `div#boxc | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:48:31 AM EST): "Field D, edit, " — focus probe: `div#boxc | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:48:33 AM EST): "Field D, edit, " — focus probe: `div#boxc | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:48:34 AM EST): "Field D, edit, " — focus probe: `div#boxc | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:48:36 AM EST): "Field D, edit, " — focus probe: `div#boxc | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:48:38 AM EST): "Field D, edit, " — focus probe: `div#boxc | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:48:40 AM EST): "Field D, edit, " — focus probe: `div#boxc | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:48:41 AM EST): "Field D, edit, " — focus probe: `div#boxc | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:48:43 AM EST): "Field D, edit, " — focus probe: `div#boxc | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:48:45 AM EST): "Field D, edit, " — focus probe: `div#boxc | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:48:47 AM EST): "Field D, edit, " — focus probe: `div#boxc | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:48:48 AM EST): "Field D, edit, " — focus probe: `div#boxc | url hash: #fb`

## Case D: Like C, with a click handler that cancels navigation and focuses the field

Expected: Focus moves to input#fd

- **Show Delta (script click)** (Saturday, December 19, 2026 at 8:48:50 AM EST): _(nothing spoken)_ — focus probe: `div#boxd | url hash: #fb`
- **(wait 2s)** (Saturday, December 19, 2026 at 8:48:54 AM EST): _(nothing spoken)_ — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:48:55 AM EST): "out of list, button, Show Delta" — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:48:57 AM EST): "heading, level 2, Fields" — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:48:59 AM EST): "Field A, edit, " — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:49:01 AM EST): "Field B, edit, " — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:49:02 AM EST): "Field C, edit, " — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:49:04 AM EST): "Field D, edit, " — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:49:06 AM EST): "Field D, edit, " — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:49:08 AM EST): "Field D, edit, " — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:49:09 AM EST): "Field D, edit, " — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:49:11 AM EST): "Field D, edit, " — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:49:13 AM EST): "Field D, edit, " — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:49:15 AM EST): "Field D, edit, " — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:49:16 AM EST): "Field D, edit, " — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:49:18 AM EST): "Field D, edit, " — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:49:20 AM EST): "Field D, edit, " — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:49:22 AM EST): "Field D, edit, " — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:49:24 AM EST): "Field D, edit, " — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:49:25 AM EST): "Field D, edit, " — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:49:27 AM EST): "Field D, edit, " — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:49:29 AM EST): "Field D, edit, " — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:49:31 AM EST): "Field D, edit, " — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:49:32 AM EST): "Field D, edit, " — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:49:34 AM EST): "Field D, edit, " — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:49:36 AM EST): "Field D, edit, " — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:49:38 AM EST): "Field D, edit, " — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:49:39 AM EST): "Field D, edit, " — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:49:41 AM EST): "Field D, edit, " — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:49:43 AM EST): "Field D, edit, " — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:49:45 AM EST): "Field D, edit, " — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:49:47 AM EST): "Field D, edit, " — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:49:48 AM EST): "Field D, edit, " — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:49:50 AM EST): "Field D, edit, " — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:49:52 AM EST): "Field D, edit, " — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:49:54 AM EST): "Field D, edit, " — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:49:55 AM EST): "Field D, edit, " — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:49:57 AM EST): "Field D, edit, " — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:49:59 AM EST): "Field D, edit, " — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:50:01 AM EST): "Field D, edit, " — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:50:02 AM EST): "Field D, edit, " — focus probe: `div#boxd | url hash: #fb`
- **Down Arrow** (Saturday, December 19, 2026 at 8:50:04 AM EST): "Field D, edit, " — focus probe: `div#boxd | url hash: #fb`

