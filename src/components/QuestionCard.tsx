import { type ChangeEvent, type ReactElement, useCallback } from "react";

import { selectedOption } from "../evaluate.ts";
import type { AnswerOption, Answers, Question } from "../model.ts";
import { questionAnchor } from "../progress.ts";
import { OptionBadge } from "./OptionBadge.tsx";
import { WhyAccordion } from "./WhyAccordion.tsx";

interface OptionsProps {
  readonly question: Question;
  readonly selected: AnswerOption | undefined;
  readonly onAnswer: (questionId: string, optionId: string) => void;
}

function AnswerOptions({ question, selected, onAnswer }: OptionsProps): ReactElement {
  const handleChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>): void => {
      onAnswer(question.id, event.currentTarget.value);
    },
    [onAnswer, question.id],
  );

  return (
    <div className="options">
      {question.options.map((option) => (
        <label
          key={option.id}
          className={selected?.id === option.id ? "option selected" : "option"}
        >
          <input
            type="radio"
            name={question.id}
            value={option.id}
            checked={selected?.id === option.id}
            onChange={handleChange}
          />
          <span>{option.label}</span>
        </label>
      ))}
    </div>
  );
}

interface Props {
  readonly number: number;
  readonly question: Question;
  readonly answers: Answers;
  readonly onAnswer: (questionId: string, optionId: string) => void;
}

export function QuestionCard({ number, question, answers, onAnswer }: Props): ReactElement {
  const selected = selectedOption(question, answers);
  const hintId = `${question.id}-hint`;

  return (
    <fieldset
      className="card question"
      id={questionAnchor(question.id)}
      aria-describedby={question.hint === undefined ? undefined : hintId}
    >
      <legend>
        <span className="question-number">{number}.</span> {question.text}
      </legend>
      {question.hint === undefined ? null : (
        <p className="hint" id={hintId}>
          {question.hint}
        </p>
      )}
      <AnswerOptions question={question} selected={selected} onAnswer={onAnswer} />
      {selected === undefined ? null : (
        <output className={`advice advice-${selected.followUp === true ? "info" : selected.level}`}>
          <OptionBadge option={selected} /> {selected.advice}
        </output>
      )}
      <WhyAccordion question={question} />
    </fieldset>
  );
}
