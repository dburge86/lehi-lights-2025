---
name: light-researcher
description: Browser-based research skill for discovering Christmas light displays in Lehi, Utah. Extracts addresses, FM frequencies, and owner confirmation dates from 2025 holiday maps.
---

# Light Researcher Skill

## Usage

Activate this skill when:

- The user wants to find Christmas light displays in a specific area (default: Lehi, Utah)
- You need to gather FM radio frequencies for synchronized light shows
- You need to compile a verified list of holiday displays with addresses and contact info

## Execution Protocol

### Phase 1: Source Discovery

Use the Browser Subagent to visit these Utah holiday light maps:

1. **KSL 2025 Christmas Lights Map**

   - URL: `https://www.ksl.com/` (search for "Christmas Lights Map 2025")
   - Alternative: `https://www.ksl.com/article/christmas-lights`

2. **Utah Valley 360**

   - URL: `https://utahvalley360.com/`
   - Search for: "Christmas lights" or "holiday lights 2025"

3. **Google Search Fallback**
   - Query: `"Lehi Christmas Lights 2025" site:ksl.com OR site:utahvalley360.com`

### Phase 2: Data Extraction

For each display found, extract:

| Field             | Description                                         |
| ----------------- | --------------------------------------------------- |
| `address`         | Full street address                                 |
| `fm_frequency`    | FM radio frequency if synchronized (e.g., 100.1 FM) |
| `display_name`    | Name of the display (if provided)                   |
| `hours`           | Operating hours                                     |
| `dates`           | Active dates (e.g., "Nov 25 - Dec 31")              |
| `owner_confirmed` | Date the owner confirmed for 2025 (if available)    |
| `notes`           | Special features, donations, etc.                   |

### Phase 3: Output

Save findings to a temporary markdown file for user review:

```bash
# Output path
.agent/skills/light-researcher/output/lehi_lights_2025.md
```

**Output Format:**

```markdown
# Lehi Christmas Lights 2025

> Research Date: [CURRENT_DATE]
> Sources: KSL, Utah Valley 360, Google Search

## Verified Displays

### 1. [Display Name or Address]

- **Address:** [Full Address]
- **FM Frequency:** [Frequency or "None"]
- **Hours:** [Hours]
- **Dates:** [Active Dates]
- **Owner Confirmed:** [Date or "Unconfirmed"]
- **Notes:** [Special features]

---
```

## Dependencies

- Browser Subagent (built-in)
- No external packages required

## Limitations

- Results depend on sources being updated for the current year
- Some displays may not be listed on major maps
- FM frequencies may change year-to-year; always verify
