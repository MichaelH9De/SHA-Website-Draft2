type ProcessStepperProps = {
  steps: {
    title: string
    description: string
  }[]
}

export default function ProcessStepper({ steps }: ProcessStepperProps) {
  return (
    <div className="process-stepper">
      {steps.map((step, index) => (
        <article className="card process-stepper__item" key={step.title}>
          <span className="process-stepper__number">{String(index + 1).padStart(2, '0')}</span>
          <h3>{step.title}</h3>
          <p>{step.description}</p>
        </article>
      ))}
    </div>
  )
}
