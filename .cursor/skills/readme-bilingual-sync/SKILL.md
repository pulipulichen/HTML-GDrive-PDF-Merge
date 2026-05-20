---
name: readme-bilingual-sync
description: Maintain bilingual README documents in this project. Use when creating or updating README content, documentation summaries, usage instructions, feature lists, setup steps, or any README section. Keep `README.md` and `README_zh_tw.md` synchronized whenever either file changes.
---

# README Bilingual Sync

## Scope

Apply this skill whenever the task includes creating or modifying README content in this repository.

## Required Files

- English README: `README.md`
- Traditional Chinese README: `README_zh_tw.md`

## Non-Negotiable Rules

1. README must always exist in both English and Traditional Chinese versions.
2. The Traditional Chinese file name must be exactly `README_zh_tw.md`.
3. If either README is changed, update the other language version in the same task.
4. Keep both files aligned in structure and meaning (section order, feature coverage, and user-facing behavior).
5. Both README files must include language switch links to each other near the top.

## Workflow

1. Read both README files before editing.
2. Identify the source change (which language/content was updated).
3. Apply equivalent updates to the other language file:
   - Preserve intent, not word-by-word literal translation.
   - Keep terminology consistent across both files.
4. Verify links, headings, and feature descriptions are still aligned.
   - Confirm the language switch links exist in both `README.md` and `README_zh_tw.md`.
5. Run lint checks for modified README files and fix simple markdown issues immediately.

## Writing Guidance

- Prioritize user-facing behavior over implementation details unless explicitly requested.
- Keep instructions concise and actionable.
- Avoid conflicting statements between language versions.
