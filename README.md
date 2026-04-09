# Mumbai Rainfall Interactive Dashboard

This project is a fully hardcoded rainfall analytics website (Flask + HTML/CSS/JavaScript) styled after a dark dashboard design.
All displayed metrics and chart datasets are hardcoded in `static/app.js`.

## Features

- Fully hardcoded UI and datasets (no upload UI, no runtime analysis endpoint)
- View:
  - Hero + summary cards
  - Selected-year rainfall pulse chart
  - Monthly totals and anomaly charts
  - Seasonal comparison chart
  - Model evaluation and 6-month projection charts

## Run locally

1. Create and activate a Python virtual environment (recommended)
2. Install dependencies:

```bash
pip install -r requirements.txt
```

3. Start website:

```bash
python app.py
```

4. Open: `http://127.0.0.1:5000`

## Data format

To change values later, edit the hardcoded arrays and labels in `static/app.js`.
