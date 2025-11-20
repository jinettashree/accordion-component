import 'bootstrap/dist/css/bootstrap.min.css';
import "./style.css";
import  {Accordion} from "react-bootstrap";
import {AccordionData} from "./accordionData";
import AccordionItemProps from "./accordionItemProps";

function faq(){
    return(
        <Accordion className='p-3'>
            {AccordionData.map((item,index)=>(
                <AccordionItemProps
                key={index}
                eventKey={String(index)} 
                question={item.question}
                answer={item.answer}
                />
            ))}
        </Accordion>
    );
}

export default faq;