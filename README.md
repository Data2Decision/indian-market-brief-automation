# Indian Market Brief Automation

An automated [Google Apps Script](https://developers.google.com/apps-script) pipeline that fetches live market data and financial news feeds to generate and email structured **Indian pre-market briefs**, **post-market summaries**, and **Saturday weekly equity reviews** via Gmail.

## Features
- **Live Market Data:** Pulls index, equity, and global cue data from Yahoo Finance.
- **News Aggregation:** Parses financial RSS news feeds for curated daily headlines.
- **Scheduled Delivery:** Uses Apps Script time-driven triggers to automatically send pre-market, post-market, and weekly summary emails.
- **Zero Server Cost:** Runs entirely on Google's cloud infrastructure using Google Apps Script and Gmail.

## Setup Instructions
1. Open [Google Apps Script](https://script.google.com/) and create a new project.
2. Copy the contents of `Code.gs` into the editor.
3. Update the recipient email address(es) and any configuration variables at the top of the script.
4. Run the script once manually to grant Gmail and URL Fetch permissions.
5. Go to **Triggers** (clock icon) → **Add Trigger** to schedule your daily pre-market, post-market, and weekly runs.

## Disclaimer
This project is for informational and educational purposes only and does not constitute investment advice.
