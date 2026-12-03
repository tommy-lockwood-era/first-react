// A React component is just an exported (exporting is technically not required) JavaScript function that returns JSX
function Welcome({ name }) {
  const formattedName = name.trim();
  return(
    <>
      <h1>Welcome, {formattedName}!</h1>
    </>
  );
}

export default Welcome;