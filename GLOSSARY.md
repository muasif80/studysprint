# Glossary

Domain vocabulary for StudySprint. Use these exact terms in the PRD, tickets, tests, code and UI copy.

- **Deck**: a named collection of cards. A deck name is 1 to 80 characters.
- **Card**: one flashcard inside a deck. A card has a front, a back and a box.
- **Front**: the question side of a card, 1 to 200 characters.
- **Back**: the answer side of a card, 1 to 200 characters.
- **Box**: the card's Leitner box, an integer from 1 to 5. New cards start in box 1.
- **Leitner system**: the spaced repetition scheme used here. A correct answer promotes a card one box (never above 5). A wrong answer demotes it to box 1. Lower boxes are studied first.
- **Promote**: move a card up one box after a correct answer. A card in box 5 stays in box 5.
- **Demote**: send a card back to box 1 after a wrong answer, whatever box it was in.
- **Study session**: one pass through every card in a deck, lowest box first, ending with a summary. A card is shown once per session.
- **Reveal**: flipping the card to show its back.
- **Got it**: the learner's self-grade meaning the answer was correct.
- **Missed it**: the learner's self-grade meaning the answer was wrong.

Avoid these synonyms: "flashcard set" or "collection" (say deck), "level", "stage" or "tier" (say box), "question" and "answer" as field names in code (say front and back; the UI may still label them as question and answer).
