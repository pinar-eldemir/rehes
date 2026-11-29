# REHES — Research on Higher Education and Science in Switzerland

Standalone community website for **REHES** (*Research on Higher Education and Science in Switzerland*), migrating and modernising the complete archive from [rehes.uzh.ch](https://www.rehes.uzh.ch/en.html) alongside 2026 newsletters and LinkedIn community channels.

**Developed by [Pınar Eldemir](https://github.com/pinar-eldemir)** (Coordinator, REHES · Università della Svizzera italiana).

## What Is Included
- **Home & Overview:** Network background, establishment, founding CHESS project report, Position Paper (2020), and Network Principles (2022).
- **Newsletters:** Full web & print-to-PDF edition of **Issue 2 / 2026 (1 December 2026)**, Issue 1 / 2026 summary, and the complete 2020–2024 PDF archive (9 issues).
- **Conferences Explorer (REHES I–VII):** Complete interactive archive of all seven national REHES conferences (2019–2025) with programmes, calls for contributions, workshop reports, and video links.
- **Searchable Members Directory:** All 67 listed REHES members with institutional profile links, live search, and institution filter pills, plus coordination details.
- **News & Events Archive:** Complete 2019–2026 chronicle filterable by category.
- **Research Mapping & Partner Links:** All 4 research mapping dashboards/reports and 22 Swiss and international centres, networks, and professional societies.

## Deploying to GitHub Pages (under `pinar-eldemir`)
1. Create a new public repository on GitHub named `rehes` (e.g. `https://github.com/pinar-eldemir/rehes`).
2. Push this directory to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial REHES standalone website and Issue 2 / 2026 newsletter"
   git branch -M main
   git remote add origin https://github.com/pinar-eldemir/rehes.git
   git push -u origin main
   ```
3. In GitHub, open **Settings → Pages**, select **Deploy from a branch**, choose `main` and `/ (root)`, and save.
4. Your site will be live at `https://pinar-eldemir.github.io/rehes/`.
