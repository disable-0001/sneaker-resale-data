# Sneaker resale data: StockX asks, size premium and retail prices

Open tables on the sneaker resale market: what StockX sellers in Europe ask against the US retail price, how much each size costs, how retail prices moved since 2015, and a catalogue of 13,048 style codes.
[Barcodes.gg](https://barcodes.gg/research), a barcode and price data service for sneakers, publishes the studies and maintains this repository.

- 60 of the 100 best sellers on StockX in Europe ask less than their US retail price (46 with VAT added back).
- Asks for the same styles fell 32% from November 2024 to October 2026.
- EU 42 to 44.5 is the cheapest size run. EU 50.5 and 51.5 ask about 70% more than the median size of the same shoe.
- The median retail price of a Nike Pegasus went from $130 for 2020 releases to $165 for 2026 releases.

**Pick a brand and a size:** [Do these sneakers resell above retail?](https://disable-0001.github.io/sneaker-resale-data/) Also in [Deutsch](https://disable-0001.github.io/sneaker-resale-data/de/), [Français](https://disable-0001.github.io/sneaker-resale-data/fr/), [Español](https://disable-0001.github.io/sneaker-resale-data/es/), [Italiano](https://disable-0001.github.io/sneaker-resale-data/it/) and [Nederlands](https://disable-0001.github.io/sneaker-resale-data/nl/).

The studies use data as of 27 October 2026. The catalogue is the edition of 2 December 2026.

## Use the data

```python
import pandas as pd
base = "https://raw.githubusercontent.com/disable-0001/sneaker-resale-data/main/"
sizes = pd.read_csv(base + "size-premium/by_size.csv")
styles = pd.read_csv(base + "sneaker-catalogue.csv")
```

## Resale premium

The premium is the ask divided by the retail price. At 1.00 the ask equals retail. The study covers 37,059 styles. "With VAT" adds 16% to the ask, which is closer to the price that a consumer sees.

| Release year | Styles | Ask / retail | With VAT | Below retail | Below retail, with VAT |
|---|---:|---:|---:|---:|---:|
| 2019 | 311 | 1.31 | 1.51 | 24.8% | 14.5% |
| 2020 | 634 | 1.38 | 1.61 | 22.2% | 13.1% |
| 2021 | 1,165 | 1.29 | 1.49 | 26.9% | 14.7% |
| 2022 | 1,627 | 1.18 | 1.37 | 32.8% | 19.9% |
| 2023 | 2,549 | 1.08 | 1.25 | 41.0% | 24.2% |
| 2024 | 4,277 | 1.04 | 1.20 | 45.9% | 28.4% |
| 2025 | 6,034 | 0.99 | 1.15 | 50.8% | 32.6% |
| 2026 | 3,443 | 0.95 | 1.10 | 57.2% | 36.2% |

| Brand | Styles | Ask / retail | With VAT | Below retail, with VAT |
|---|---:|---:|---:|---:|
| Nike | 10,883 | 0.98 | 1.14 | 34.3% |
| adidas | 9,292 | 1.00 | 1.16 | 31.7% |
| New Balance | 2,646 | 1.05 | 1.22 | 26.5% |
| Jordan | 2,330 | 1.00 | 1.16 | 32.9% |
| ASICS | 1,948 | 1.04 | 1.20 | 23.2% |
| PUMA | 1,437 | 0.96 | 1.12 | 38.1% |
| On | 1,024 | 1.11 | 1.29 | 18.9% |
| UGG | 750 | 1.12 | 1.30 | 15.6% |
| HOKA | 742 | 1.23 | 1.42 | 15.8% |
| Salomon | 652 | 0.95 | 1.10 | 39.4% |
| Vans | 619 | 1.38 | 1.60 | 10.3% |
| Converse | 587 | 1.18 | 1.36 | 16.9% |
| Crocs | 519 | 1.22 | 1.42 | 8.9% |
| Saucony | 408 | 1.20 | 1.39 | 16.9% |
| Birkenstock | 350 | 1.03 | 1.20 | 19.1% |

![StockX EU asks for the same sneakers since November 2024: all footwear 67.8, released 2023 or earlier 84.1, released 2024 78.8, released 2025 and 2026 51.7.](charts/chart-ask-index.png)

| File | Rows | Content |
|---|---:|---|
| [overall.csv](resale-premium/overall.csv) | 4 | Ask over retail for all styles, styles with a sale in 30 days, the top 1,000 and the top 100 |
| [by_brand.csv](resale-premium/by_brand.csv) | 35 | The same per brand, 30 styles or more |
| [by_model_top_bottom.csv](resale-premium/by_model_top_bottom.csv) | 20 | The ten highest and the ten lowest model families |
| [by_release_year.csv](resale-premium/by_release_year.csv) | 16 | The same per release year |
| [monthly_ask_index.csv](resale-premium/monthly_ask_index.csv) | 464 | Monthly ask index, November 2024 = 100, per brand and release cohort (2025 and 2026 releases: December 2024 = 100) |
| [brand_share_of_sales.csv](resale-premium/brand_share_of_sales.csv) | 63 | Brand share of recorded resale sales, 2022 to 2025 |

Study and method: https://barcodes.gg/research/sneaker-resale-premium-2026

## Size premium

The 200 best-selling styles on StockX in Europe. 1.00 is the median ask over the sizes of the same style.

| EU size | Styles | Ask / median size | Bid-ask spread |
|---|---:|---:|---:|
| 35.5 | 90 | 1.12 | 71% |
| 36 | 142 | 1.03 | 66% |
| 36.5 | 115 | 1.00 | 68% |
| 37.5 | 130 | 1.00 | 62% |
| 38 | 149 | 1.00 | 57% |
| 38.5 | 138 | 1.00 | 60% |
| 39 | 137 | 1.08 | 56% |
| 40 | 193 | 1.00 | 50% |
| 40.5 | 178 | 1.00 | 50% |
| 41 | 149 | 0.96 | 47% |
| 42 | 189 | 0.95 | 41% |
| 42.5 | 180 | 0.95 | 41% |
| 43 | 156 | 0.96 | 38% |
| 44 | 186 | 0.95 | 37% |
| 44.5 | 183 | 0.96 | 40% |
| 45 | 162 | 0.98 | 40% |
| 45.5 | 152 | 0.99 | 43% |
| 46 | 178 | 0.99 | 40% |
| 47 | 141 | 1.04 | 46% |
| 47.5 | 151 | 1.02 | 49% |
| 48.5 | 140 | 1.11 | 50% |
| 49.5 | 128 | 1.35 | 57% |
| 50.5 | 94 | 1.69 | 66% |
| 51.5 | 77 | 1.71 | 74% |
| 52.5 | 78 | 1.49 | 77% |

![Ask per EU size over the median size of the same style: EU 44 0.95, EU 49.5 1.35, EU 50.5 1.69, EU 51.5 1.71.](charts/chart-size-curve.png)

| File | Rows | Content |
|---|---:|---|
| [by_size.csv](size-premium/by_size.csv) | 187 | Ask per EU size over the median size of the same style, and the bid-ask spread |
| [consignment_vs_direct.csv](size-premium/consignment_vs_direct.csv) | 2 | StockX Flex and Alias consignment asks over direct asks |
| [consignment_vs_direct_by_brand.csv](size-premium/consignment_vs_direct_by_brand.csv) | 7 | The same per brand |

Study and method: https://barcodes.gg/research/sneaker-size-premium-2026

## Retail prices

Median US retail price of the styles that a model family released in a year. "n/a" is fewer than 15 styles.

| Model | 2019 | 2020 | 2021 | 2022 | 2023 | 2024 | 2025 | 2026 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Nike Pegasus | $130 | $130 | $130 | $130 | $140 | $150 | $155 | $165 |
| ASICS Gel-Kayano | $150 | $160 | $160 | $160 | $160 | $165 | $165 | $170 |
| Jordan 1 | $110 | $100 | $90 | $100 | $115 | $115 | $120 | $120 |
| Nike Air Force 1 | $110 | $110 | $110 | $120 | $125 | $125 | $125 | $125 |
| Nike Air Max | $150 | $140 | $130 | $130 | $135 | $130 | $140 | $145 |
| adidas Samba | $110 | $100 | $100 | $100 | $110 | $100 | $100 | $110 |
| adidas Gazelle | $110 | $100 | $100 | $142.5 | $110 | $110 | $120 | $130 |
| adidas Superstar | $100 | $94 | $90 | $100 | $110 | $100 | $100 | $120 |
| Converse Chuck 70 | $87.5 | $95 | $90 | $90 | $100 | $100 | $100 | $125 |

![Median US retail price by release year for six model families, 2019 to 2026.](charts/chart-retail-by-model.png)

| File | Rows | Content |
|---|---:|---|
| [median_usd_by_model_and_year.csv](retail-prices/median_usd_by_model_and_year.csv) | 30 | Median US retail price of 30 model families, 2015 to 2026, with the number of styles (`n_` columns) |
| [styles_per_release_year.csv](retail-prices/styles_per_release_year.csv) | 18 | Style codes in the catalogue per brand and release year |
| [barcodes_per_style_by_model.csv](retail-prices/barcodes_per_style_by_model.csv) | 104 | Number of barcodes (one per size) that a style code has, per model family |

Study and method: https://barcodes.gg/research/sneaker-retail-prices-2020-2026

## Style code catalogue

[sneaker-catalogue.csv](sneaker-catalogue.csv) has one row per style code: `brand`, `model`, `style_code`, `name`, `colorway`, `release_date`, `retail_usd`. It holds 13,048 style codes of the model families on barcodes.gg, and it is not a full list of all sneakers. An empty cell means that the catalogue has no clean value. This copy joins line breaks inside names and removes one impossible date.

## Limits

- An ask is an offer to sell. It is not a sale, and a pair can sell lower or not at all.
- The asks come from the view of a VAT-registered seller on StockX in the EU. The 16% for VAT is an estimate from 45 styles.
- The premium compares a European ask with a US retail price without sales tax.
- The size study has no separate curve for women's or children's shoes.
- Each study is a fixed edition. A new edition gets a new folder.

## Current prices and barcodes

This repository holds medians, shares and catalogue fields. It holds no single price and no barcode. For these:

- [sneaker-price-api](https://github.com/disable-0001/sneaker-price-api): current StockX, GOAT (Alias) and eBay prices per size, by style code or barcode.
- [ebay-sold-prices-api](https://github.com/disable-0001/ebay-sold-prices-api): what sneakers sold for on eBay.
- [barcodes-gg-mcp](https://github.com/disable-0001/barcodes-gg-mcp): find a sneaker by its UPC, EAN or GTIN, free and without an account.

## Licence and citation

- `sneaker-catalogue.csv`: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Credit: "Source: Barcodes.GG sneaker catalogue (https://barcodes.gg/research)".
- Study tables: free for editorial use with a link to the study page.

> Barcodes.GG (Reactive Systems SL). Sneaker resale premium index (2026). Data as of 27 October 2026. https://barcodes.gg/research/sneaker-resale-premium-2026

Barcodes.gg is not a partner of StockX, GOAT or the brands. Questions and corrections: mail@barcodes.gg.
