import logo from './logo.svg';
import './App.css';
import Question from './components/Question';
import { useState, useEffect } from 'react';
import Final from './components/Final';

let questions =
  [
    {
      title: "Какой яп самый быстрый",
      variants: ["C", "C++", "Assembler", "C#", "Python"],
      correct: 2
    },

    {
      title: "Какой яп является чисто процедурным",
      variants: ["C", "C++", "C#", "Java"],
      correct: 0
    },

    {
      title: "Что такое функция",
      variants: ["Именованная область памяти , содержимое которой может меняться во время выполнения программы",
        "Именованная область памяти , содержимое которой не может меняться во время выполнения программы",
        "Именованная область кода , которую можно вызвать при необходимости"
      ],
      correct: 2
    },

    {
      title: "Что такое переменная",
      variants: ["Именованная область памяти , содержимое которой может меняться во время выполнения программы",
        "Именованная область памяти , содержимое которой не может меняться во время выполнения программы",
        "Именованная область кода , которую можно вызвать при необходимости"
      ],
      correct: 0
    },

    {
      title: "Что такое метод",
      variants: ["Переменная внутри класса", "Функция внутри класса", "Реализация алгоритма"],
      correct: 1
    },

    {
      title: "Какая структура данных обеспечивает добавление/удаление элементов за константное время",
      variants: ["Массив", "Список", "Дерево"],
      correct: 2
    },

    {
      title: "Какая структура данных обеспечивает доступ к элементу за константное врмя",
      variants: ["Массив", "Список", "Дерево"],
      correct: 0
    },
  ]

  function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function shuffleAllQuestions(baseQuestions) {
 
  const shuffled = shuffleArray(baseQuestions);

  
  return shuffled.map((question) => {
    const variants = [...question.variants];
    const correctIndex = question.correct;

    const indices = variants.map((_, idx) => idx);
    const shuffledIndices = shuffleArray(indices);

    const newVariants = shuffledIndices.map((i) => variants[i]);
    const newCorrect = shuffledIndices.indexOf(correctIndex);

    return {
      ...question,
      variants: newVariants,
      correct: newCorrect,
    };
  });
}


function App() {
    const [shuffledQuestions, setShuffledQuestions] = useState(() => 
    shuffleAllQuestions(questions)
  );

  const totalQuestions = shuffledQuestions.length;
  const [step, setStep] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectId, setSelectId] = useState(null);
  let question = shuffledQuestions[step];

    const getColor = (variant) =>
  {
    if(!showResult) return "transparent";
    if(variant == selectId)
    {
     return variant === question.correct ? "#2ECC71" : "#FF0000";
  }
    return "transparent";
}

  const onClickVariant = (variant) => 
    {
      setSelectId(variant);
      setShowResult(true);
      const correctVariant = variant === question.correct;
     setTimeout(() => {
       if(correctVariant)
       { 
        setCorrect(correct+1);
       }
      setStep(step+1);
      setSelectId(null);
      setShowResult(false);
    }, 300);
  }
  return (
    <div className="main">
      <button onClick={() => (setStep(0), setCorrect(0))}>↺</button>
      {
        step < totalQuestions ?
          <Question question={question} onClickVariant={onClickVariant} getColor={getColor} step={step} totalQuestions={totalQuestions}></Question>
          : <Final totalQuestions={totalQuestions} correctAnswers={correct} />
      }
      {/* <h4 style={{display:'flex', justifyContent: 'space-between'}}><div>Номер вопросоа:</div> {step}</h4>
            <h4 style={{display:'flex', justifyContent: 'space-between'}}><div>Правильных ответов:</div> {correct}</h4> */}

    </div>
  );
}

export default App;
