# Squizy

A candy-world runner with a match-3 grid, written in plain WebGL2 without libraries.

- `run/index.html`: screens and styles (the site root is the Squizy World platform)
- `run/scene.js`: game engine, levels (`RAW` table), world colours (`THEMES`), live race (`R`)
- `run/ayar.js`: public Supabase settings
- `sunucu/supabase.sql`: database setup
- `a/`: images, fonts, music

To try it locally: `python3 -m http.server`, then open http://localhost:8000/run/
