# FitBench PCB

**A no-install preflight for fitting rectangular circuit boards into 3D-printed enclosures.** Built for the Kalki Builds portfolio.

Open [`index.html`](index.html) directly in your browser. The starter example is editable; nothing is uploaded, stored, or fetched. No build step, package manager, CDN, or account.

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
