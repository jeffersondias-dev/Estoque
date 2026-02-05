import clsx from "clsx";

export type Step = {
  title: string;
  description: string;
};

type StepperProps = {
  steps: Step[];
  currentStep: number;
};

export const Stepper = ({ steps, currentStep }: StepperProps) => (
  <div className="stepper">
    {steps.map((step, index) => (
      <div
        key={step.title}
        className={clsx("step", {
          active: index === currentStep,
          done: index < currentStep
        })}
      >
        <div className="step-index">{index + 1}</div>
        <div>
          <div className="step-title">{step.title}</div>
          <div className="step-desc">{step.description}</div>
        </div>
      </div>
    ))}
  </div>
);
