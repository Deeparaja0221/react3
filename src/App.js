function App() {

  let Person = [
    { Name: "Deepak", Age: 25, Gender: "Male" },
    { Name: "Guru", Age: 24, Gender: "Male" },
    { Name: "Deepak", Age: 25, Gender: "Male" }
  ];

  let result = Person.map((value, index) => {
    return (
      <li key={index}>
        <h2>   Student {index + 1}</h2>
        I Am {value.Name}
        <br/>
        Age: {value.Age}
        <br/>
        Gender: {value.Gender}
      </li>
    );
  });

  return (
    <div>
      <ul>{result}</ul>
    </div>
  );
}

export default App;
