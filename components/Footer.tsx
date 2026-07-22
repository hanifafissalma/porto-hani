export const Footer = () => {
  return (
    <footer className="px-6 md:px-10 py-8 border-t hairline">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-2 mono text-sm text-[#6E6E6E]">
        <span>
          © {new Date().getFullYear()} HANIFA FISSALMA — FRONTEND ENGINEER
        </span>
      </div>
    </footer>
  )
}