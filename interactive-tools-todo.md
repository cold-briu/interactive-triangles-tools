# Interactive Triangle Tools - Development TODO List

**Goal:** The primary objective is to create a comprehensive suite of interactive visual tools using p5.js. Writing detailed feature lists and behavioral requirements for each tool in `triangle-specs.yaml`.

## Standard Spec Schema
All specifications added to `triangle-specs.yaml` must adhere to the following schema to ensure consistency:
- **objective**: A concise statement of the geometric principle being demonstrated.
- **interactions**: A list of user inputs (e.g., "Draggable vertices A, B, C").
- **visuals**: A specific feature list of graphical elements (e.g., "Dynamic interior arcs", "Sum calculation text").
- **logic**: The underlying mathematical rules or constraints applied to the visual model.

## Phase 1: Specification Writing
1. [x] Write dev spec for interactive visual tool: **Triangle Angle Sum Theorem**
2. [x] Write dev spec for interactive visual tool: **Pythagorean Theorem**
3. [x] Write dev spec for interactive visual tool: **Exterior Angle Theorem**
4. [x] Write dev spec for interactive visual tool: **Midpoint Theorem**
5. [x] Write dev spec for interactive visual tool: **Basic Proportionality Theorem (Thales's Theorem)**
6. [x] Write dev spec for interactive visual tool: **Equiangular Corollary**
7. [x] Write dev spec for interactive visual tool: **Right Triangle Corollary**
8. [x] Write dev spec for interactive visual tool: **Third Angle Corollary**
9. [x] Write dev spec for interactive visual tool: **Isosceles Triangle Lemma**
10. [x] Write dev spec for interactive visual tool: **Right Triangle Similarity Lemma**
11. [x] Write dev spec for interactive visual tool: **CPCTC (Corresponding Parts of Congruent Triangles are Congruent)**
12. [x] Write dev spec for interactive visual tool: **SSS (Side-Side-Side)**
13. [x] Write dev spec for interactive visual tool: **SAS (Side-Angle-Side)**
14. [x] Write dev spec for interactive visual tool: **ASA (Angle-Side-Angle)**
15. [x] Write dev spec for interactive visual tool: **AAS (Angle-Angle-Side)**
16. [x] Write dev spec for interactive visual tool: **HL (Hypotenuse-Leg)**

## Phase 2: Implementation
**Requirement:** For each tool, locate the existing HTML placeholder in the `tools/` directory and implement the p5.js sketch logic as embedded JavaScript within that file.

### Layout Guidelines (Anti-Scroll Optimization):
To minimize vertical scrolling and keep the interactive tool visible at all times, follow these structural rules:
1. **Compact Header**: Use `text-lg font-bold uppercase tracking-widest` for the theorem title. Keep margins minimal (`mb-4`).
2. **Global Shrinking**: Use `p-4` for the outer container and `p-2` for the `main` card element. 
3. **No Placeholders**: Remove all placeholder `<p>` tags or extra descriptive text within the tool card.
4. **Canvas Sizing**: Set the p5.js canvas height to a maximum of `420px`. Assign `p.createCanvas(container.offsetWidth, 420)` in `setup` and `windowResized`.
5. **No Margins**: Ensure the `canvas-container` has no extra padding or margins that push the sketch down.

1. [x] Implement tool logic: **Triangle Angle Sum Theorem**
2. [x] Implement tool logic: **Pythagorean Theorem**
3. [x] Implement tool logic: **Exterior Angle Theorem**
4. [x] Implement tool logic: **Midpoint Theorem**
5. [ ] Implement tool logic: **Basic Proportionality Theorem (Thales's Theorem)**
6. [ ] Implement tool logic: **Equiangular Corollary**
7. [ ] Implement tool logic: **Right Triangle Corollary**
8. [ ] Implement tool logic: **Third Angle Corollary**
9. [ ] Implement tool logic: **Isosceles Triangle Lemma**
10. [ ] Implement tool logic: **Right Triangle Similarity Lemma**
11. [ ] Implement tool logic: **CPCTC (Corresponding Parts of Congruent Triangles are Congruent)**
12. [ ] Implement tool logic: **SSS (Side-Side-Side)**
13. [ ] Implement tool logic: **SAS (Side-Angle-Side)**
14. [ ] Implement tool logic: **ASA (Angle-Side-Angle)**
15. [ ] Implement tool logic: **AAS (Angle-Angle-Side)**
16. [ ] Implement tool logic: **HL (Hypotenuse-Leg)**
