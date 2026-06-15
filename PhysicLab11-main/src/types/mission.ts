export type MissionDifficulty = "easy" | "medium" | "hard";

export type ExperimentType =
    | "ohm-law"
    | "series-circuit"
    | "capacitor"
    | "coulomb-force"
    | "motion"
    | "newton-second-law";

export type Mission = {
    id: string;
    title: string;
    knowledge: string;
    difficulty: MissionDifficulty;
    experimentType: ExperimentType;
    scenario: string;
    initialProblem:string;
    correctFix:string;
    objective: string;
    formula: string;
    explanation: string;
    grade: 10 | 11;
};