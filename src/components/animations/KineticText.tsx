export default function KineticText({
  text,
}: {
  text: string
}) {
  return (
    <span
      className="kinetic-word"
      aria-label={text}
    >
      {text.split('').map((letter, index) => (
        <span
          key={index}
          aria-hidden="true"
          className="kinetic-letter inline-block"
        >
          {letter}
        </span>
      ))}
    </span>
  )
}
