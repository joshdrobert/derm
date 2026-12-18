# Dermatology

[Open the calculator site](https://joshdrobert.github.io/derm/). All calculations use the inputs on this page. No account, remote model or server-side computation is required.

## Reproduce the examples

Open index.html, select a measure and choose Try example. Use Start blank before entering new values.

### [IHS4](https://joshdrobert.github.io/derm/#ihs4)

Score inflammatory lesion burden in hidradenitis suppurativa.

Nodules + 2 × abscesses + 4 × draining tunnels

Inflammatory nodules (integer) = 4.0 · Abscesses (integer) = 2.0 · Draining tunnels (integer) = 1.0 → 12.0 points

Count each active lesion once. Scars and inactive tunnels are outside this measure.

[European S2k guidelines for hidradenitis suppurativa/acne inversa part 2: Treatment.](https://pmc.ncbi.nlm.nih.gov/articles/PMC12023723/) · European S2k guideline, International Hidradenitis Suppurativa Severity Score System calculation

### [SALT score](https://joshdrobert.github.io/derm/#salt-score)

Estimate total scalp hair loss in alopecia areata from four regional assessments.

0.40 × top + 0.18 × right + 0.18 × left + 0.24 × back

Top hair loss (%) = 50.0 · Right side hair loss (%) = 20.0 · Left side hair loss (%) = 10.0 · Posterior hair loss (%) = 25.0 → 31.4 % scalp hair loss

Enter the proportion lost within each region. Eyebrows, lashes and body hair are excluded.

[A study to evaluate the efficacy of various topical treatment modalities for alopecia areata.](https://pmc.ncbi.nlm.nih.gov/articles/PMC3681108/) · Methods, regional weights for the Severity of Alopecia Tool

### [SCORAD](https://joshdrobert.github.io/derm/#scorad)

Combine extent, clinical signs and symptoms into the full atopic dermatitis severity score.

Extent / 5 + 3.5 × intensity + itch + sleep loss

Affected body area (%) = 25.0 · Intensity total for six signs (integer) = 8.0 · Itch over the last three days (0–10) = 6.0 · Sleep loss over the last three nights (0–10) = 3.0 → 42.0 points

Grade erythema, edema or papules, crusting or oozing, excoriation, lichenification and dryness from 0 to 3 each. Assess dryness on uninvolved skin.

[Childhood atopic dermatitis: current developments, treatment approaches, and future expectations](https://pmc.ncbi.nlm.nih.gov/articles/PMC7018348/) · SCORAD description, components A through C and total score equation

### [PASI](https://joshdrobert.github.io/derm/#pasi)

Combine regional area grades and clinical sign totals to track plaque psoriasis severity.

Signs × area grade in each region, weighted by 0.1 for head, 0.2 for arms, 0.3 for trunk and 0.4 for legs

Head signs total (integer) = 3.0 · Head area grade (integer) = 1.0 · Upper limb signs total (integer) = 4.0 · Upper limb area grade (integer) = 2.0 · Trunk signs total (integer) = 6.0 · Trunk area grade (integer) = 2.0 · Lower limb signs total (integer) = 8.0 · Lower limb area grade (integer) = 3.0 → 15.1 points

Sum redness, thickness and scaling graded 0–4 each. Area grades 0–6 correspond to none, under 10%, 10–<30%, 30–<50%, 50–<70%, 70–<90% and at least 90%.

[Psoriasis and dyslipidemia.](https://pmc.ncbi.nlm.nih.gov/articles/PMC4384866/) · Table 1 and accompanying PASI equation

### PASI improvement

20 baseline and 5 at follow-up give (20 − 5) × 100 / 20 = 75% improvement.

[Source](https://pubmed.ncbi.nlm.nih.gov/30130616/)

## Scope of verification

Example arithmetic and browser behavior are software checks. Clinical performance, usability with practicing physicians and effects on patient outcomes have not been established for this implementation.
