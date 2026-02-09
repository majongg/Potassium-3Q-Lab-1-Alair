const e = 2.7183;
const r = 8.4611 * 10 ** -5;

function calculateRateofGrowth() {
    let p0 = Number(document.getElementById("input-InitialPopulation").value);
    let t = Number(document.getElementById("input-Time").value);

    let P = p0 * (e ** (r * t));

    document.getElementById("result").innerText = `The rate of growth is ${P}`;
}