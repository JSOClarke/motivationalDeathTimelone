interface InputSetupFieldProps {
  setName: (name: string) => void;
  setDateOfBirth: (date: Date) => void;
  name: string;
  dateOfBirth: Date | null;
}

export default function InputSetupField({
  setName,
  name,
  dateOfBirth,
  setDateOfBirth,
}: InputSetupFieldProps) {
  return (
    <div className="input-container">
      <div className="input-field flex items-center justify-between w-full">
        <label>Name</label>
        <input
          type="text"
          placeholder="Jordan Clarke"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div className="input-field flex items-center justify-between w-full">
        <label>Date Of Birth</label>
        <input
          type="date"
          value={dateOfBirth ? dateOfBirth.toISOString().split("T")[0] : ""}
          onChange={(e) => {
            const selectedDate = new Date(e.target.value);
            setDateOfBirth(selectedDate);
          }}
        />
      </div>
    </div>
  );
}
