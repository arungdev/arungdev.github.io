// Site content. Adding a product means adding an entry to PRODUCTS and
// dropping its screenshots into scratchpad/web — nothing else changes.

const SITE = "https://arungdev.github.io";
const GH_USER = "https://github.com/arungdev";

const OWNER = {
  name: "Arun G",
  handle: "arungdev",
  kicker: "Free · Self-hosted · Windows",
  blurb:
    "I build self-hosted software that puts you in control of where your data lives and which services you connect.",
};

const PRODUCTS = [
  {
    slug: "bankstatementanalytics",
    name: "Bank Statement Analytics",
    tagline:
      "Your bank statements, turned into something you can actually read.",
    summary:
      "Parses HDFC, HDFC Credit Card and IOB statement exports — .txt, .csv and .pdf — into a categorized transaction store, then serves trends, budgets, bills, investments and monthly reports on top of it.",
    status: "shipped",
    version: "5.0.0",
    platform: "Windows 10/11 · 64-bit",
    repo: `${GH_USER}/BankStatementAnalytics`,
    releases: `${GH_USER}/BankStatementAnalytics/releases/latest`,
    // Where release assets live. Asset names carry the version, so bump
    // `version` and these together. Names, sizes and checksums below are the
    // ones GitHub reports for the published release - do not hand-edit them.
    assetBase: `${GH_USER}/BankStatementAnalytics/releases/download/v5.0.0`,
    cover: "01-overview",
    extraScreenshots: ["18-splits", "19-goals", "20-search"],
    accent: "#4F46E5",
    dockerRelease: {
      version: "5.0.0",
      tag: "arungs125/bankstatementanalytics:5.0.0",
      url: "https://hub.docker.com/r/arungs125/bankstatementanalytics/tags?name=5.0.0",
      summary: "A major update with Ask AI across the app, saved chats, financial summaries, and reviewable category suggestions.",
    },

    // The three-step story most product sites lead with, told once.
    howItWorks: [
      [
        "export",
        "Export a statement",
        "Download the statement your bank already offers — .txt, .csv or .pdf. No credentials are ever asked for.",
      ],
      [
        "import",
        "Drop it in",
        "Pick the account, drop the file. Duplicates are skipped, so overlapping ranges are safe. Or point it at a folder and forget about it.",
      ],
      [
        "read",
        "See where the money went",
        "Transactions are categorized by merchant on the way in. Trends, budgets, bills and monthly reports follow from there.",
      ],
    ],

    // Concrete, checkable claims rather than "we take privacy seriously".
    trust: [
      [
        "lock",
        "No account to create",
        "You choose a username on first run and it is stored on your machine. There is no sign-up and no server holding it.",
      ],
      [
        "plug",
        "No bank connection",
        "It never asks for net banking credentials and never talks to your bank. It reads files you already have.",
      ],
      [
        "home",
        "Optional AI sharing",
        "With Gemini connected, financial attachments are previewed and sent only after you approve them.",
      ],
      [
        "code",
        "Readable source",
        "The code is public. If you would rather not trust a downloaded binary, build it yourself.",
      ],
    ],

    highlights: [
      [
        "Reads the files your bank already gives you",
        "No screen-scraping, no bank credentials, no third-party aggregator. Export a statement from net banking and drop it in.",
      ],
      [
        "Self-hosted data",
        "Keep your database on your own machine or server. Optional AI features use the Gemini project you connect.",
      ],
      [
        "Understands credit cards properly",
        "Billing cycles, minimum due, payment dates and utilisation — modelled separately from savings accounts, because they behave differently.",
      ],
      [
        "Knows a transfer is not spending",
        "Money moved between your own accounts is detected and excluded from income and spend, so the totals mean something.",
      ],
    ],

    // Release history with multi-version support. First entry is treated as the latest.
    versions: [
      {
        "version": "5.0.0",
        "date": "2026-11-29",
        "status": "Latest",
        "isLatest": true,
        "notesUrl": "https://github.com/arungdev/BankStatementAnalytics/releases/tag/v5.0.0",
        "assetBase": "https://github.com/arungdev/BankStatementAnalytics/releases/download/v5.0.0",
        "summary": "Major upgrade from v3.1.0 with the AI Assistant, approved financial attachments, and simpler self-hosted deployment.",
        "downloads": [
          {
            "kind": "primary",
            "label": "Download for Windows",
            "sub": "Installer · v5.0.0 · 64-bit",
            "file": "BankStatementAnalytics-Setup-5.0.0.exe",
            "size": "67.0 MB",
            "sha256": "e88f1592ae8570cb3a24dae891bf3c4f79385c86a08f25b7c92281ae8767dfe1",
            "note": "Installs the app as a Windows service. Administrator rights are required."
          },
          {
            "kind": "secondary",
            "label": "Portable build",
            "sub": "ZIP · v5.0.0 · no installer",
            "file": "BankStatementAnalytics-Portable-5.0.0.zip",
            "size": "105.2 MB",
            "sha256": "d14cba0b7170f13197b202875e93e848f68b0b05270f1db9269daa93c439c716",
            "note": "Extract the ZIP and run the application directly."
          },
          {
            "kind": "cloud",
            "label": "Cloud deployment",
            "sub": "ZIP · v5.0.0 · Ubuntu",
            "file": "BankStatementAnalytics-Cloud-5.0.0.zip",
            "size": "49.5 KB",
            "sha256": "db5b52089f47c75d7687f2cf35bae35b383b102325959573fb3ea08c397138f5",
            "note": "Includes setup and update tools for the published Docker image."
          }
        ]
      },
      {
        version: "3.1.0",
        date: "2026-10-11",
        status: "Previous",

        notesUrl: `${GH_USER}/BankStatementAnalytics/releases/tag/v3.1.0`,
        assetBase: `${GH_USER}/BankStatementAnalytics/releases/download/v3.1.0`,
        summary:
          "Reliability and performance release: account-scoped statement import duplicate detection, atomic persistence, protected PDF passwords, import review warnings, scoped search navigation fixes, and frontend performance optimizations.",
        downloads: [
          {
            kind: "primary",
            label: "Download for Windows",
            sub: "Installer · v3.1.0 · 64-bit",
            file: "BankStatementAnalytics-Setup-3.1.0.exe",
            size: "66.7 MB",
            sha256:
              "574f1039696a9e5852cd8cf535e347307c2722f391ca8e1e11ae0050f53aa24e",
            note: "Installs to Program Files and registers a background service, so the app is running whenever your PC is. Opens at localhost:5080 from the desktop shortcut. Needs administrator rights to install.",
          },
          {
            kind: "secondary",
            label: "Portable build",
            sub: "ZIP · v3.1.0 · no installer",
            file: "BankStatementAnalytics-Portable-3.1.0.zip",
            size: "101.3 MB",
            sha256:
              "8cd00c50737d0957a4bcfe322efaaaf47cc8e2d824cb6e208c2ae2bc12442582",
            note: "Unzip and run the executable directly. Nothing is written outside the folder you extract it to. No service is registered, so the app runs only while the window is open.",
          },
        ],
      },
      {
        version: "3.0.0",
        date: "2026-10-04",
        status: "Previous",
        isLatest: false,
        notesUrl: `${GH_USER}/BankStatementAnalytics/releases/tag/v3.0.0`,
        assetBase: `${GH_USER}/BankStatementAnalytics/releases/download/v3.0.0`,
        summary:
          "Major feature release: bill splits and shared expense groups, multi-profile Google Pay activity import with automatic bank statement matching, complete responsive mobile and tablet redesign, custom TagPicker popovers, categorized settings, and local network (LAN) sharing controls.",
        downloads: [
          {
            kind: "primary",
            label: "Download for Windows",
            sub: "Installer · v3.0.0 · 64-bit",
            file: "BankStatementAnalytics-Setup-3.0.0.exe",
            size: "66.7 MB",
            sha256:
              "9722a1bfdd9f7044d620f6652c3b3efc84fc7d55ed0c415bf96039386c5c1141",
            note: "Installs to Program Files and registers a background service, so the app is running whenever your PC is. Opens at localhost:5080 from the desktop shortcut. Needs administrator rights to install.",
          },
          {
            kind: "secondary",
            label: "Portable build",
            sub: "ZIP · v3.0.0 · no installer",
            file: "BankStatementAnalytics-Portable-3.0.0.zip",
            size: "101.3 MB",
            sha256:
              "77707a857957afc90f488b73141e8de0ff86089d020681034ee58f4ac2fd81fc",
            note: "Unzip and run the executable directly. Nothing is written outside the folder you extract it to. No service is registered, so the app runs only while the window is open.",
          },
        ],
      },
      {
        version: "2.0.0",
        date: "2026-09-20",
        status: "Previous",
        isLatest: false,
        notesUrl: `${GH_USER}/BankStatementAnalytics/releases/tag/v2.0.0`,
        assetBase: `${GH_USER}/BankStatementAnalytics/releases/download/v2.0.0`,
        summary:
          "Major feature release: global search modal (/), forex and international transaction tracking, annual financial summary, spending heatmap, burn rate and runway planning tools, enhanced table filters, and automated database migrations.",
        downloads: [
          {
            kind: "primary",
            label: "Download for Windows",
            sub: "Installer · v2.0.0 · 64-bit",
            file: "BankStatementAnalytics-Setup-2.0.0.exe",
            size: "66.2 MB",
            sha256:
              "a5a404a1932938483887ebab629a1cd32cf01d920a14daf1fdf740fac408ed1d",
            note: "Installs to Program Files and registers a background service, so the app is running whenever your PC is. Opens at localhost:5080 from the desktop shortcut. Needs administrator rights to install.",
          },
          {
            kind: "secondary",
            label: "Portable build",
            sub: "ZIP · v2.0.0 · no installer",
            file: "BankStatementAnalytics-Portable-2.0.0.zip",
            size: "100.7 MB",
            sha256:
              "c3c9b83bb7ea283126d47f331a84edfbbf5db4fcbf9f7168db45891d1e50dc3e",
            note: "Unzip and run the executable directly. Nothing is written outside the folder you extract it to. No service is registered, so the app runs only while the window is open.",
          },
        ],
      },
      {
        version: "1.0.0",
        date: "2026-08-02",
        status: "Archived",
        isLatest: false,
        notesUrl: `${GH_USER}/BankStatementAnalytics/releases/tag/v1.0.0`,
        assetBase: `${GH_USER}/BankStatementAnalytics/releases/download/v1.0.0`,
        summary:
          "Initial public release: statement import for three banks (.txt, .csv, .pdf), categorization, trends, budgets, bills, investments, and reports.",
        downloads: [
          {
            kind: "primary",
            label: "Download for Windows",
            sub: "Installer · v1.0.0 · 64-bit",
            file: "BankStatementAnalytics-Setup-1.0.0.exe",
            size: "66.2 MB",
            sha256:
              "582bff5a27978af303e50313ed7f085b5d3f5b0622d00e9703b95f2f5b0a5f87",
            note: "Installs to Program Files and registers a background service, so the app is running whenever your PC is. Opens at localhost:5080 from the desktop shortcut. Needs administrator rights to install.",
          },
          {
            kind: "secondary",
            label: "Portable build",
            sub: "ZIP · v1.0.0 · no installer",
            file: "BankStatementAnalytics-Portable-1.0.0.zip",
            size: "100.6 MB",
            sha256:
              "392dcdfee65cfd30458946bdb171f039063b06eac40d033ade6a0fadb6493db4",
            note: "Unzip and run the executable directly. Nothing is written outside the folder you extract it to. No service is registered, so the app runs only while the window is open.",
          },
        ],
      },
    ],

    // Backward-compatible getter pointing to the latest version's downloads.
    get downloads() {
      return this.versions[0].downloads;
    },

    requirements: [
      ["Operating system", "Windows 10 or 11, 64-bit"],
      ["Disk space", "About 400 MB installed"],
      [
        "Database",
        "None to install — PostgreSQL 18 is bundled and runs embedded",
      ],
      ["Runtime", "None — the .NET runtime is built into the executable"],
    ],

    // The tour, grouped the way the product groups itself.
    sections: [
      {
        id: "dashboard",
        eyebrow: "Dashboard",
        title: "See the whole picture",
        blurb:
          "Every figure on these pages is derived from parsed statement rows — nothing is entered by hand.",
        plates: [
          [
            "01-overview",
            "Overview",
            "Income, spend and net flow for the selected account, a six-month cash-flow curve, top merchants by value and a paged activity feed.",
          ],
          [
            "02-trends",
            "Trends",
            "Income against spend over time, switchable between daily, weekly and monthly buckets. Each bar drills through to the transactions behind it.",
          ],
          [
            "03-insights",
            "Spending insights",
            "Spend grouped by category, merchant or tag — bar chart, share donut and a full ranked breakdown that totals to the same number.",
          ],
          [
            "10-reports",
            "Monthly report",
            "A closeable month: opening and closing balance, spend by category, top merchants and deposits — exportable to PDF.",
          ],
        ],
      },
      {
        id: "activity",
        eyebrow: "Activity",
        title: "Down to the individual row",
        blurb: "The ledger, and the entities the app infers from it.",
        plates: [
          [
            "04-transactions",
            "Transactions",
            "The full ledger with date-range, search and category filters, inline recategorization and per-transaction overrides.",
          ],
          [
            "05-merchants",
            "Merchants",
            "Counterparties resolved from raw UPI and narration strings, each with a default category, linked identifiers and lifetime spend. Bulk-editable.",
          ],
          [
            "06-transfers",
            "Transfers",
            "Self-transfers detected by matching a debit in one account to an equal credit in another within a few days — marking a pair removes it from income and spend, so moving your own money never counts as either.",
          ],
        ],
      },
      {
        id: "planning",
        eyebrow: "Planning",
        title: "Forward-looking, not just historical",
        blurb:
          "Commitments the app tracks against what the statements actually show.",
        plates: [
          [
            "08-budgets",
            "Budgets",
            "Recurring monthly limits per category, measured against real spend in any chosen month. Over-budget states are colour-coded and stated in rupees, not just percentages.",
          ],
          [
            "07-bills",
            "Bills & reminders",
            "Recurring bills with due-soon severity, monthly totals and paid-this-cycle tracking, plus opt-in desktop reminders.",
          ],
          [
            "09-investments",
            "Investments",
            "Recurring and fixed deposits picked out of the statement narration — contributions paid so far, next expected instalment, and matured returns.",
          ],
        ],
      },
      {
        id: "card",
        eyebrow: "Credit card",
        title: "Cards get their own model",
        blurb:
          "A credit card statement is not a bank statement — billing cycles, a minimum due and a limit have no equivalent in a savings account, so these surfaces exist only for card accounts.",
        plates: [
          [
            "13-credit-card",
            "Card overview",
            "Total and minimum due, payment due date, statement period, reward balance, credit utilisation against the limit, and spend per billing cycle.",
          ],
          [
            "14-cc-report",
            "Card report",
            "The same monthly report shape, re-anchored to the billing cycle rather than the calendar month.",
          ],
        ],
      },
      {
        id: "import",
        eyebrow: "Import & setup",
        title: "Getting data in",
        blurb:
          "Three banks, four file formats. Parsers are registered per bank and extension, with content-sniffing as a fallback when the pairing is unfamiliar.",
        plates: [
          [
            "11-upload",
            "Upload a statement",
            "Drag-and-drop import for HDFC, HDFC Credit Card and IOB in .txt, .csv and .pdf. Re-uploading is safe — rows are deduplicated on bank reference — and any import can be reverted whole.",
          ],
          [
            "12-settings",
            "Settings",
            "Linked accounts with live balances, category management, reminder and privacy preferences, appearance, local network access and software updates.",
          ],
          [
            "00b-onboarding",
            "First-run guide",
            "A short guide on first login, reopenable any time from the header.",
          ],
          [
            "00-login",
            "Sign in",
            "Cookie-based auth with lockout after repeated failures. First run creates the admin account.",
          ],
        ],
      },
      {
        id: "dark",
        eyebrow: "Dark mode",
        title: "Both themes, equally",
        blurb:
          "Themes are token-level — chart colours are read from the same CSS custom properties as the rest of the UI, so plots recolour with the page instead of staying stuck in a light-mode palette.",
        plates: [
          ["15-dark-overview", "Overview · dark", ""],
          ["16-dark-insights", "Insights · dark", ""],
          ["17-dark-trends", "Trends · dark", ""],
        ],
      },
    ],

    stack: [
      "ASP.NET Core · net10.0",
      "React 19 + Vite",
      "PostgreSQL",
      "NHibernate",
      "Chart.js / Recharts",
      "PDFsharp",
    ],
  },
];

module.exports = { SITE, GH_USER, OWNER, PRODUCTS };
