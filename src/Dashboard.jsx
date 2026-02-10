import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip
} from "chart.js";
import ChartDataLabels from "chartjs-plugin-datalabels";
import annotationPlugin from "chartjs-plugin-annotation";

ChartJS.register(
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  ChartDataLabels,
  annotationPlugin
);

/* ================= NORMAL RANGES ================= */

function fatNormalRange(gender) {
  return gender === "male"
    ? { min: 8, max: 18 }
    : { min: 16, max: 28 };
}

function muscleNormalRange(gender) {
  return gender === "male"
    ? { min: 34, max: 44 }
    : { min: 28, max: 36 };
}

/* ================= SCORE ================= */

function bmiScore(d) {
  let score = 0;
  score += d.bmi < 25 ? 30 : d.bmi < 30 ? 20 : 10;
  score += d.bodyFat < 19 ? 30 : d.bodyFat < 25 ? 20 : d.bodyFat < 30 ? 10 : 5;
  score += d.visceralFat <= 9 ? 25 : d.visceralFat <= 14 ? 15 : 5;

  const gap = d.bodyAge - d.age;
  score += gap <= 0 ? 15 : gap <= 10 ? 10 : gap <= 20 ? 5 : 0;

  return score;
}

/* ================= CHART OPTIONS ================= */

function chartOptions(range) {
  return {
    plugins: {
      datalabels: {
        anchor: "end",
        align: "end",
        offset: 4,
        clip: false,
        formatter: v => `${v}%`,
        font: { weight: "bold", size: 12 },
        color: "#333"
      },
      annotation: {
        annotations: {
          normal: {
            type: "box",
            yMin: range.min,
            yMax: range.max,
            backgroundColor: "rgba(0, 211, 88, 0.12)",
            borderWidth: 1,
            borderColor: "rgba(0, 0, 0, 0.8)"
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        suggestedMax: 50,
        ticks: {
          callback: v => `${v}%`
        }
      }
    }
  };
}

/* ================= COMPONENT ================= */

export default function Dashboard({ data }) {
  const score = bmiScore(data);

  const scoreClass =
    score >= 75 ? "score-circle green" :
    score >= 50 ? "score-circle orange" :
    "score-circle red";

  const fatRange = fatNormalRange(data.gender);
  const muscleRange = muscleNormalRange(data.gender);

  return (
    <div className="report">

      {/* HEADER */}
      <div className="report-header">
        <img src="/gof-logo.png" className="logo" alt="GOF Logo" />
        <div>
          <h1>Body Composition Report</h1>
          <p>
            {data.name} • {data.age} yrs • {data.gender?.toUpperCase()} • {data.date} • Trainer: {data.trainer}
          </p>
        </div>
      </div>

      {/* BMI SCORE */}
      <div className="score-box">
        <div className={scoreClass}>
          {score}
          <span>/100</span>
        </div>
        <div>
          <h3>Body Composition Score</h3>
          <p>
            {score >= 75 && "Good overall body composition"}
            {score >= 50 && score < 75 && "Moderate health risk detected"}
            {score < 50 && "High health risk – Immediate improvement required"}
          </p>
        </div>
      </div>

      {/* METRICS */}
      <div className="metrics-grid">
        <div className="metric-card red">
          <h4>Body Fat %</h4>
          <div className="metric-value">{data.bodyFat}%</div>
        </div>

        <div className="metric-card orange">
          <h4>Visceral Fat</h4>
          <div className="metric-value">{data.visceralFat}</div>
        </div>

        <div className="metric-card green">
          <h4>Muscle %</h4>
          <div className="metric-value">{data.muscleWhole}%</div>
        </div>

        <div className="metric-card">
          <h4>BMR</h4>
          <div className="metric-value">{data.bmr}</div>
        </div>

        <div className="metric-card">
          <h4>BMI</h4>
          <div className="metric-value">{data.bmi}</div>
        </div>
      </div>

      {/* FAT CHART */}
      <h3>Segmental Fat % (Normal Range Highlighted)</h3>
      <Bar
        data={{
          labels: ["Whole", "Trunk", "Arms", "Legs"],
          datasets: [{
            data: [data.fatWhole, data.fatTrunk, data.fatArms, data.fatLegs],
            backgroundColor: "#e74c3c",
            borderColor: "#000a05",
            borderWidth: 1
          }]
        }}
        options={chartOptions(fatRange)}
      />

      {/* MUSCLE CHART */}
      <h3>Segmental Muscle % (Normal Range Highlighted)</h3>
      <Bar
        data={{
          labels: ["Whole", "Trunk", "Arms", "Legs"],
          datasets: [{
            data: [
              data.muscleWhole,
              data.muscleTrunk,
              data.muscleArms,
              data.muscleLegs
            ],
            backgroundColor: "#00ff6a",
            borderColor: "#000000",
            borderWidth: 1
          }]
        }}
        options={chartOptions(muscleRange)}
      />

      {/* FOOTER */}
      <div className="report-footer">
        24, 3rd Cross, 18th Main Rd, opposite Canara Bank,<br />
        BTM Layout 2nd Stage, Bengaluru, Karnataka 560076
      </div>

      <button onClick={() => window.print()}>
        Print / Save PDF
      </button>
    </div>
  );
}