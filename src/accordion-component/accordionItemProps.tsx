import {Accordion} from "react-bootstrap";

interface AccordionItemProps {
  eventKey: string;
  question: string;
  answer: string;
}

function accordionItemProps({eventKey,question,answer}:AccordionItemProps){
  return (
    <Accordion.Item eventKey={eventKey}>
      <Accordion.Header>{question}</Accordion.Header>
      <Accordion.Body>{answer}</Accordion.Body>
    </Accordion.Item>
  );
}

export default accordionItemProps;