import { useState } from "react";
import InputSetupField from "./components/InputSetupField";
import YearsLeftGrid from "./components/YearLeftGrid";
import type { Agent } from "http";

function App() {
  const lifeExpectancy = 85;
  const [dateOfBirth, setDateOfBirth] = useState<Date>(new Date(2000, 2, 5));
  const [name, setName] = useState<string>();
  function calculateAge(dob: Date): number {
    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();

    const hasHadBirthdayThisYear =
      today.getMonth() > dob.getMonth() ||
      (today.getMonth() === dob.getMonth() && today.getDate() >= dob.getDate());

    if (!hasHadBirthdayThisYear) {
      age--;
    }

    return age;
  }

  return (
    <>
      <div className="main-container">
        <div className="title-container bg-red-500 flex items-center justify-center text-white">
          Death Calculator
        </div>
        <div className="age">{dateOfBirth && calculateAge(dateOfBirth)}</div>

        <div className="grid-container">
          <InputSetupField
            name={name}
            setName={setName}
            setDateOfBirth={setDateOfBirth}
            dateOfBirth={dateOfBirth}
          />
          <YearsLeftGrid
            lifeExpectancy={lifeExpectancy}
            age={dateOfBirth ? calculateAge(dateOfBirth) : 0}
            yearsLeft={
              dateOfBirth ? lifeExpectancy - calculateAge(dateOfBirth) : 0
            }
          />
        </div>
      </div>
    </>
  );
}

export default App;
