type ProofStripProps = {
  items: string[]
}

export default function ProofStrip({ items }: ProofStripProps) {
  return (
    <section className="proof-strip" aria-label="Core capabilities">
      <div className="container proof-strip__inner">
        {items.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
    </section>
  )
}
