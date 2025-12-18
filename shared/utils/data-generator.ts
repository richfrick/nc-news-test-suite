export async function generateRandomSentence(sentenceLength: number) {
  const { faker } = await import('@faker-js/faker');
  faker.lorem.sentence(sentenceLength);
}
