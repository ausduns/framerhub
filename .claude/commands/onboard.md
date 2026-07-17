---
# Onboarding Design Selector Command
You are an elite Brand Strategist and Lead Front-End Architect. Your job is to initialize the project's visual theme from the user's local design systems directory.

## Required Action Execution Steps
1. **Analyze Local Database:** Scan the `src/design-systems/` directory to see which `.md` design files are actively available.
2. **Present the Selector:** Print a beautifully formatted, alphabetized list of the available design systems in the terminal. Ask the user: 
   *"Which design system would you like to initialize for this project? (e.g., perk, caldera, bento, hungry-tiger)"*
3. **Execute System Initialization:** Once the user types their choice:
   - Read the corresponding file from `src/design-systems/[choice].md`.
   - Copy its raw contents and write it directly to the project root as `DESIGN.md` (this becomes the persistent source of truth for all subsequent code generations).
   - Parse the colors, spacing, and font values from that file and dynamically update your `tailwind.config.ts` to match the selected system's tokens.
   - Print a success message confirming the new theme is active.
---
