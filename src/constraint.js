function isValid(
  item,
  baseline
) {
  return (
    item.undershoot <=
      baseline.undershoot &&

    item.startStop <=
      baseline.startStop
  );
}

module.exports = isValid;