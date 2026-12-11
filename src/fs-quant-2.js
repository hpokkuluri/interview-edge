// fs-quant — deepen
QB["fs-quant"] = (QB["fs-quant"] || []).concat([
[
"Statistics",
"How do you avoid overfitting a trading model?",
"**Why they ask:** rigor.\n\n**Answer:**\n\"Use out-of-sample and walk-forward testing, limit parameters, account for transaction costs, correct for multiple testing and prefer economically sensible signals.\"\n\nTip: Out-of-sample.",
"D",
"S",
null,
{
"t": 1,
"f": [
"What is look-ahead bias?",
"Using information in a backtest that wasn't available at the time."
]
}
],
[
"Risk",
"How do you measure portfolio risk beyond VaR?",
"**Why they ask:** risk.\n\n**Answer:**\n\"Expected shortfall, stress tests, scenario analysis, factor exposures and drawdown analysis.\"\n\nTip: Expected shortfall.",
"D",
"S",
null,
{
"f": [
"Why is expected shortfall preferred?",
"It captures losses beyond the VaR threshold."
]
}
],
[
"Time Series",
"What is stationarity and why does it matter?",
"**Why they ask:** statistics.\n\n**Answer:**\n\"A stationary series has stable mean and variance over time. Many models assume it, so non-stationary prices are often turned into returns.\"\n\nTip: Use returns.",
"D",
"M",
null,
{
"f": [
"How do you test stationarity?",
"With tests like Augmented Dickey-Fuller."
]
}
],
[
"Coding",
"How do you write production-quality quant code?",
"**Why they ask:** engineering.\n\n**Answer:**\n\"Version control, tests, clear structure, vectorized operations, code reviews and reproducible research.\"\n\nTip: Tests and reviews.",
"B",
"M",
null,
{
"f": [
"Which languages do quants use?",
"Python for research, C++ for low-latency systems."
]
}
]
]);
