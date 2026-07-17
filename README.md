# 🚀 Premium Starter Boilerplate: Setup & Execution Guide

Follow these steps exactly every single time you launch a new project using this boilerplate.

## Step 1: Duplicate the Template
Do not work directly in the master template folder. Keep it clean.
1. Copy this folder to your desired project directory:
   ```bash
   cp -r ~/path/to/nextjs-starter-template ~/path/to/my-new-app
   cd ~/path/to/my-new-app
   ```
2. Install your standard project dependencies:
   ```bash
   npm install
   ```

## Step 2: Initialize your AI Agent (Proxy Workflow)
Initialize the token-saving proxy environment and launch the agent.

1. Open a terminal tab at your project root and start your local proxy server:
   ```bash
   fcc-server
   ```
2. Open a new terminal tab and start Claude Code inside your Cursor workspace with local permission gates bypassed:
   ```bash
   fcc-claude --dangerously-skip-permissions
   ```
3. Claude Code will automatically ingest your `CLAUDE.md` constitution and lock into your $50,000 quality design standards.

## Step 3: Pick Your Design System (Run /onboard)
Select the visual theme for your application.

1. Inside your active Claude Code terminal, run the onboarding command:
   ```bash
   /onboard
   ```
2. Select your favorite style from the alphabetized interactive list of 82 custom design systems.
3. The agent will automatically write your choice to `DESIGN.md` at your root and dynamically update `tailwind.config.ts` with the new color tokens, borders, and shadows.

## Step 4: Generate Gorgeous Components (Run /ui)
Build your application using your chosen premium design tokens.

1. Inside your active Claude Code terminal, run the component generator command:
   ```bash
   /ui [describe your component]
   ```
   Example: `/ui Create a premium multi-metric analytics card with hover transitions and micro-charts.`
2. The agent will read your active `DESIGN.md` file and output a fully interactive, beautifully typed component directly into `src/components/ui/` with zero visual slop.
