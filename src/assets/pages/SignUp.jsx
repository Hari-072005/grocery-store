import { useNavigate } from 'react-router-dom';

function SignUp() {
  const navigate = useNavigate();
  return (
    <div className="page-container">
      <h2>Sign Up</h2>
      <button onClick={() => navigate('/')}>Go Back</button>
    </div>
  );
}

export default SignUp;
