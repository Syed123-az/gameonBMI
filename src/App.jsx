import { useState } from "react";
import Dashboard from "./Dashboard";

export default function App() {
  const [form, setForm] = useState({});
  const [report, setReport] = useState(null);

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function generateReport() {
    const heightM = (Number(form.height) || 0) / 100;
    const weight = Number(form.weight) || 0;
    const bmi = heightM ? (weight / (heightM * heightM)).toFixed(1) : 0;

    setReport({
      ...form,
      age: Number(form.age) || 0,
      height: Number(form.height) || 0,
      weight,
      bmi: Number(bmi),

      bodyFat: Number(form.bodyFat) || 0,
      visceralFat: Number(form.visceralFat) || 0,
      bmr: Number(form.bmr) || 0,
      bodyAge: Number(form.bodyAge) || 0,

      fatWhole: Number(form.fatWhole) || 0,
      fatTrunk: Number(form.fatTrunk) || 0,
      fatArms: Number(form.fatArms) || 0,
      fatLegs: Number(form.fatLegs) || 0,

      muscleWhole: Number(form.muscleWhole) || 0,
      muscleTrunk: Number(form.muscleTrunk) || 0,
      muscleArms: Number(form.muscleArms) || 0,
      muscleLegs: Number(form.muscleLegs) || 0
    });
  }

  if (report) return <Dashboard data={report} />;

  return (
    <div className="form-container">
      <h2>BMI Assessment Entry</h2>

      <div className="form-section">
        <h3>Basic Information</h3>
        <div className="form-grid">
          <input type="date" name="date" onChange={handleChange} />
          <input name="trainer" placeholder="Trainer Name" onChange={handleChange} />
          <input name="name" placeholder="Client Name" onChange={handleChange} />
          <input name="age" placeholder="Age" onChange={handleChange} />

          <select name="gender" onChange={handleChange}>
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>
      </div>

      <div className="form-section">
        <h3>Body Measurements</h3>
        <div className="form-grid">
          <input name="height" placeholder="Height (cm)" onChange={handleChange} />
          <input name="weight" placeholder="Weight (kg)" onChange={handleChange} />
          <input name="bodyFat" placeholder="Body Fat %" onChange={handleChange} />
          <input name="visceralFat" placeholder="Visceral Fat %" onChange={handleChange} />
          <input name="bmr" placeholder="BMR" onChange={handleChange} />
          <input name="bodyAge" placeholder="Body Age" onChange={handleChange} />
        </div>
      </div>

      <div className="form-section">
        <h3>Fat Analysis</h3>
        <div className="form-grid">
          <input name="fatWhole" placeholder="Fat % Whole" onChange={handleChange} />
          <input name="fatTrunk" placeholder="Fat % Trunk" onChange={handleChange} />
          <input name="fatArms" placeholder="Fat % Arms" onChange={handleChange} />
          <input name="fatLegs" placeholder="Fat % Legs" onChange={handleChange} />
        </div>
      </div>

      <div className="form-section">
        <h3>Muscle Analysis</h3>
        <div className="form-grid">
          <input name="muscleWhole" placeholder="Muscle % Whole" onChange={handleChange} />
          <input name="muscleTrunk" placeholder="Muscle % Trunk" onChange={handleChange} />
          <input name="muscleArms" placeholder="Muscle % Arms" onChange={handleChange} />
          <input name="muscleLegs" placeholder="Muscle % Legs" onChange={handleChange} />
        </div>
      </div>

      <button onClick={generateReport}>Generate Report</button>
    </div>
  );
}