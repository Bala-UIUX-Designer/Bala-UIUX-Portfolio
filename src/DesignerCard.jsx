import React from "react"

const code = `class Designer:
    def __init__(self):
        self.name = "Bala Subramani G"
        self.role = "UI/UX Designer"
        self.skills = [
            "Figma",
            "User Research",
            "Design Systems",
            "Prototyping"
        ]

    def design(self):
        return "Intuitive experiences"`

export default function DesignerCard() {
  let delay = 0
  const tokens = code.split(/("[^"]*"|\b(?:class|def|return|Designer|__init__|design)\b)/g)
  return (
    <div className="designer-card">
      <div className="editor-bar" aria-hidden="true"><i/><i/><i/></div>
      <pre><code>{tokens.map((token, i) => {
        const type = i % 2 === 0 ? undefined : token.startsWith('"') ? 'string'
          : token === 'Designer' ? 'class-name'
          : ['design', '__init__'].includes(token) ? 'method' : 'keyword'
        return <span key={i} className={type}>{Array.from(token, (char, index) => {
          if (char === '\n') {
            delay += 100
            return char
          }
          if (char === ' ') return char
          delay += 28
          return <span key={index} className="typed-char" style={{'--delay': delay + 'ms'}}>{char}</span>
        })}</span>
      })}</code></pre>
    </div>
  )
}
