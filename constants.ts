import { SlideType, InteractiveExampleType } from './types';
import type { SlideData } from './types';

export const SLIDES_DATA: SlideData[] = [
  {
    type: SlideType.TITLE,
    title: 'Operators in C Programming',
    presenters: ['Derrick Kondwani Mbewe', 'Nathan Muyoba'],
  },
  {
    type: SlideType.CONTENT,
    title: 'Arithmetic Operators',
    operators: '+, -, *, /, %',
    description: 'These are the foundational operators for performing mathematical computations. They include addition (+), subtraction (-), multiplication (*), division (/), and modulus (%), which gives the remainder of a division. They work on numeric data types like int and float.',
    example: 'A driver calculating total fuel cost by multiplying liters by the price per liter.',
    code: `
#include <stdio.h>

int main() {
  int a = 10, b = 3;
  printf("a + b = %d\\n", a + b); // Result: 13
  printf("a %% b = %d\\n", a % b); // Result: 1
  return 0;
}`,
    interactiveExampleType: InteractiveExampleType.ARITHMETIC,
  },
  {
    type: SlideType.CONTENT,
    title: 'Relational Operators',
    operators: '==, !=, >, <, >=, <=',
    description: "Relational operators are used to compare two values, resulting in a boolean true (1) or false (0). They are the core of decision-making, used in conditional statements like 'if' and loops to control the program's flow based on comparisons.",
    example: 'A bank system checking if a balance is sufficient before allowing a withdrawal.',
    code: `
#include <stdio.h>

int main() {
  int age = 20;
  if (age >= 18) {
    printf("Eligible to vote.\\n");
  } else {
    printf("Not eligible to vote.\\n");
  }
  return 0;
}`,
    interactiveExampleType: InteractiveExampleType.RELATIONAL,
  },
  {
    type: SlideType.CONTENT,
    title: 'Logical Operators',
    operators: '&&, ||, !',
    description: "Logical operators combine or modify boolean expressions. AND (&&) is true only if both operands are true. OR (||) is true if at least one operand is true. NOT (!) inverts the boolean value of its operand. They are crucial for creating complex conditions.",
    example: 'An online login system verifying both username and password before granting access.',
    code: `
#include <stdio.h>

int main() {
  int hasKey = 1; // true
  int knowsPassword = 0; // false
  if (hasKey == 1 && knowsPassword == 1) {
    printf("Access granted.\\n");
  } else {
    printf("Access denied.\\n");
  }
  return 0;
}`,
    interactiveExampleType: InteractiveExampleType.LOGICAL,
  },
  {
    type: SlideType.CONTENT,
    title: 'Assignment Operators',
    operators: '=, +=, -=, *=, /=',
    description: "The primary assignment operator (=) assigns a value to a variable. C also provides compound assignment operators (like +=, -=) that combine an arithmetic operation with assignment, offering a more concise way to modify a variable's value.",
    example: 'Updating an employee’s pay by adding a performance bonus to their salary.',
    code: `
#include <stdio.h>

int main() {
  int score = 100;
  int bonus = 25;
  score += bonus; // same as score = score + bonus
  printf("Final score: %d\\n", score); // Result: 125
  return 0;
}`,
    interactiveExampleType: InteractiveExampleType.ASSIGNMENT,
  },
  {
    type: SlideType.CONTENT,
    title: 'Increment & Decrement Operators',
    operators: '++, --',
    description: "These unary operators add (++) or subtract (--) one from their operand. They exist in two forms: pre-fix (++i), which modifies the value before it's used in an expression, and post-fix (i++), which modifies it after.",
    example: 'A supermarket billing system counting items as they are scanned by the cashier.',
    code: `
#include <stdio.h>

int main() {
  int items = 5;
  items++; // items is now 6
  printf("Items: %d\\n", items);

  --items; // items is now 5
  printf("Items: %d\\n", items);
  return 0;
}`,
    interactiveExampleType: InteractiveExampleType.INCREMENT_DECREMENT,
  },
  {
    type: SlideType.CONTENT,
    title: 'Bitwise Operators',
    operators: '&, |, ^, ~, <<, >>',
    description: 'Bitwise operators perform operations on the individual binary bits of integer types. They are used for low-level tasks like manipulating hardware registers, data compression, and encryption where direct bit control is necessary.',
    example: 'Controlling sensors by turning specific bits on or off in a hardware register.',
    code: `
#include <stdio.h>

int main() {
  // 5 is 00000101 in binary
  unsigned char flags = 5; 
  // Set the 3rd bit (mask is 4, or 00000100)
  flags |= 4;
  // Result is 7 (00000111)
  printf("Flags: %d\\n", flags);
  return 0;
}`,
    interactiveExampleType: InteractiveExampleType.BITWISE,
  },
  {
    type: SlideType.CONTENT,
    title: 'Conditional (Ternary) Operator',
    operators: '?:',
    description: "The ternary operator (?:) is a compact alternative to an if-else statement. It evaluates a condition and executes one of two expressions based on the result. Its syntax is: `condition ? value_if_true : value_if_false`.",
    example: 'Grading an exam by assigning "Pass" or "Fail" based on a score.',
    code: `
#include <stdio.h>

int main() {
  int a = 10, b = 20;
  int max = (a > b) ? a : b;
  printf("Max value is %d\\n", max); // Result: 20
  return 0;
}`,
    interactiveExampleType: InteractiveExampleType.TERNARY,
  },
  {
    type: SlideType.CONTENT,
    title: 'Comma Operator',
    operators: ',',
    description: 'The comma operator (,) evaluates two or more expressions from left to right, and the value of the entire expression is the value of the rightmost expression. It is most commonly used to include multiple initializations or updates within a `for` loop.',
    example: 'Initializing multiple variables or performing multiple updates in a for loop header.',
    code: `
#include <stdio.h>

int main() {
  int i, j;
  // Initialize and update multiple variables
  for (i = 0, j = 10; i < j; i++, j--) {
    printf("i=%d, j=%d\\n", i, j);
  }
  return 0;
}`,
    interactiveExampleType: InteractiveExampleType.COMMA,
  },
  {
    type: SlideType.END,
    title: 'Thank You!',
    presenters: ['Derrick Kondwani Mbewe', 'Nathan Muyoba'],
  },
];