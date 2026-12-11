// da-compvis — deepen
QB["da-compvis"] = (QB["da-compvis"] || []).concat([
[
"Models",
"Which computer vision models do you use?",
"**Why they ask:** core skill.\n\n**Answer:**\n\"CNNs like ResNet for classification, YOLO or DETR for detection, U-Net or Mask R-CNN for segmentation, and vision transformers.\"\n\nTip: Task-specific models.",
"B",
"M",
null,
{
"t": 1,
"f": [
"What is transfer learning?",
"Starting from a pretrained model and fine-tuning on your data."
]
}
],
[
"Data",
"How do you handle limited labeled data?",
"**Why they ask:** data strategy.\n\n**Answer:**\n\"Transfer learning, data augmentation, active learning and synthetic data, with careful validation.\"\n\nTip: Augmentation.",
"D",
"M",
null,
{
"f": [
"What is active learning?",
"Labeling the samples the model is most unsure about."
]
}
],
[
"Metrics",
"How do you evaluate object detection?",
"**Why they ask:** evaluation.\n\n**Answer:**\n\"Precision, recall and mean average precision at IoU thresholds, plus error analysis by class.\"\n\nTip: mAP.",
"D",
"M",
null,
{
"f": [
"What is IoU?",
"Intersection over union between predicted and true boxes."
]
}
],
[
"Deployment",
"How do you deploy vision models on edge devices?",
"**Why they ask:** deployment.\n\n**Answer:**\n\"Optimize with quantization and pruning, use runtimes like TensorRT or ONNX, and test latency and accuracy on device.\"\n\nTip: Quantization.",
"D",
"M",
null,
{
"f": [
"What is quantization?",
"Using lower-precision numbers to speed up models."
]
}
]
]);
