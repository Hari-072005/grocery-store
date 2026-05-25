import { useParams, useNavigate } from 'react-router-dom';

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div className="page-container">
      <h2>Product Details for Item {id}</h2>
      <button onClick={() => navigate('/')}>Go Back</button>
    </div>
  );
}

export default ProductDetails;
