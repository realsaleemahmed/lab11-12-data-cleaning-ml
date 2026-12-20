# Lab 11 & Lab 12 – Data Cleaning, Preprocessing and ML Model Training

Practical work for **Lab 11 (Data Cleaning and Preprocessing)** and **Lab 12 (Machine Learning Model Building and Training)**, using a telecom customer-churn dataset.

## Repository structure
```
lab11-12-data-cleaning-ml/
├── data/
│   ├── raw/customer_churn_raw.csv                # original messy data (1,030 rows)
│   └── processed/
│       ├── customer_churn_clean.csv              # Lab 11 output – cleaned, readable
│       ├── customer_churn_model_ready.csv        # Lab 11 output – encoded + scaled
│       └── test_set.csv                          # Lab 12 held-out test data
├── notebooks/
│   ├── Lab11_Data_Cleaning_Preprocessing.ipynb
│   └── Lab12_Model_Building_Training.ipynb
├── models/churn_model.pkl                        # best trained model (Lab 12)
├── requirements.txt
└── README.md
```

## Lab 11 – Data Cleaning and Preprocessing
| Problem found | Fix applied |
|---|---|
| 30 duplicate rows | `drop_duplicates()` |
| `monthly_charges` stored as text with `$` | stripped symbol, converted to float |
| Inconsistent labels (`M`, `male`, ` Female`, `1 year`, `Monthly` …) | normalised with mapping dictionaries |
| Impossible ages (150, -1, 999 …) | treated as missing |
| Extreme `support_calls` | capped with IQR rule |
| Missing values in 4 columns | median / derived value / mode imputation |
| Categorical features | one-hot encoding |
| Different numeric scales | `StandardScaler` |

Result: **1,000 clean records, 0 missing values.**

## Lab 12 – Model Building and Training
- 80/20 stratified train–test split
- Models trained: Logistic Regression, Decision Tree, Random Forest, K-Nearest Neighbours
- Compared on Accuracy, Precision, Recall and F1-score
- Best model (by F1): **K-Nearest Neighbours**, test accuracy **0.765**, F1 **0.715**
- Saved as `models/churn_model.pkl`

## How to run
```bash
pip install -r requirements.txt
cd notebooks
jupyter notebook
```
Run `Lab11_…` first (it creates the processed data), then `Lab12_…`.

> Note: the dataset is synthetic and was generated for teaching purposes. It contains no real customer data.
