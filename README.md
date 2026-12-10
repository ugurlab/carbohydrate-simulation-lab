# Carbohydrate Simulation Lab — Desk & Bench

Interactive carbohydrate chemistry for undergraduate biochemistry students, in English and Turkish. Part of the Study Hall in [Desk & Bench](https://ugurlab.github.io/desk-and-bench/).

- Open the lab: https://ugurlab.github.io/carbohydrate-simulation-lab/app/
- Tool page: https://ugurlab.github.io/carbohydrate-simulation-lab/
- ZIP package (offline use on a computer): https://ugurlab.github.io/carbohydrate-simulation-lab/carbohydrate-simulation-lab.zip
- Catalogue: https://ugurlab.github.io/desk-and-bench/

The tool page uses the catalogue's shared stylesheet and rules: read https://github.com/ugurlab/desk-and-bench/blob/main/DESIGN.md before editing it.

## Files
| File | Purpose |
| --- | --- |
| `app/index.html` | The lab itself, a single HTML file built from `src/`. The ZIP contains the same file as `carbohydrate-simulation-lab.html` |
| `src/` | Source modules: chemistry core, SVG drawing, one file per lab section, styles |
| `build.py` | Joins `src/` into `app/index.html` (`python3 build.py`) |
| `index.html` | The tool page |
| `carbohydrate-simulation-lab.zip` | `carbohydrate-simulation-lab.html` and `READ-ME.txt` |
| `assets/` | Screenshots |

## Use
Open the lab from the link above on a computer, tablet or phone. To use it offline on a computer, extract the ZIP and open `carbohydrate-simulation-lab.html` in Chrome, Edge or Firefox. The EN/TR button switches the language; the lab starts in Turkish when the browser is set to Turkish. It keeps nothing between visits and sends nothing over the internet.

## What it covers
1. **Structures:** Fischer projection editor for aldoses and ketoses (3–6 carbons), D/L series, number of stereoisomers, pin-and-compare (identical, enantiomers, epimers, diastereomers, constitutional isomers), clickable D-aldose and D-ketose family trees, quiz.
2. **Ring forms:** five steps from open chain to ring: Fischer projection, chain laid on its side, ring closure, Haworth projection (α/β) and chair (⁴C₁/¹C₄ with bulky axial groups marked). Pyranose and furanose forms; quiz.
3. **Mutarotation:** a polarimeter and the [α]D–time curve of D-glucose starting from either anomer; half-life exercise.
4. **Disaccharides:** build any linkage between glucose or galactose and glucose, galactose or fructose; Haworth drawing, systematic name, reducing or not, hydrolysing enzyme.
5. **Polysaccharides:** amylose, amylopectin, glycogen, cellulose, chitin and arabinoxylan digested by eleven enzymes; products and number of reducing ends. Symbols follow the SNFG convention.
6. **Derivatives:** aldonic, uronic and aldaric acids, alditols, deoxy and amino sugars, N-acetyl sugars, phosphate esters and methyl glycosides; find the changed carbon and its new oxidation number.
7. **Test bench:** Molisch, Benedict, Barfoed, Seliwanoff, Bial, iodine and mucic acid tests on ten carbohydrates; identify an unknown sugar.

## Data and sources
- Specific rotations of D-glucose: α +112.2°, β +18.7°, equilibrium +52.7° (textbook values). The equilibrium fractions (36.4% α, 63.6% β) follow from these numbers; the open chain (below 0.02%) is ignored.
- Mutarotation rate: first-order approach to equilibrium with k = 1.298 × 10⁻² min⁻¹ at 18 °C (t½ ≈ 53 min), measured by cavity-enhanced polarimetry (arXiv:2401.05552).
- Test-tube colours illustrate typical textbook results. The polysaccharide model is scaled down (about 20–60 residues) and the enzyme rules are simplified versions of their known specificities.

## Language
The app has an English/Turkish switch, an exception to the English-only rule of the catalogue (see DESIGN.md section 2). This README, the tool page and the repository stay in English.

## Changes
- 1.0: First release.

## Credits
Carbohydrate Simulation Lab was designed by Ugur Comlekcioglu. A first draft was made with Codex (OpenAI); version 1.0 was rewritten from scratch with Claude (Anthropic).

## Licence
Carbohydrate Simulation Lab is open source under the [MIT License](LICENSE). You are welcome to use, change and share it, including in your own projects, as long as you keep the copyright notice and the licence text, which credit the original author. The licence text is also kept in a comment at the top of the lab's HTML file, so every downloaded copy carries it.
