// da-mlops — deepen
QB["da-mlops"] = (QB["da-mlops"] || []).concat([
[
"Pipelines",
"What does an ML pipeline include end to end?",
"**Why they ask:** MLOps basics.\n\n**Answer:**\n\"Data ingestion and validation, feature engineering, training, evaluation, model registry, deployment, monitoring and retraining triggers — automated and versioned.\"\n\nTip: Versioned end to end.",
"B",
"M",
null,
{
"t": 1,
"f": [
"What is a model registry?",
"A store of trained models with versions, metadata and stage like staging or production."
]
}
],
[
"Drift",
"How do you detect model drift?",
"**Why they ask:** monitoring.\n\n**Answer:**\n\"Monitor input data distributions for data drift and prediction quality against actual outcomes for concept drift. Use statistical tests and alerts, then retrain or investigate.\"\n\nTip: Data versus concept drift.",
"D",
"M",
null,
{
"f": [
"What if labels arrive late?",
"Use proxy metrics and input drift until labels are available."
]
}
],
[
"Feature Store",
"What is a feature store and why use it?",
"**Why they ask:** architecture.\n\n**Answer:**\n\"A central place to define, store and serve features for training and online inference, so the same feature logic is used in both and teams reuse features.\"\n\nTip: Training-serving consistency.",
"D",
"M",
null,
{
"f": [
"What is training-serving skew?",
"When features are computed differently in training and production."
]
}
],
[
"Deployment",
"How do you deploy models safely?",
"**Why they ask:** deployment.\n\n**Answer:**\n\"Shadow mode to compare predictions without impact, canary releases, A/B tests, and fast rollback through the registry.\"\n\nTip: Shadow mode first.",
"D",
"M",
null,
{
"f": [
"What is shadow deployment?",
"Running a new model alongside the current one without using its outputs."
]
}
],
[
"LLMOps",
"How is LLMOps different from classic MLOps?",
"**Why they ask:** modern practice.\n\n**Answer:**\n\"Less training, more prompt and retrieval management, evaluation of generated text, guardrails, cost and latency monitoring, and versioning prompts and models.\"\n\nTip: Prompts are code.",
"D",
"M",
null,
{
"f": [
"How do you version prompts?",
"Store them in source control with evaluation results per version."
]
}
],
[
"Reproducibility",
"How do you make ML experiments reproducible?",
"**Why they ask:** rigor.\n\n**Answer:**\n\"Version data, code, configs and environments, log parameters and metrics with tools like MLflow, and fix random seeds.\"\n\nTip: Version everything.",
"B",
"M",
null,
{
"f": [
"What does MLflow track?",
"Parameters, metrics, artifacts and model versions."
]
}
]
]);
