import {Card} from 'react-bootstrap';
import Faq from './faq';

function accordionPage() {
  return (
      <Card className='border-3 border-dark'
      style={{
        width:'700px',
        }}>
        <h5 className="text-start">Frequently Asked Questions</h5>
        <Card.Text className="text-start">Here are some of the frequently asked questions</Card.Text>
        <Faq/>
      </Card>
  );
}

export default accordionPage; 