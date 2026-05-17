const normalize =
  require("./normalize");

const objectiveFunction =
  require("./objectiveFunction");

const isValid =
  require("./constraint");

function bruteForce(data) {

  const baseline =
    data.find(
      item => item.delay === 10
    );

  const startValues =
    data.map(
      item => item.startStop
    );

  const underValues =
    data.map(
      item => item.undershoot
    );

  const minStart =
    Math.min(...startValues);

  const maxStart =
    Math.max(...startValues);

  const minUnder =
    Math.min(...underValues);

  const maxUnder =
    Math.max(...underValues);

  let best = null;

  const results = [];

  for (const item of data) {

    const nStart =
      normalize(
        item.startStop,
        minStart,
        maxStart
      );

    const nUnder =
      normalize(
        item.undershoot,
        minUnder,
        maxUnder
      );

    const J =
      objectiveFunction(
        nStart,
        nUnder
      );

    const valid =
      isValid(item, baseline);

    const evaluated = {

    ...item,

    nStart:
        Number(nStart.toFixed(4)),

    nUnder:
        Number(nUnder.toFixed(4)),

    J:
        Number(J.toFixed(4)),

    valid
    };

    results.push(evaluated);

    if (
      valid &&
      (!best || J < best.J)
    ) {
      best = evaluated;
    }
  }

  return {
    baseline,
    best,
    results
  };
}

module.exports = bruteForce;