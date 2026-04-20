import React, { useMemo, useState } from 'react'

const survivors = {
  juliane: {
    id: 'juliane',
    name: 'Juliane Koepcke',
    title: 'The girl who fell from the sky',
    setting: 'Peru, 1971',
    intro:
      'Juliane Koepcke survived after the plane she was travelling on was caught in a violent storm and she fell into the rainforest below.',
    keywords: {
      who: 'I was Juliane Koepcke, a seventeen-year-old girl travelling over the Peruvian rainforest with my mother.',
      age: 'I was seventeen years old when the plane crashed.',
      where: 'My story took place in Peru, above and then deep inside the rainforest.',
      when: 'It happened on Christmas Eve in 1971.',
      first: 'At first, I was on the plane with my mother, travelling home for the holidays.',
      happened: 'The aeroplane flew into a violent storm. It was struck, broke apart and I fell from the sky still strapped to my seat.',
      storm: 'A violent storm surrounded the aircraft. Lightning flashed around us and the plane was thrown about by turbulence.',
      challenge: 'I faced terrible injuries, hunger, heat, insects, loneliness and the danger of the rainforest.',
      challenges: 'My biggest challenges were being injured, alone, hungry and unsure where to go in the rainforest.',
      injured: 'I was badly hurt. I had injuries to my collarbone and cuts and bruises, but I could still walk.',
      survive: 'I survived by staying calm, using what my parents had taught me about the jungle and following water so I could find people.',
      survived: 'I knew I needed to keep moving. I followed a stream, drank water and used my knowledge of the rainforest to stay alive.',
      rescue: 'After many days alone, I found a shack and was later discovered by forestry workers, who helped me reach safety.',
      rescued: 'I was eventually rescued by forestry workers after spending many days alone in the rainforest.',
      feeling: 'I felt frightened, lonely and exhausted, but I also knew I had to keep going if I wanted to survive.',
      mother: 'My mother was with me on the plane, but we became separated during the crash.',
      learn: 'My story shows that knowledge, resilience and determination can help a person survive even the most terrible ordeal.',
      advice: 'I would say: stay calm, think carefully and do not give up, even when the situation feels hopeless.'
    },
    fallback:
      'That is an interesting question. In my story, the key details are the plane crash, my injuries, the dangers of the rainforest, the survival knowledge I used and my eventual rescue.'
  },
  shackleton: {
    id: 'shackleton',
    name: 'Ernest Shackleton',
    title: 'The commander who saved his crew',
    setting: 'Antarctica, 1914',
    intro:
      'Ernest Shackleton led his crew through freezing conditions after their Antarctic expedition turned into a fight for survival.',
    keywords: {
      who: 'I was Ernest Shackleton, an explorer and expedition leader determined to protect my crew.',
      where: 'My survival story took place in Antarctica, among ice, snow and freezing seas.',
      when: 'It began in 1914 during my Antarctic expedition.',
      first: 'At first, my crew and I set out on an ambitious expedition, but the ice trapped our ship.',
      happened: 'Our ship became stuck in the ice and was eventually crushed, leaving us stranded in one of the coldest places on Earth.',
      ship: 'The ship was trapped by the ice and later destroyed, which meant we had to survive on the frozen wilderness.',
      challenge: 'We faced freezing temperatures, hunger, exhaustion, dangerous ice and long journeys by boat and on foot.',
      challenges: 'Our greatest challenges were the cold, the moving ice, the lack of food and the responsibility of keeping every man alive.',
      survive: 'We survived by working together, rationing supplies, pulling sledges, travelling across the ice and never giving up hope.',
      survived: 'Careful leadership, teamwork and endurance helped us survive. I had to keep everyone focused and hopeful.',
      rescue: 'After a long and dangerous journey, help was finally brought back for the crew.',
      rescued: 'The men were eventually rescued after extraordinary effort and determination.',
      feeling: 'I had to appear calm and strong, even when the danger was immense, because my crew depended on me.',
      crew: 'My crew’s survival mattered more than anything else. Every decision I made was to keep them alive.',
      learn: 'My story teaches us about leadership, courage, endurance and the importance of never abandoning others.',
      advice: 'In desperate situations, stay disciplined, keep hope alive and think of the people depending on you.'
    },
    fallback:
      'My story centres on survival in Antarctica: the trapped ship, the crushing ice, the journeys across frozen land and sea, and the determination to save every member of the crew.'
  },
  tami: {
    id: 'tami',
    name: 'Tami Oldham',
    title: 'The woman who sailed into a hurricane',
    setting: 'Pacific Ocean, 1983',
    intro:
      'Tami Oldham survived one of the most dangerous environments on Earth after her boat was hit by a devastating hurricane.',
    keywords: {
      who: 'I was Tami Oldham, a sailor whose voyage turned into a struggle for survival in the Pacific Ocean.',
      where: 'My story took place in the Pacific Ocean.',
      when: 'It happened in 1983.',
      first: 'At first, I was at sea on a sailing trip before disaster struck.',
      happened: 'A huge hurricane hit the boat, causing terrible destruction and leaving me injured and in danger.',
      storm: 'The hurricane was violent and destructive. The sea became wild and the boat was badly damaged.',
      challenge: 'I had to cope with injury, damage to the boat, exhaustion, fear and the enormous power of the ocean.',
      challenges: 'My challenges included staying alive, navigating at sea, repairing damage and finding the strength to continue.',
      injured: 'I was badly hurt by the impact of the storm, but I still had to keep going.',
      survive: 'I survived by showing courage, using my sailing knowledge and refusing to give up even when I was exhausted.',
      survived: 'I stayed focused, made decisions carefully and kept working to reach safety.',
      rescue: 'Eventually, I reached safety after enduring the storm and its aftermath.',
      rescued: 'My survival depended on endurance, skill and determination until I was safe.',
      feeling: 'I felt shocked, frightened and heartbroken, yet I knew I had to act bravely in order to survive.',
      learn: 'My story shows that resilience and courage matter enormously when everything seems lost.',
      advice: 'When facing danger, keep thinking clearly and keep doing the next thing that will help you survive.'
    },
    fallback:
      'My story is about surviving a hurricane at sea through bravery, skill, endurance and determination.'
  },
  balloon: {
    id: 'balloon',
    name: 'Hans Peter Strelczyk and Günter Wetzel',
    title: 'The friends who crossed the border by balloon',
    setting: 'Germany, 1979',
    intro:
      'Hans Peter Strelczyk and Günter Wetzel risked everything to escape across the border in a homemade balloon.',
    keywords: {
      who: 'We were Hans Peter Strelczyk and Günter Wetzel, two friends who planned a daring escape.',
      where: 'Our story took place in Germany in 1979, near the border.',
      when: 'It happened in 1979.',
      first: 'At first, we secretly planned how to escape to freedom.',
      happened: 'We built a homemade hot-air balloon and used it to attempt a dangerous journey across the border.',
      challenge: 'We had to keep our plan secret, build the balloon, avoid discovery and survive the risks of the flight.',
      challenges: 'Our greatest challenges were secrecy, danger, fear of capture and the uncertainty of the balloon journey.',
      survive: 'We survived by planning carefully, working together and taking an enormous risk for freedom.',
      survived: 'Teamwork, courage and determination helped us complete the escape.',
      rescue: 'Our escape succeeded when we finally crossed the border and reached safety.',
      feeling: 'We felt anxious and under great pressure because discovery would have put all of us in danger.',
      balloon: 'The balloon was homemade and central to our escape plan.',
      learn: 'Our story teaches us about bravery, teamwork, determination and the importance of freedom.',
      advice: 'If something matters deeply, careful planning and courage can help you overcome enormous obstacles.'
    },
    fallback:
      'Our story is about a daring escape: careful planning, huge risks, a homemade balloon and the determination to reach freedom.'
  }
}

const starterQuestions = [
  'Who are you?',
  'What happened first?',
  'What challenges did you face?',
  'How did you survive?',
  'How were you rescued?',
  'How did you feel?',
  'What can others learn from your story?'
]

function normalise(text) {
  return text.toLowerCase().replace(/[^a-z0-9\s]/g, ' ')
}

function findAnswer(character, question) {
  const q = normalise(question)
  for (const [key, answer] of Object.entries(character.keywords)) {
    if (q.includes(key)) return answer
  }
  if (q.includes('why')) {
    return 'That can be answered by thinking about the danger I faced, the choices I made and what helped me survive.'
  }
  if (q.includes('how')) {
    return 'Try asking more specifically about what happened, the challenges, survival, rescue or feelings.'
  }
  return character.fallback
}

export default function App() {
  const [selectedId, setSelectedId] = useState('juliane')
  const [question, setQuestion] = useState('')
  const [notes, setNotes] = useState('')
  const [conversation, setConversation] = useState([
    { role: 'character', text: 'Hello. Ask me questions about my survival story so you can gather notes for a biography.' }
  ])

  const character = useMemo(() => survivors[selectedId], [selectedId])

  function changeCharacter(id) {
    setSelectedId(id)
    setQuestion('')
    setConversation([
      { role: 'character', text: `Hello. I am ${survivors[id].name}. Ask me questions about my survival story so you can gather notes for a biography.` }
    ])
  }

  function askQuestion(qText = question) {
    const trimmed = qText.trim()
    if (!trimmed) return
    const answer = findAnswer(character, trimmed)
    setConversation(prev => [...prev, { role: 'user', text: trimmed }, { role: 'character', text: answer }])
    setQuestion('')
  }

  function resetConversation() {
    setConversation([
      { role: 'character', text: `Hello. I am ${character.name}. Ask me questions about my survival story so you can gather notes for a biography.` }
    ])
    setQuestion('')
  }

  return (
    <div className="page">
      <header className="hero">
        <h1>Survivors Interview Simulator</h1>
        <p>Choose a real survivor from the text, ask questions in role and make notes for a biography.</p>
      </header>

      <main className="layout">
        <section className="panel">
          <h2>Choose a survivor</h2>
          <div className="survivor-list">
            {Object.values(survivors).map(s => (
              <button
                key={s.id}
                className={selectedId === s.id ? 'survivor-card active' : 'survivor-card'}
                onClick={() => changeCharacter(s.id)}
              >
                <strong>{s.name}</strong>
                <span>{s.title}</span>
                <small>{s.setting}</small>
              </button>
            ))}
          </div>
        </section>

        <section className="panel chat-panel">
          <div className="chat-head">
            <div>
              <h2>{character.name}</h2>
              <p>{character.title} · {character.setting}</p>
            </div>
            <div className="tag">Real survivor</div>
          </div>
          <p className="intro">{character.intro}</p>

          <div className="chip-row">
            {starterQuestions.map(q => (
              <button key={q} className="chip" onClick={() => askQuestion(q)}>{q}</button>
            ))}
          </div>

          <div className="chat-box">
            {conversation.map((msg, i) => (
              <div key={i} className={msg.role === 'user' ? 'bubble user' : 'bubble character'}>
                {msg.text}
              </div>
            ))}
          </div>

          <div className="composer">
            <input
              value={question}
              onChange={e => setQuestion(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') askQuestion() }}
              placeholder="Type your question here..."
            />
            <button onClick={() => askQuestion()}>Ask</button>
            <button className="secondary" onClick={resetConversation}>Reset</button>
          </div>
        </section>

        <section className="panel">
          <h2>Biography notes</h2>
          <div className="note-tip">
            <strong>Good question ideas</strong>
            <ul>
              <li>What happened first?</li>
              <li>What obstacles did you face?</li>
              <li>How did you survive?</li>
              <li>What can readers learn from your story?</li>
            </ul>
          </div>
          <textarea
            value={notes}
            onChange={e => setNotes(e.target.value)}
            placeholder={'Make short notes here...\n\nBefore the event:\nMain event:\nChallenges:\nHow they survived:\nOutcome:'}
          />
          <div className="note-tip soft">
            <strong>Note-taking reminder</strong>
            <p>Do not copy full sentences. Write short phrases, dates, names and key events.</p>
          </div>
        </section>
      </main>
    </div>
  )
}
