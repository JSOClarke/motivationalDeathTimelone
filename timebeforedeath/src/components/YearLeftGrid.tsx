import { useState } from "react";

interface YearLeftGridProps {
  yearsLeft: number;
  age: number;
  lifeExpectancy: number;
}

export default function YearsLeftGrid({
  yearsLeft,
  age,
  lifeExpectancy,
}: YearLeftGridProps) {
  const [yearsSelected, setYearsSelected] = useState<boolean>(false);
  const [MonthsSelected, setMonthsSelected] = useState<boolean>(true);

  const ageInMonths = age * 52;

  const lifeExpectancyYearsGrid = new Array(lifeExpectancy).fill("x");
  const lifeExpectancyMonthsGrid = new Array(lifeExpectancy * 52).fill("x");

  const arrayOfYears = new Array(yearsLeft).fill("x");
  return (
    <div className="main contiainer border border-black m-2 rounded-xl">
      <div className="title-container flex items-center justify-center">
        {yearsSelected && `Years Left: ${yearsLeft}`}
        {MonthsSelected && `Months Left: ${yearsLeft * 52}`}
      </div>

      <div className="yearsleft-container w-full flex items-center justify-center flex-wrap  ">
        {yearsSelected &&
          lifeExpectancyYearsGrid.map((item, idx) => {
            return (
              <div
                key={idx}
                className={`${
                  idx < age ? "bg-green-200" : "bg-gray-200"
                } w-5 h-5 m-2 flex item-center justify-center`}
              ></div>
            );
          })}
      </div>

      <div className="yearsleft-container w-full flex items-center justify-center flex-wrap  ">
        {MonthsSelected &&
          lifeExpectancyMonthsGrid.map((item, idx) => {
            return (
              <div
                key={idx}
                className={`${
                  idx < ageInMonths ? "bg-green-200" : "bg-gray-200"
                } w-5 h-5 m-2 flex item-center justify-center`}
              ></div>
            );
          })}
      </div>
    </div>
  );
}
