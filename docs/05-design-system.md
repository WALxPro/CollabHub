# 05 - Design System

> **Project:** Collab Hub
> **Sprint:** 0.2 – Frontend Foundation

---

# Purpose

This document defines the visual language and design principles of Collab Hub.

The goal is to build a consistent, scalable, accessible, and maintainable design system that can be used across the entire application.

Every UI component must follow the standards defined in this document.

---

# Design Philosophy

Collab Hub is a modern workspace management platform inspired by Jira, Notion, Linear, Trello, and other productivity tools.

## Design Principles

* Clean
* Minimal
* Modern
* Premium
* Productivity Focused
* Dark Mode First
* Accessibility First
* Consistent Spacing
* Reusable Components
* Design Token Driven

---

# Theme

## Primary Theme

Dark UI

## Brand Identity

* Neon Purple
* Neon Pink
* Electric Blue Accent

## Visual Style

* Premium Workspace Experience
* Modern SaaS
* Soft Glow Effects
* Layered Surfaces
* Minimal Visual Noise

---

# Typography

## Font Families

### Headings

**Manrope**

Used for:

* Page Titles
* Workspace Titles
* Section Titles
* Card Titles
* Modal Titles

---

### Body

**Inter**

Used for:

* Paragraphs
* Buttons
* Forms
* Inputs
* Tables
* Sidebar
* Navigation
* Labels
* Tooltips
* Descriptions

---

## Typography Scale

| Token      | Size | Usage             |
| ---------- | ---- | ----------------- |
| Display    | 56px | Marketing Hero    |
| H1         | 40px | Dashboard Title   |
| H2         | 32px | Workspace Title   |
| H3         | 24px | Section Heading   |
| Body Large | 18px | Important Content |
| Body       | 16px | Default Text      |
| Small      | 14px | Secondary Text    |
| Caption    | 12px | Metadata          |

---

## Font Weight

| Weight | Usage            |
| ------ | ---------------- |
| 400    | Body             |
| 500    | Navigation       |
| 600    | Component Titles |
| 700    | Headings         |

---

# Color System

## Background

| Token            | Usage                  |
| ---------------- | ---------------------- |
| Background       | Application Background |
| Surface          | Cards                  |
| Surface Elevated | Modal, Drawer          |
| Surface Hover    | Hover State            |

---

## Typography Colors

| Token                | Usage          |
| -------------------- | -------------- |
| Foreground           | Primary Text   |
| Foreground Secondary | Secondary Text |
| Foreground Muted     | Metadata       |
| Foreground Disabled  | Disabled State |

---

## Brand Colors

| Token            | Usage               |
| ---------------- | ------------------- |
| Primary          | Main Actions        |
| Primary Hover    | Hover State         |
| Primary Active   | Active State        |
| Secondary        | Secondary Actions   |
| Secondary Hover  | Hover State         |
| Secondary Active | Active State        |
| Accent           | Highlights & Charts |

---

## Feedback Colors

| Token       | Usage            |
| ----------- | ---------------- |
| Success     | Success Messages |
| Warning     | Warning Messages |
| Destructive | Errors           |
| Info        | Information      |

---

## Borders

| Token         | Usage          |
| ------------- | -------------- |
| Border        | Default Border |
| Border Strong | Active Border  |
| Ring          | Focus Ring     |

---

# Spacing System

Base Grid: **4px**

Use Tailwind CSS default spacing scale.

| Utility | Value |
| ------- | ----: |
| 1       |   4px |
| 2       |   8px |
| 3       |  12px |
| 4       |  16px |
| 5       |  20px |
| 6       |  24px |
| 8       |  32px |
| 10      |  40px |
| 12      |  48px |
| 16      |  64px |

### Component Guidelines

| Component | Spacing   |
| --------- | --------- |
| Page      | p-8       |
| Section   | py-12     |
| Card      | p-6       |
| Modal     | p-8       |
| Button    | px-4 py-2 |
| Input     | px-4 py-3 |

---

# Border Radius

Use Tailwind radius utilities.

| Token       | Utility      |
| ----------- | ------------ |
| Small       | rounded-md   |
| Medium      | rounded-lg   |
| Large       | rounded-xl   |
| Extra Large | rounded-2xl  |
| Full        | rounded-full |

---

# Shadows

| Token       | Usage           |
| ----------- | --------------- |
| Card        | Default Cards   |
| Modal       | Dialogs         |
| Purple Glow | Primary Hover   |
| Pink Glow   | Secondary Hover |

---

# Icons

Icon Library: **Lucide React**

Guidelines:

* 20px default
* 16px inside buttons
* 24px for page actions
* Use outline icons by default

---

# Component Standards

Every component must:

* Be reusable.
* Be responsive.
* Be accessible.
* Follow semantic HTML.
* Use design tokens.
* Avoid hardcoded values.
* Support dark theme.
* Be fully typed with TypeScript.
* Follow feature-based architecture.

---

# Naming Convention

Use semantic names instead of visual names.

## Good

* Primary
* Secondary
* Surface
* Background
* Foreground
* Muted
* Destructive
* Success

## Avoid

* Purple Button
* Pink Card
* Black Background
* White Text

Semantic naming allows the visual design to evolve without changing component APIs.

---

# Future Sections

The following sections will be added in future sprints:

* Responsive Typography
* Responsive Breakpoints
* Grid System
* Elevation
* Animation
* Motion Guidelines
* Buttons
* Forms
* Inputs
* Select
* Checkbox
* Radio
* Switch
* Cards
* Dialog
* Drawer
* Sidebar
* Navbar
* Tables
* Empty States
* Skeletons
* Loaders
* Toasts
* Charts
* Accessibility Checklist
