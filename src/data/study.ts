import { AnalysisData } from "../utils/parser";

// Results of the binding study, shared by the chatbot answers and the start screen
export const studyData: AnalysisData = {
  bestModels: {
    names: ["Random Forest", "Gradient Boosting"],
    accuracy: "100.0%",
    f1: "100.0%",
    roc_auc: "100.0%",
  },
  otherModels: [
    { name: "Logistic Regression", accuracy: "96.50%", f1: "96.37%", roc_auc: "99.61%" },
    { name: "SVM", accuracy: "92.50%", f1: "92.15%", roc_auc: "97.56%" },
    { name: "Neural Network", accuracy: "88.50%", f1: "87.57%", roc_auc: "96.06%" },
  ],
  dataset: {
    total: 1000,
    positive: 484,
    negative: 516,
    features: 42,
  },
  bindingStats: {
    families: [
      { name: "Kinase", count: 162, avgPkd: "7.73" },
      { name: "GPCR", count: 105, avgPkd: "7.63" },
      { name: "Enzyme", count: 98, avgPkd: "7.68" },
      { name: "IonChannel", count: 69, avgPkd: "7.35" },
      { name: "Transporter", count: 50, avgPkd: "7.58" },
    ],
    topTargets: [
      { name: "TRG_2068", family: "Kinase", count: 9 },
      { name: "TRG_2072", family: "Kinase", count: 9 },
      { name: "TRG_2052", family: "Enzyme", count: 9 },
    ],
  },
};

// Test accuracy per model, best first
export const modelAccuracy = [
  ...studyData.bestModels.names.map((name) => ({ name, accuracy: parseFloat(studyData.bestModels.accuracy) })),
  ...studyData.otherModels.map((m) => ({ name: m.name, accuracy: parseFloat(m.accuracy) })),
];
