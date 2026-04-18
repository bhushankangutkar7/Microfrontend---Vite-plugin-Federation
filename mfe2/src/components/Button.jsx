const handleButtonClick = () => {
  alert('Button from MFE2 clicked!');
}

const Button = () => {
  return (
    <>
      <button className="mfe2-btn" onClick={handleButtonClick}>
        Button from Remote App (Mef2)
      </button>
    </>
  )
};

export default Button;