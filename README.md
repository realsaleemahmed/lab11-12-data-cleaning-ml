# Customer Churn Analytics: data cleaning + ML model

**Live dashboard:** https://churn-analytics-one.vercel.app

Predicting which telecom customers are about to cancel. The project takes 1,030 messy raw rows, cleans them, finds what drives churn, and trains and compares four classifiers. The results are presented in a small web dashboard.

![Python](https://img.shields.io/badge/Python-3776AB?logo=python&logoColor=white)
![pandas](https://img.shields.io/badge/pandas-150458?logo=pandas&logoColor=white)
![scikit-learn](https://img.shields.io/badge/scikit--learn-F7931E?logo=scikitlearn&logoColor=white)
![Jupyter](https://img.shields.io/badge/Jupyter-F37626?logo=jupyter&logoColor=white)

![Churn analytics dashboard](docs/dashboard.png)

## Results at a glance

| | |
|---|---|
| Best model | **K-Nearest Neighbours** |
| Test accuracy | **76.5%** on 200 customers the model never saw |
| F1-score | **0.715** (precision 0.720, recall 0.711) |
| Churners caught | **59 of 83** |
| Clean data | 1,030 → **1,000** rows, **0** missing values |

### What drives churn
- **Contract type:** month-to-month customers churn **62.7%**, versus **13.8%** on two-year contracts (about 4.5× more).
- **Tenure:** **62.4%** of customers in their first year leave, versus **8.2%** after four years.
- **Support calls:** churn roughly doubles from 0 calls (28%) to 4 calls (57%).

### Model comparison (ranked by F1)

| Model | Train acc. | Test acc. | Precision | Recall | F1 |
|---|---|---|---|---|---|
| **K-Nearest Neighbours** | 0.766 | **0.765** | 0.720 | 0.711 | **0.715** |
| Logistic Regression | 0.788 | 0.755 | 0.743 | 0.627 | 0.680 |
| Decision Tree | 0.802 | 0.730 | 0.679 | 0.663 | 0.671 |
| Random Forest | 0.914 | 0.745 | 0.735 | 0.602 | 0.662 |

Random Forest had the best training score but overfitted (91.4% train vs 74.5% test). F1 was used to pick the winner because 42% of customers churn, so accuracy alone can hide a model that misses churners.

## 1. Data cleaning (Lab 11)

| Problem found | Fix applied |
|---|---|
| 30 duplicate rows | `drop_duplicates()` |
| `monthly_charges` stored as text with `$` | stripped symbol, converted to float |
| Inconsistent labels (`M`, `male`, ` Female`, `1 year`, `Monthly` …): 7 variants each for gender and contract | normalised with mapping dictionaries |
| Impossible ages (150, -1, 999 …) | treated as missing |
| Extreme `support_calls` | capped with the IQR rule |
| 194 missing values in 4 columns | median / rebuilt from monthly × tenure / mode |
| Categorical features | one-hot encoding |
| Different numeric scales | `StandardScaler` |

## 2. Model training (Lab 12)
- 80/20 stratified train–test split (800 / 200)
- Logistic Regression, Decision Tree, Random Forest and K-Nearest Neighbours
- Compared on accuracy, precision, recall and F1
- Best model saved as `models/churn_model.pkl`

The dashboard numbers come from the notebooks; the confusion matrix was recomputed by loading the saved model and scoring `data/processed/test_set.csv`.

## Project structure
```
├── index.html, web/                      # results dashboard (static, no build step)
├── data/
│   ├── raw/customer_churn_raw.csv        # original messy data (1,030 rows)
│   └── processed/                        # clean, model-ready and test-set CSVs
├── notebooks/
│   ├── Lab11_Data_Cleaning_Preprocessing.ipynb
│   └── Lab12_Model_Building_Training.ipynb
├── models/churn_model.pkl                # best trained model
├── docs/dashboard.png
└── requirements.txt
```

## How to run
Notebooks:
```bash
pip install -r requirements.txt
jupyter notebook notebooks/
```
Run `Lab11_…` first (it creates the processed data), then `Lab12_…`.

Dashboard: open `index.html`, or serve the folder with `python -m http.server`.

> The dataset is synthetic and was generated for teaching purposes. It contains no real customer data.

## Author
**Saleem Ahmed** · [Portfolio](https://saleemahmed.vercel.app) · [GitHub](https://github.com/realsaleemahmed) · [LinkedIn](https://www.linkedin.com/in/realsaleemahmed/)
