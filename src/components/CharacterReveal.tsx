import type { CSSProperties } from 'react';
import './CharacterReveal.css';

export default function CharacterReveal({ text }: { text: string }) {
  let characterIndex = 0;
  return (
    <span
      className="character-reveal"
      data-character-reveal
      style={{ '--character-count': Array.from(text).length } as CSSProperties}
    >
      <span className="character-reveal-copy">{text}</span>
      <span aria-hidden="true">
        {text.split(/(\s+)/).map((word, wordIndex) => {
          if (/^\s+$/.test(word)) {
            characterIndex += Array.from(word).length;
            return word;
          }
          return (
            <span className="character-reveal-word" key={wordIndex}>
              {Array.from(word).map(character => {
                const index = characterIndex++;
                return (
                  <span
                    key={index}
                    className="reveal-character"
                    style={{ '--character-index': index } as CSSProperties}
                  >
                    {character}
                  </span>
                );
              })}
            </span>
          );
        })}
      </span>
    </span>
  );
}
