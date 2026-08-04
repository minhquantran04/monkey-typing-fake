export function calculateWpm(typedLength, elapsedSeconds) {
  if (elapsedSeconds <= 0) return 0
  const minutes = elapsedSeconds / 60
  return Math.round(typedLength / 5 / minutes)
}

export function calculateAccuracy(input, target) {
  if (input.length === 0) return 0

  let correct = 0
  for (let i = 0; i < input.length; i++) {
    if (input[i] === target[i]) correct++
  }

  return Math.round((correct / input.length) * 100)
}
