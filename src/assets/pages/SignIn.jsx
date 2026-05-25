import { useNavigate } from 'react-router-dom';

function SignIn() {
  const navigate = useNavigate();
  return (
    <div className="page-container">
      <h2>Sign In</h2>
      <button onClick={() => navigate('/')}>Go Back</button>
    </div>
  );
}

export default SignIn;
