import './App.css'

function EmployeeAwards({ name, years }) {
  
  return (
    <>
      <div className='employee-card'>
        <h2>{name}</h2>
        <p>Years at Company: {years}</p>
        <p>
        {years >= 5 ? "Eligible for Long Service Award 🎉" : "Not Eligible"}
      </p>

      </div>
    </>
  )
}

function App() {

  return (
    <>
      <h1>Employee Awards</h1>
      <EmployeeAwards name="Alice Tan" years={2} />
      <EmployeeAwards name="Ben Wong" years={6} />
      <EmployeeAwards name="Chloe Lim" years={10} />
      <EmployeeAwards name="Daniel Lee" years={4} />
    </>
  )
}

export default App
