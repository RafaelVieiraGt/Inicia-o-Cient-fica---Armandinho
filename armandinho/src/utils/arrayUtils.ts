/**
 * Embaralha um array "in-place" (modifica o array original).
 * Usa o algoritmo Fisher-Yates.
 * @param array O array a ser modificado.
 */
export default function shuffleInPlace<T>(array: T[]): void {
  let currentIndex = array.length;

  while (currentIndex !== 0) {
    const randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;

    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex], array[currentIndex]
    ];
  }
}