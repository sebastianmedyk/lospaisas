# Narzędzia designu użyte przy polerowaniu (5.12.2026, tylko w tym worktree)
- DESIGN.md: referencja stylu docs-szkic/DESIGN-ref-nike.md (awesome-design-md, VoltAgent, MIT) — tylko zasady typografii/rytmu/CTA/fotografii, bez kolorów i assetów marki. Root DESIGN.md opisuje nowy system "Taller de Día".
- Taste-skill design-taste-frontend (Leonxlnx, MIT): `npx skills add ... -a claude-code -y` → .claude/skills (niecommitowane, wersja w skills-lock.json). Checker consistency.mjs → audyt-taste-przed.md.
- Impeccable (pbakaus, Apache-2.0): `npx impeccable install --providers=claude --scope=project`, telemetria off (DO_NOT_TRACK=1), hooki wyłączone w sesji CC. `impeccable detect` → audyt-impeccable-przed.md (12 anty-wzorców, po polerowaniu 0).
- Model CC: claude-opus-5-5. Krótkie osobne sesje (build, polish, drobna poprawka).
- Rollback narzędzi: rm -rf .claude .taste-skill skills-lock.json
