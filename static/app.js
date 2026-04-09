const monthLabels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const selectedYearMonthly = [0.7, 0.8, 0.0, 0.0, 219.1, 796.3, 981.1, 323.2, 601.2, 36.0, 25.2, 90.0];
const climatologyMonthly = [0.6, 0.2, 1.2, 0.5, 28.9, 516.6, 849.6, 518.8, 378.2, 79.6, 10.4, 8.0];
const anomalyMonthly = [0.1, 0.6, -1.2, -0.5, 190.2, 279.7, 131.6, -195.6, 223.0, -43.6, 14.8, 82.0];
const annualYears = ["2017", "2018", "2019", "2020", "2021"];
const annualTotals = [2863.1, 2401.3, 3579.2, 2950.1, 3073.8];
const testDates = ["2021-01", "2021-02", "2021-03", "2021-04", "2021-05", "2021-06", "2021-07", "2021-08", "2021-09", "2021-10", "2021-11", "2021-12"];
const testActual = [0.7, 0.8, 0.0, 0.0, 219.1, 796.3, 981.1, 323.2, 601.2, 36.0, 25.2, 90.0];
const testPred = [23.2, 23.0, 23.3, 23.6, 39.6, 547.6, 809.0, 515.7, 355.4, 98.0, 35.9, 26.3];
const futureDates = ["2022-01", "2022-02", "2022-03", "2022-04", "2022-05", "2022-06"];
const futureVals = [31.1, 30.5, 30.8, 31.0, 50.2, 559.8];

const monthFocus = document.getElementById("monthFocus");
const monthLabel = document.getElementById("monthLabel");

function baseLayout(extra = {}) {
  return {
    paper_bgcolor: "rgba(0,0,0,0)",
    plot_bgcolor: "#121d29",
    font: { color: "#dce6ee", family: "Inter, Segoe UI, sans-serif" },
    margin: { l: 50, r: 20, t: 20, b: 40 },
    xaxis: { gridcolor: "rgba(130,153,173,0.12)", zeroline: false },
    yaxis: { gridcolor: "rgba(130,153,173,0.12)", zeroline: false },
    showlegend: false,
    ...extra,
  };
}

function renderContextChart() {
  Plotly.newPlot("chart-context", [{
    x: annualYears,
    y: annualTotals,
    mode: "lines+markers",
    line: { color: "#7cc0ff", width: 2 },
    marker: { size: 7, color: "#d4ecff" },
  }], baseLayout({ yaxis: { title: "Total rainfall (mm)" } }), { responsive: true, displaylogo: false });
}

function renderWheelChart(focusIdx) {
  const theta = [...monthLabels, monthLabels[0]];
  const r1 = [...selectedYearMonthly, selectedYearMonthly[0]];
  const r2 = [...climatologyMonthly, climatologyMonthly[0]];
  Plotly.newPlot("chart-wheel", [
    { type: "scatterpolar", r: r1, theta, mode: "lines", line: { color: "#7cc0ff", width: 3 }, name: "2021" },
    { type: "scatterpolar", r: r2, theta, mode: "lines", line: { color: "#f4b95e", width: 2 }, name: "Climatology" },
    { type: "scatterpolar", r: [0, selectedYearMonthly[focusIdx]], theta: [monthLabels[focusIdx], monthLabels[focusIdx]], mode: "lines", line: { color: "#ff5f6d", width: 2, dash: "dot" } },
  ], {
    paper_bgcolor: "rgba(0,0,0,0)",
    font: { color: "#dce6ee" },
    polar: { bgcolor: "#121d29", radialaxis: { gridcolor: "rgba(130,153,173,0.2)" }, angularaxis: { gridcolor: "rgba(130,153,173,0.15)" } },
    margin: { l: 30, r: 30, t: 20, b: 20 },
    showlegend: false,
  }, { responsive: true, displaylogo: false });
}

function renderLollipopChart(focusIdx) {
  Plotly.newPlot("chart-lollipop", [
    { x: monthLabels, y: selectedYearMonthly, mode: "lines", line: { color: "rgba(143,166,186,0.5)", width: 2 } },
    {
      x: monthLabels,
      y: selectedYearMonthly,
      mode: "markers",
      marker: {
        size: monthLabels.map((_, i) => (i === focusIdx ? 14 : 9)),
        color: monthLabels.map((_, i) => (i === focusIdx ? "#ff5f6d" : "#7cc0ff")),
      },
    },
  ], baseLayout({ yaxis: { title: "Rainfall (mm)" } }), { responsive: true, displaylogo: false });
}

function renderDotsChart(focusIdx) {
  Plotly.newPlot("chart-dots", [{
    x: anomalyMonthly,
    y: monthLabels,
    mode: "markers",
    marker: {
      size: monthLabels.map((_, i) => (i === focusIdx ? 16 : 11)),
      color: anomalyMonthly.map((v, i) => (i === focusIdx ? "#ff5f6d" : (v >= 0 ? "#7cc0ff" : "#f4b95e"))),
    },
  }], baseLayout({
    xaxis: { title: "Departure from normal (mm)", zeroline: true, zerolinecolor: "#657b90", gridcolor: "rgba(130,153,173,0.12)" },
  }), { responsive: true, displaylogo: false });
}

function renderModelCheck() {
  Plotly.newPlot("chart-check", [
    { x: testActual, y: testPred, mode: "markers", marker: { color: "#7cc0ff", size: 9 } },
    { x: [0, 1000], y: [0, 1000], mode: "lines", line: { color: "#f4b95e", dash: "dash" } },
  ], baseLayout({
    xaxis: { title: "Actual monthly rainfall (mm)", gridcolor: "rgba(130,153,173,0.12)" },
    yaxis: { title: "Predicted monthly rainfall (mm)", gridcolor: "rgba(130,153,173,0.12)" },
  }), { responsive: true, displaylogo: false });
}

function renderForecastCone() {
  const upper = futureVals.map((v) => v * 1.25);
  const lower = futureVals.map((v) => Math.max(0, v * 0.75));
  Plotly.newPlot("chart-cone", [
    { x: futureDates, y: upper, mode: "lines", line: { width: 0 }, hoverinfo: "skip" },
    { x: futureDates, y: lower, mode: "lines", fill: "tonexty", fillcolor: "rgba(124,192,255,0.2)", line: { width: 0 }, hoverinfo: "skip" },
    { x: futureDates, y: futureVals, mode: "lines+markers", line: { color: "#7cc0ff", width: 3 }, marker: { size: 8 } },
  ], baseLayout({ yaxis: { title: "Forecast rainfall (mm)" } }), { responsive: true, displaylogo: false });
}

function renderAll() {
  const idx = Number(monthFocus.value);
  monthLabel.textContent = `Focus: ${monthLabels[idx]}`;
  renderContextChart();
  renderWheelChart(idx);
  renderLollipopChart(idx);
  renderDotsChart(idx);
  renderModelCheck();
  renderForecastCone();
}

monthFocus.addEventListener("input", renderAll);
window.addEventListener("DOMContentLoaded", renderAll);
