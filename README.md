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

## Additional methods

### [Adult EASI](easi/)

Head × 0.1 + arms × 0.2 + trunk × 0.3 + legs × 0.4, each region scored as signs × area

Reproduce the example with Head and neck signs total = 2, Head and neck area grade = 1, Arms signs total = 5, Arms area grade = 3, Trunk signs total = 6, Trunk area grade = 4, Legs signs total = 4, Legs area grade = 2. Expected output 13.6 points.

[Method](https://pmc.ncbi.nlm.nih.gov/articles/PMC13330736/) · [Related evidence](https://pmc.ncbi.nlm.nih.gov/articles/PMC12586070/)

### [Hand eczema index](hecsi/)

Sum of signs × extent across five regions

Reproduce the example with Fingertips signs total = 4, Fingertips area grade = 2, Fingers excluding tips signs total = 6, Fingers excluding tips area grade = 2, Palms signs total = 3, Palms area grade = 3, Backs of hands signs total = 1, Backs of hands area grade = 1, Wrists signs total = 0, Wrists area grade = 0. Expected output 30 points.

[Method](https://pmc.ncbi.nlm.nih.gov/articles/PMC7186841/) · [Related evidence](https://pmc.ncbi.nlm.nih.gov/articles/PMC11669562/)

### [Vitiligo area index](vasi/)

Sum of hand units × depigmentation fraction

Reproduce the example with 10% depigmentation (hand units) = 1, 25% depigmentation (hand units) = 2, 50% depigmentation (hand units) = 3, 75% depigmentation (hand units) = 1, 90% depigmentation (hand units) = 1, 100% depigmentation (hand units) = 2. Expected output 5.75 VASI.

[Method](https://pmc.ncbi.nlm.nih.gov/articles/PMC9245872/) · [Related evidence](https://pmc.ncbi.nlm.nih.gov/articles/PMC3130989/)

### [Melasma severity](mmasi/)

0.3 × (forehead + left cheek + right cheek) + 0.1 × chin, each scored as area × darkness

Reproduce the example with Forehead area = 3, Forehead darkness = 2, Left malar area = 4, Left darkness = 3, Right malar area = 2, Right darkness = 2, Chin area = 1, Chin darkness = 1. Expected output 6.7 points.

[Method](https://pmc.ncbi.nlm.nih.gov/articles/PMC12932041/) · [Related evidence](https://pmc.ncbi.nlm.nih.gov/articles/PMC11444464/)

### [Global Acne Grading System](gags/)

2 × (forehead + both cheeks) + nose + chin + 3 × chest and upper back

Reproduce the example with Forehead = 2, Right cheek = 3, Left cheek = 2, Nose = 1, Chin = 1, Chest and upper back = 3. Expected output 25 points.

[Method](https://pmc.ncbi.nlm.nih.gov/articles/PMC12457958/) · [Related evidence](https://pmc.ncbi.nlm.nih.gov/articles/PMC7532287/)

### [Nail Psoriasis Severity Index](napsi/)

Sum of ten nail scores, each 0–8

Reproduce the example with Right thumb = 3, Right index = 2, Right middle = 0, Right ring = 0, Right little = 1, Left thumb = 4, Left index = 0, Left middle = 1, Left ring = 1, Left little = 0. Expected output 12 points.

[Method](https://pmc.ncbi.nlm.nih.gov/articles/PMC6544036/) · [Related evidence](https://pmc.ncbi.nlm.nih.gov/articles/PMC8528225/)

### [Weekly urticaria activity](uas7/)

Sum of seven daily scores

Reproduce the example with Day 1 = 2, Day 2 = 3, Day 3 = 3, Day 4 = 5, Day 5 = 4, Day 6 = 1, Day 7 = 2. Expected output 20 points.

[Method](https://pmc.ncbi.nlm.nih.gov/articles/PMC13466004/) · [Related evidence](https://pmc.ncbi.nlm.nih.gov/articles/PMC5838750/)

### [HiSCR response](hiscr/)

100 × (baseline abscesses and nodules − current abscesses and nodules) / baseline abscesses and nodules

Reproduce the example with Baseline abscesses = 2, Baseline inflammatory nodules = 8, Baseline draining fistulas = 1, Current abscesses = 1, Current inflammatory nodules = 3, Current draining fistulas = 1. Expected output 60 % reduction.

[Method](https://pmc.ncbi.nlm.nih.gov/articles/PMC9542331/) · [Related evidence](https://pmc.ncbi.nlm.nih.gov/articles/PMC7549917/)

### [Localized scleroderma activity](mlossi/)

Erythema + skin thickness + new or expanding lesions

Reproduce the example with Erythema total = 8, Skin thickness total = 6, New or expanding lesions total = 3. Expected output 17 points.

[Method](https://pmc.ncbi.nlm.nih.gov/articles/PMC3690503/) · [Related evidence](https://pmc.ncbi.nlm.nih.gov/articles/PMC3720681/)

### [Pemphigoid activity](bpdai/)

Skin blisters and erosions + skin urticaria and erythema + mucosal involvement

Reproduce the example with Cutaneous blisters and erosions = 21, Urticaria and erythema = 8, Mucosal blisters and erosions = 5. Expected output 34 points.

[Method](https://pmc.ncbi.nlm.nih.gov/articles/PMC11213798/) · [Related evidence](https://pmc.ncbi.nlm.nih.gov/articles/PMC5890137/)

### [Cutaneous lupus activity](clasi/)

Erythema + scale + mucous lesions + recent hair loss + non-scarring alopecia

Reproduce the example with Erythema total = 11, Scale or hypertrophy total = 5, Mucous membrane lesions = 1, Recent hair loss = 1, Non-scarring alopecia = 2. Expected output 20 points.

[Method](https://pmc.ncbi.nlm.nih.gov/articles/PMC2117335/) · [Related evidence](https://pmc.ncbi.nlm.nih.gov/articles/PMC6257379/)
