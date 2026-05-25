import { useNavigate } from 'react-router-dom';

function Cart() {
  const navigate = useNavigate();
  return (
    <div className="page-container">
      <h2>Your Cart</h2>
      <button onClick={() => navigate('/')}>Go Back</button>
    </div>
  );
}

export default Cart;
