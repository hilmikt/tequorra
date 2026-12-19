type WithWedgeProps = { text: string; wedgeClassName?: string };

/**
 * Text followed by a wedge. The wedge is held to the last word, so when the text
 * wraps it never drops to a line of its own or drifts away from the words.
 */
export default function WithWedge({ text, wedgeClassName = 'wedge wedge-right' }: WithWedgeProps) {
  const split = text.lastIndexOf(' ') + 1;

  return (
    <>
      {text.slice(0, split)}
      <span className="nowrap">
        {text.slice(split)}
        <span className={wedgeClassName} aria-hidden="true" />
      </span>
    </>
  );
}
