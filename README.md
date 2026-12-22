# FitBench PCB

**Catch PCB fit problems before printing the enclosure.** FitBench checks whether a rectangular board clears the enclosure walls, the lid and the mounting pins. It works offline without an account, upload or installation.

**[Download ZIP](https://github.com/kalkibuilds/fitbench-pcb/archive/refs/heads/main.zip) → extract it → open `index.html` in your browser.**

![FitBench's demo goes from +0.120 mm of clearance to −0.030 mm of interference after moving the first mounting pin by 0.15 mm.](docs/fitbench-demo.svg)

The illustration shows the built-in example. It takes one edit to reproduce the warning, and **Reset demo** restores the starting dimensions.

## What it checks

- **XY:** four independent edge clearances, with off-centre placement and worst-case dimensional allowances.
- **Z:** lid clearance above the tallest component, including standoff and board thickness.
- **Fasteners:** radial margin after measured centre offsets and a user-entered worst-case positioning allowance. Add up to 16 checks or remove all to scope the report to the envelope.
- **Evidence:** live top view, printable report, and a CSV of calculated margins. Save the CSV alongside the CAD revision you checked.

## Try it

1. Open the built-in example. The tightest edge is **0.700 mm**, the lid gap is **4.300 mm**, and the tightest mount is **0.120 mm**.
2. In the first hole, change **Pin X** from 4.05 to 4.20 mm. You'll get **−0.030 mm** of remaining margin and a contact/interference warning.
3. Use **Reset demo** to restore the example. Enter your own dimensions and select **Download report CSV**.

## Model and scope

All inputs are millimetres. Interior width and depth are measured between straight walls. PCB growth and case shrink are maximum total changes per axis, not side clearances. The PCB is rigid, rectangular and remains axis-aligned. Hole and pin coordinates use the same PCB-local origin, irrespective of the envelope offset.

```text
edge margin = (case inside − case shrink − PCB size − PCB growth) / 2 ± offset
lid margin  = min interior height − max standoff − max PCB thickness − max component height
hole margin = (min hole diameter − max pin diameter) / 2 − centre offset − positioning allowance
```

A positive result is conditional on your inputs. Verify real parts and separately check rounded corners, fastener heads, openings, cables, underside clearance, and warpage. Do not use these results as a substitute for physical verification or mechanical CAD. [KiCad PCB Editor documentation](https://docs.kicad.org/10.0/en/pcbnew/pcbnew.html) describes 3D-model export for a more detailed cross-check.

## Local checks

Run `node --test test/fit.test.js` from the repository directory. No package installation is required. These tests run the calculation functions from the actual browser entry point.

## Copyright

Copyright © 2026 Kalki Builds. All rights reserved. No separate open-source license is granted. GitHub’s Terms of Service and applicable law still apply.

## Before printing: measurement worksheet — 2026-12-22

Record the dimensions and tolerances for the specific PCB and enclosure revision being checked. This is a practical checklist, not a completed physical fit test. Use millimetres throughout.

1. Measure PCB width, depth and thickness; record the tallest component on the lid-facing side. Check connector overhang and board-corner shape separately.
2. Measure the usable enclosure interior at the tightest cross-section, its height to the inner lid, and standoff height. Use a conservative allowance for print variation; check screw heads, cable routes and underside clearance independently.
3. Record board-centre offset relative to the case centre. For mounting checks, measure each hole and corresponding pin centre using the same PCB-local origin.
4. Enter nominal board/case dimensions and maximum total growth or shrink per axis. Alternatively, use already conservative dimension bounds and zero additional allowance for that same uncertainty. Do not count the same tolerance twice. Use minimum hole diameter and maximum pin diameter, with additional positioning allowance only for remaining uncertainty.
5. Save the report CSV with the CAD revision, measurement date and print conditions. Dry-fit the actual board and enclosure before final use; do not treat calculated positive margins as physical proof.

| Revision | Measurement / drawing source | Measured dimensions and tolerances (mm) | Physical dry-fit |
| --- | --- | --- | --- |
| | | | Pending |
