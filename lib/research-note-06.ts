import type { ResearchUpdate } from "./site-content-v2";

export const researchNote06: ResearchUpdate = {
  title: "Prediction is not validation: when computational convergence still needs biological testing",
  slug: "prediction-is-not-validation",
  date: "4 December 2026",
  dateIso: "2026-12-04",
  contentType: "researchNote",
  category: "Research Note",
  author: "Dr. Elnaz Kyavar",
  shortSummary: "Why molecular docking, network pharmacology, molecular dynamics, target prediction, and convergent computational evidence can prioritize a mechanism without establishing target engagement, functional modulation, or causal dependency.",
  fullBody: [
    "A compound is predicted to bind a receptor. Docking reports a favorable score. Network pharmacology identifies the same pathway. Molecular dynamics suggests a stable interaction. Gene expression changes in the expected direction. When several analyses point toward the same biological story, the mechanism can begin to look validated.",
    "But prediction and validation answer different questions.",
    "Computational methods are powerful because they help identify where to look. Molecular docking can assess whether a proposed interaction is structurally plausible under a model. Molecular dynamics can explore the behavior and stability of a modeled complex over time. Network pharmacology and target-prediction approaches can integrate prior knowledge, databases, chemical information, and pathway structure to prioritize candidate targets and mechanisms. These approaches can make a hypothesis more coherent and more testable. They do not, by themselves, establish that the predicted interaction occurs in the biological system being studied.",
    "This distinction creates an evidence gap between a model output and a biological claim. Predicted binding does not establish physical target engagement. Physical engagement does not automatically establish functional modulation. A change in pathway-associated expression or signaling does not establish that the proposed target or pathway is required for the phenotype. Each step represents a different claim and therefore requires evidence appropriate to that claim.",
    "Apparent computational convergence also needs careful interpretation. Docking, network pharmacology, literature mining, enrichment analyses, and other prediction methods may appear to provide several independent lines of support while drawing on overlapping databases, annotations, training information, assumptions, or prior biological knowledge. Agreement among outputs can increase confidence that a hypothesis is worth investigating, but the number of agreeing methods should not be mistaken for the number of independent biological tests.",
    "Experimental validation is therefore not a ceremonial final step added after a computational story has already been accepted. Its purpose is to challenge the prediction. A useful experiment creates the possibility that the proposed model could fail.",
    "The appropriate test depends on the claim. A binding claim requires evidence that addresses binding or target engagement. A functional claim requires evidence that the proposed interaction alters relevant biological function. A dependency claim requires perturbation showing that the response changes when the proposed target or pathway is disrupted. Stronger mechanistic inference can emerge when direct measurement, functional perturbation, downstream consequences, phenotype-level effects, and—where appropriate—rescue or complementary experiments converge.",
    "A useful evidence chain therefore moves from predicted binding to physical engagement, from engagement to pathway response, and from pathway response to phenotype and causal dependency. The chain should not be treated as automatically complete simply because the first link is computationally persuasive or because several prediction tools agree.",
    "This also changes how mechanistic language should be calibrated. Predicted evidence may support the statement that a compound may bind a target. Direct engagement evidence can support that binding occurs in the relevant context. Functional evidence can support modulation of a pathway or process. Causal evidence requires a stronger demonstration that the proposed component contributes to, or is required for, the phenotype under the tested conditions.",
    "So the critical question is not only how many methods support the proposed mechanism. It is: which part of the proposed mechanism has actually been tested in the biological system?",
    "Prediction can tell us what is worth testing. It cannot tell us that the biology has already been proven."
  ],
  tags: ["prediction is not validation", "experimental validation", "mechanistic validation", "molecular docking", "molecular dynamics", "network pharmacology", "target prediction", "drug-target interaction prediction", "target engagement", "functional validation", "causal inference", "mechanistic evidence", "biological mechanism of action", "computational biology", "pathway dependency", "evidence calibration"],
  featuredOnHome: true,
  video: {
    src: "/videos/RN06_Prediction_Is_Not_Validation_FINAL.mp4",
    duration: "105 sec",
    title: "Prediction is not validation — Research Note 06"
  }
};