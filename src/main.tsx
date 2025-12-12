import './main.css';
import Card from './components/Card/Card';
import Order from './components/Order/Order';
import Plan from './components/Plan/Plan';
import Button from './components/Button/Button';
import CardPicture from './components/Picture/Picture';

export const Main = () => (
  <Card>
    <CardPicture/>
    <Card.Content>
      <Order />
      <Plan/>
      <Button/>
      <p style={{ 
        color : "var(--gray)", 
        fontFamily: "Red Hat Display",
        fontWeight: 900,
        fontStyle: "normal"
      }}>
        Cancel Order
      </p>
    </Card.Content>
  </Card>
)
