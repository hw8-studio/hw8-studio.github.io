const booking = document.querySelector("#booking");
const flow = document.querySelector("#flow");
const services = [
  "Strzyżenie",
  "Trymowanie brody",
  "Włosy i broda",
  "Buzz cut",
];
const prices = [100, 70, 150, 60];
const durations = [45, 30, 75, 20];
const barbers = ["Olek", "Maks"];
const times = ["10:00", "11:30", "13:00", "14:30", "16:00", "17:30"];
const days = [];
for (let i = 1; days.length < 4; i++) {
  const date = new Date();
  date.setDate(date.getDate() + i);
  if (date.getDay() > 1)
    days.push(
      date.toLocaleDateString("pl", {
        weekday: "short",
        day: "numeric",
        month: "short",
      }),
    );
}
let step, service, barber, day, time;
document
  .querySelectorAll('[data-book],[data-action="book"]')
  .forEach((button) => {
    button.addEventListener("click", () => {
      step = 0;
      service = button.hasAttribute("data-book")
        ? Number(button.dataset.book)
        : null;
      barber = time = null;
      day = 0;
      render();
      booking.showModal();
    });
  });
booking
  .querySelector(".close")
  .addEventListener("click", () => booking.close());
function options(key, list, current) {
  return list
    .map((name, i) => {
      const busy = key === "time" && (i + day + barber) % 4 === 1;
      return (
        '<button data-key="' +
        key +
        '" data-index="' +
        i +
        '" aria-pressed="' +
        (i === current) +
        '" ' +
        (busy ? 'disabled aria-label="' + name + ' zajęty"' : "") +
        ">" +
        name +
        "</button>"
      );
    })
    .join("");
}
function render() {
  const labels = ["Usługa", "Barber", "Termin"];
  const steps = labels
    .map(
      (label, i) =>
        "<li " +
        (i === step ? 'aria-current="step"' : "") +
        "><span>" +
        (i + 1) +
        "</span>" +
        label +
        "</li>",
    )
    .join("");
  const panels = [
    options(
      "service",
      services.map(
        (name, i) =>
          name +
          " <small>" +
          durations[i] +
          " min</small><b>" +
          prices[i] +
          " zł</b>",
      ),
      service,
    ),
    options(
      "barber",
      barbers.map(
        (name, i) =>
          name +
          "<small>" +
          ["Fade i krótkie cięcia", "Klasyka i broda"][i] +
          "</small>",
      ),
      barber,
    ),
    '<h4>Dzień</h4><div class="dates">' +
      options("day", days, day) +
      '</div><h4>Godzina</h4><div class="times">' +
      options("time", times, time) +
      "</div>",
  ];
  const recap = [
    services[service],
    barbers[barber],
    time === null ? null : days[day] + " · " + times[time],
    service === null ? null : prices[service] + " zł",
  ];
  const summary =
    "<dl>" +
    recap
      .map(
        (value, i) =>
          "<dt>" +
          (labels[i] || "Cena") +
          "</dt><dd>" +
          (value || "—") +
          "</dd>",
      )
      .join("") +
    "</dl>";
  flow.innerHTML =
    step === 3
      ? "<h3>Twój wybór</h3>" +
        summary +
        'Demo · wizyta nie została zapisana.<button class="next">Zamknij</button>'
      : "<ol>" +
        steps +
        "</ol>" +
        panels[step] +
        summary +
        '<div class="controls">' +
        (step ? '<button class="back">Wstecz</button>' : "") +
        '<button class="next" ' +
        ([service, barber, time][step] === null ? "disabled" : "") +
        ">" +
        (step === 2 ? "Potwierdź (demo)" : "Dalej") +
        "</button></div>";
}
flow.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  const { key, index } = button.dataset;
  if (step === 3) return booking.close();
  if (key === "service") service = Number(index);
  if (key === "barber") {
    barber = Number(index);
    time = null;
  }
  if (key === "day") {
    day = Number(index);
    time = null;
  }
  if (key === "time") time = Number(index);
  if (!key) step += button.matches(".next") ? 1 : -1;
  render();
  flow
    .querySelector(
      key
        ? '[data-key="' + key + '"][data-index="' + index + '"]'
        : "[data-key]:not(:disabled),.next",
    )
    .focus();
});
document
  .querySelectorAll("[data-value]")
  .forEach((button) =>
    button.addEventListener(
      "click",
      () => (document.querySelector("#valueCard").value = button.dataset.value),
    ),
  );
const pause = document.querySelector("aside button");
pause.addEventListener("click", () => {
  const paused = pause.parentElement.classList.toggle("paused");
  pause.textContent = paused ? "▶" : "Ⅱ";
  pause.setAttribute(
    "aria-label",
    paused ? "Wznów przewijanie" : "Wstrzymaj przewijanie",
  );
});
