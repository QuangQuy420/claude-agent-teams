import { PrismaClient } from "../src/generated/prisma/client"
import { QuestionType } from "../src/generated/prisma/enums"
import { PrismaPg } from "@prisma/adapter-pg"

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! })
const prisma = new PrismaClient({ adapter })

async function main() {
  // Clear existing data
  await prisma.option.deleteMany()
  await prisma.question.deleteMany()
  await prisma.userProgress.deleteMany()
  await prisma.lesson.deleteMany()
  await prisma.unit.deleteMany()

  // Unit 1: Basics
  const basics = await prisma.unit.create({
    data: {
      title: "Basics",
      description: "Learn essential English words and simple sentences",
      order: 1,
      lessons: {
        create: [
          {
            title: "Common Words",
            order: 1,
            questions: {
              create: [
                {
                  type: QuestionType.MULTIPLE_CHOICE,
                  prompt: 'What does "apple" mean?',
                  correctAnswer: "A fruit",
                  order: 1,
                  options: {
                    create: [
                      { text: "A fruit", isCorrect: true },
                      { text: "A color", isCorrect: false },
                      { text: "An animal", isCorrect: false },
                      { text: "A number", isCorrect: false },
                    ],
                  },
                },
                {
                  type: QuestionType.MULTIPLE_CHOICE,
                  prompt: 'Which word means "cat"?',
                  correctAnswer: "A small furry pet",
                  order: 2,
                  options: {
                    create: [
                      { text: "A large wild animal", isCorrect: false },
                      { text: "A small furry pet", isCorrect: true },
                      { text: "A type of bird", isCorrect: false },
                      { text: "A kind of fish", isCorrect: false },
                    ],
                  },
                },
                {
                  type: QuestionType.FILL_BLANK,
                  prompt: "The ___ is blue. (sky)",
                  correctAnswer: "sky",
                  order: 3,
                  options: { create: [] },
                },
                {
                  type: QuestionType.FILL_BLANK,
                  prompt: "I drink ___ every morning. (water)",
                  correctAnswer: "water",
                  order: 4,
                  options: { create: [] },
                },
                {
                  type: QuestionType.TRANSLATE,
                  prompt: 'Translate to English: "libro" (Spanish)',
                  correctAnswer: "book",
                  order: 5,
                  options: { create: [] },
                },
                {
                  type: QuestionType.MULTIPLE_CHOICE,
                  prompt: 'What is the plural of "child"?',
                  correctAnswer: "children",
                  order: 6,
                  options: {
                    create: [
                      { text: "childs", isCorrect: false },
                      { text: "children", isCorrect: true },
                      { text: "childes", isCorrect: false },
                      { text: "childern", isCorrect: false },
                    ],
                  },
                },
              ],
            },
          },
          {
            title: "Colors & Numbers",
            order: 2,
            questions: {
              create: [
                {
                  type: QuestionType.MULTIPLE_CHOICE,
                  prompt: "Which color is the sky on a clear day?",
                  correctAnswer: "Blue",
                  order: 1,
                  options: {
                    create: [
                      { text: "Red", isCorrect: false },
                      { text: "Blue", isCorrect: true },
                      { text: "Green", isCorrect: false },
                      { text: "Yellow", isCorrect: false },
                    ],
                  },
                },
                {
                  type: QuestionType.FILL_BLANK,
                  prompt: "The number after nine is ___.",
                  correctAnswer: "ten",
                  order: 2,
                  options: { create: [] },
                },
                {
                  type: QuestionType.MULTIPLE_CHOICE,
                  prompt: "What color do you get when you mix red and yellow?",
                  correctAnswer: "Orange",
                  order: 3,
                  options: {
                    create: [
                      { text: "Purple", isCorrect: false },
                      { text: "Green", isCorrect: false },
                      { text: "Orange", isCorrect: true },
                      { text: "Pink", isCorrect: false },
                    ],
                  },
                },
                {
                  type: QuestionType.TRANSLATE,
                  prompt: 'Translate: "cinco" (Spanish)',
                  correctAnswer: "five",
                  order: 4,
                  options: { create: [] },
                },
                {
                  type: QuestionType.FILL_BLANK,
                  prompt: "Roses are ___. (color)",
                  correctAnswer: "red",
                  order: 5,
                  options: { create: [] },
                },
                {
                  type: QuestionType.MULTIPLE_CHOICE,
                  prompt: "How do you spell the number 8?",
                  correctAnswer: "eight",
                  order: 6,
                  options: {
                    create: [
                      { text: "eigt", isCorrect: false },
                      { text: "eigth", isCorrect: false },
                      { text: "eight", isCorrect: true },
                      { text: "aight", isCorrect: false },
                    ],
                  },
                },
              ],
            },
          },
          {
            title: "Simple Sentences",
            order: 3,
            questions: {
              create: [
                {
                  type: QuestionType.MULTIPLE_CHOICE,
                  prompt: 'Which sentence is correct?',
                  correctAnswer: "I am a student.",
                  order: 1,
                  options: {
                    create: [
                      { text: "I am a student.", isCorrect: true },
                      { text: "I is a student.", isCorrect: false },
                      { text: "I are a student.", isCorrect: false },
                      { text: "I be a student.", isCorrect: false },
                    ],
                  },
                },
                {
                  type: QuestionType.FILL_BLANK,
                  prompt: "She ___ a teacher. (is/are)",
                  correctAnswer: "is",
                  order: 2,
                  options: { create: [] },
                },
                {
                  type: QuestionType.TRANSLATE,
                  prompt: 'Translate: "Yo tengo un perro" (Spanish)',
                  correctAnswer: "I have a dog",
                  order: 3,
                  options: { create: [] },
                },
                {
                  type: QuestionType.MULTIPLE_CHOICE,
                  prompt: 'Complete: "They ___ playing in the park."',
                  correctAnswer: "are",
                  order: 4,
                  options: {
                    create: [
                      { text: "is", isCorrect: false },
                      { text: "am", isCorrect: false },
                      { text: "are", isCorrect: true },
                      { text: "be", isCorrect: false },
                    ],
                  },
                },
                {
                  type: QuestionType.FILL_BLANK,
                  prompt: "We ___ to school every day. (go)",
                  correctAnswer: "go",
                  order: 5,
                  options: { create: [] },
                },
              ],
            },
          },
        ],
      },
    },
  })

  // Unit 2: Greetings
  const greetings = await prisma.unit.create({
    data: {
      title: "Greetings",
      description: "Learn how to greet people and introduce yourself",
      order: 2,
      lessons: {
        create: [
          {
            title: "Saying Hello",
            order: 1,
            questions: {
              create: [
                {
                  type: QuestionType.MULTIPLE_CHOICE,
                  prompt: "Which is a formal greeting?",
                  correctAnswer: "Good morning",
                  order: 1,
                  options: {
                    create: [
                      { text: "Hey dude", isCorrect: false },
                      { text: "Good morning", isCorrect: true },
                      { text: "What's up", isCorrect: false },
                      { text: "Yo", isCorrect: false },
                    ],
                  },
                },
                {
                  type: QuestionType.FILL_BLANK,
                  prompt: "Nice to ___ you! (meet)",
                  correctAnswer: "meet",
                  order: 2,
                  options: { create: [] },
                },
                {
                  type: QuestionType.TRANSLATE,
                  prompt: 'Translate: "¿Cómo estás?" (Spanish)',
                  correctAnswer: "How are you?",
                  order: 3,
                  options: { create: [] },
                },
                {
                  type: QuestionType.MULTIPLE_CHOICE,
                  prompt: 'What is the best response to "How are you?"',
                  correctAnswer: "I'm fine, thank you.",
                  order: 4,
                  options: {
                    create: [
                      { text: "I'm fine, thank you.", isCorrect: true },
                      { text: "Yes, I am.", isCorrect: false },
                      { text: "My name is John.", isCorrect: false },
                      { text: "See you later.", isCorrect: false },
                    ],
                  },
                },
                {
                  type: QuestionType.FILL_BLANK,
                  prompt: "Good ___, see you tomorrow! (night/bye)",
                  correctAnswer: "night",
                  order: 5,
                  options: { create: [] },
                },
                {
                  type: QuestionType.MULTIPLE_CHOICE,
                  prompt: "Which greeting is used in the evening?",
                  correctAnswer: "Good evening",
                  order: 6,
                  options: {
                    create: [
                      { text: "Good morning", isCorrect: false },
                      { text: "Good afternoon", isCorrect: false },
                      { text: "Good evening", isCorrect: true },
                      { text: "Good day", isCorrect: false },
                    ],
                  },
                },
              ],
            },
          },
          {
            title: "Introductions",
            order: 2,
            questions: {
              create: [
                {
                  type: QuestionType.MULTIPLE_CHOICE,
                  prompt: 'How do you introduce yourself?',
                  correctAnswer: "My name is...",
                  order: 1,
                  options: {
                    create: [
                      { text: "I called...", isCorrect: false },
                      { text: "My name is...", isCorrect: true },
                      { text: "They call I...", isCorrect: false },
                      { text: "Me name...", isCorrect: false },
                    ],
                  },
                },
                {
                  type: QuestionType.FILL_BLANK,
                  prompt: "I ___ from the United States. (am/is)",
                  correctAnswer: "am",
                  order: 2,
                  options: { create: [] },
                },
                {
                  type: QuestionType.TRANSLATE,
                  prompt: 'Translate: "Tengo veinte años" (Spanish)',
                  correctAnswer: "I am twenty years old",
                  order: 3,
                  options: { create: [] },
                },
                {
                  type: QuestionType.MULTIPLE_CHOICE,
                  prompt: 'Complete: "What do you do ___ a living?"',
                  correctAnswer: "for",
                  order: 4,
                  options: {
                    create: [
                      { text: "to", isCorrect: false },
                      { text: "for", isCorrect: true },
                      { text: "at", isCorrect: false },
                      { text: "in", isCorrect: false },
                    ],
                  },
                },
                {
                  type: QuestionType.FILL_BLANK,
                  prompt: "It was nice ___ to you. (talking)",
                  correctAnswer: "talking",
                  order: 5,
                  options: { create: [] },
                },
              ],
            },
          },
          {
            title: "Polite Expressions",
            order: 3,
            questions: {
              create: [
                {
                  type: QuestionType.MULTIPLE_CHOICE,
                  prompt: 'What do you say when someone helps you?',
                  correctAnswer: "Thank you",
                  order: 1,
                  options: {
                    create: [
                      { text: "Thank you", isCorrect: true },
                      { text: "Sorry", isCorrect: false },
                      { text: "Hello", isCorrect: false },
                      { text: "Goodbye", isCorrect: false },
                    ],
                  },
                },
                {
                  type: QuestionType.FILL_BLANK,
                  prompt: "Excuse ___, where is the bathroom? (me)",
                  correctAnswer: "me",
                  order: 2,
                  options: { create: [] },
                },
                {
                  type: QuestionType.TRANSLATE,
                  prompt: 'Translate: "Por favor" (Spanish)',
                  correctAnswer: "Please",
                  order: 3,
                  options: { create: [] },
                },
                {
                  type: QuestionType.MULTIPLE_CHOICE,
                  prompt: 'What is the response to "Thank you"?',
                  correctAnswer: "You're welcome",
                  order: 4,
                  options: {
                    create: [
                      { text: "You're welcome", isCorrect: true },
                      { text: "Thank you too", isCorrect: false },
                      { text: "I'm sorry", isCorrect: false },
                      { text: "See you", isCorrect: false },
                    ],
                  },
                },
                {
                  type: QuestionType.FILL_BLANK,
                  prompt: "I'm ___ for being late. (sorry)",
                  correctAnswer: "sorry",
                  order: 5,
                  options: { create: [] },
                },
                {
                  type: QuestionType.TRANSLATE,
                  prompt: 'Translate: "Con permiso" (Spanish)',
                  correctAnswer: "Excuse me",
                  order: 6,
                  options: { create: [] },
                },
              ],
            },
          },
        ],
      },
    },
  })

  // Unit 3: Food & Drink
  const foodDrink = await prisma.unit.create({
    data: {
      title: "Food & Drink",
      description: "Learn vocabulary for food, drinks, and ordering at a restaurant",
      order: 3,
      lessons: {
        create: [
          {
            title: "Common Foods",
            order: 1,
            questions: {
              create: [
                {
                  type: QuestionType.MULTIPLE_CHOICE,
                  prompt: "Which of these is a vegetable?",
                  correctAnswer: "Carrot",
                  order: 1,
                  options: {
                    create: [
                      { text: "Chicken", isCorrect: false },
                      { text: "Carrot", isCorrect: true },
                      { text: "Cheese", isCorrect: false },
                      { text: "Cake", isCorrect: false },
                    ],
                  },
                },
                {
                  type: QuestionType.FILL_BLANK,
                  prompt: "I like to eat ___ for breakfast. (eggs)",
                  correctAnswer: "eggs",
                  order: 2,
                  options: { create: [] },
                },
                {
                  type: QuestionType.TRANSLATE,
                  prompt: 'Translate: "pan" (Spanish)',
                  correctAnswer: "bread",
                  order: 3,
                  options: { create: [] },
                },
                {
                  type: QuestionType.MULTIPLE_CHOICE,
                  prompt: "Which food is made from milk?",
                  correctAnswer: "Cheese",
                  order: 4,
                  options: {
                    create: [
                      { text: "Rice", isCorrect: false },
                      { text: "Cheese", isCorrect: true },
                      { text: "Bread", isCorrect: false },
                      { text: "Fish", isCorrect: false },
                    ],
                  },
                },
                {
                  type: QuestionType.FILL_BLANK,
                  prompt: "Pizza is my favorite ___. (food)",
                  correctAnswer: "food",
                  order: 5,
                  options: { create: [] },
                },
                {
                  type: QuestionType.TRANSLATE,
                  prompt: 'Translate: "pollo" (Spanish)',
                  correctAnswer: "chicken",
                  order: 6,
                  options: { create: [] },
                },
              ],
            },
          },
          {
            title: "Drinks",
            order: 2,
            questions: {
              create: [
                {
                  type: QuestionType.MULTIPLE_CHOICE,
                  prompt: "Which drink is hot?",
                  correctAnswer: "Coffee",
                  order: 1,
                  options: {
                    create: [
                      { text: "Juice", isCorrect: false },
                      { text: "Coffee", isCorrect: true },
                      { text: "Soda", isCorrect: false },
                      { text: "Milk", isCorrect: false },
                    ],
                  },
                },
                {
                  type: QuestionType.FILL_BLANK,
                  prompt: "Can I have a glass of ___, please? (water)",
                  correctAnswer: "water",
                  order: 2,
                  options: { create: [] },
                },
                {
                  type: QuestionType.TRANSLATE,
                  prompt: 'Translate: "jugo de naranja" (Spanish)',
                  correctAnswer: "orange juice",
                  order: 3,
                  options: { create: [] },
                },
                {
                  type: QuestionType.MULTIPLE_CHOICE,
                  prompt: 'What is "tea"?',
                  correctAnswer: "A hot drink made from leaves",
                  order: 4,
                  options: {
                    create: [
                      { text: "A cold dessert", isCorrect: false },
                      { text: "A hot drink made from leaves", isCorrect: true },
                      { text: "A type of bread", isCorrect: false },
                      { text: "A fruit", isCorrect: false },
                    ],
                  },
                },
                {
                  type: QuestionType.FILL_BLANK,
                  prompt: "I would like a cup of ___ with milk. (tea)",
                  correctAnswer: "tea",
                  order: 5,
                  options: { create: [] },
                },
              ],
            },
          },
          {
            title: "At the Restaurant",
            order: 3,
            questions: {
              create: [
                {
                  type: QuestionType.MULTIPLE_CHOICE,
                  prompt: "How do you ask for the menu?",
                  correctAnswer: "Can I see the menu, please?",
                  order: 1,
                  options: {
                    create: [
                      { text: "Give me food!", isCorrect: false },
                      { text: "Can I see the menu, please?", isCorrect: true },
                      { text: "Where is the food?", isCorrect: false },
                      { text: "I want to eat now.", isCorrect: false },
                    ],
                  },
                },
                {
                  type: QuestionType.FILL_BLANK,
                  prompt: "I would ___ the pasta, please. (like)",
                  correctAnswer: "like",
                  order: 2,
                  options: { create: [] },
                },
                {
                  type: QuestionType.TRANSLATE,
                  prompt: 'Translate: "La cuenta, por favor" (Spanish)',
                  correctAnswer: "The check, please",
                  order: 3,
                  options: { create: [] },
                },
                {
                  type: QuestionType.MULTIPLE_CHOICE,
                  prompt: 'What does "appetizer" mean?',
                  correctAnswer: "A small dish before the main course",
                  order: 4,
                  options: {
                    create: [
                      { text: "The main dish", isCorrect: false },
                      { text: "A small dish before the main course", isCorrect: true },
                      { text: "A dessert", isCorrect: false },
                      { text: "A drink", isCorrect: false },
                    ],
                  },
                },
                {
                  type: QuestionType.FILL_BLANK,
                  prompt: "Could I have the ___, please? (bill/check)",
                  correctAnswer: "bill",
                  order: 5,
                  options: { create: [] },
                },
                {
                  type: QuestionType.TRANSLATE,
                  prompt: 'Translate: "Mesa para dos, por favor" (Spanish)',
                  correctAnswer: "Table for two, please",
                  order: 6,
                  options: { create: [] },
                },
                {
                  type: QuestionType.MULTIPLE_CHOICE,
                  prompt: "What do you say to the waiter to get attention?",
                  correctAnswer: "Excuse me",
                  order: 7,
                  options: {
                    create: [
                      { text: "Hey you!", isCorrect: false },
                      { text: "Excuse me", isCorrect: true },
                      { text: "Come here", isCorrect: false },
                      { text: "Listen", isCorrect: false },
                    ],
                  },
                },
              ],
            },
          },
          {
            title: "Cooking & Kitchen",
            order: 4,
            questions: {
              create: [
                {
                  type: QuestionType.MULTIPLE_CHOICE,
                  prompt: "Which is a kitchen utensil?",
                  correctAnswer: "Spatula",
                  order: 1,
                  options: {
                    create: [
                      { text: "Spatula", isCorrect: true },
                      { text: "Pillow", isCorrect: false },
                      { text: "Umbrella", isCorrect: false },
                      { text: "Pencil", isCorrect: false },
                    ],
                  },
                },
                {
                  type: QuestionType.FILL_BLANK,
                  prompt: "You ___ water in a kettle. (boil)",
                  correctAnswer: "boil",
                  order: 2,
                  options: { create: [] },
                },
                {
                  type: QuestionType.TRANSLATE,
                  prompt: 'Translate: "cocinar" (Spanish)',
                  correctAnswer: "to cook",
                  order: 3,
                  options: { create: [] },
                },
                {
                  type: QuestionType.MULTIPLE_CHOICE,
                  prompt: 'What does "bake" mean?',
                  correctAnswer: "To cook in an oven",
                  order: 4,
                  options: {
                    create: [
                      { text: "To cook in water", isCorrect: false },
                      { text: "To cook in an oven", isCorrect: true },
                      { text: "To cook on a grill", isCorrect: false },
                      { text: "To eat quickly", isCorrect: false },
                    ],
                  },
                },
                {
                  type: QuestionType.FILL_BLANK,
                  prompt: "Please ___ the vegetables before cooking. (wash)",
                  correctAnswer: "wash",
                  order: 5,
                  options: { create: [] },
                },
              ],
            },
          },
        ],
      },
    },
  })

  console.log("Seed data created successfully!")
  console.log({ basics: basics.id, greetings: greetings.id, foodDrink: foodDrink.id })
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
