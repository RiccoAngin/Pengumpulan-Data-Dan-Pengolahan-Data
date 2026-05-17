function objectiveFunction(
  nStart,
  nUndershoot
) {
  const w1 = 0.5;
  const w2 = 0.5;

  return (w1 * nStart) +
         (w2 * nUndershoot);
}

module.exports =
  objectiveFunction;