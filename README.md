# TSDEMOS

TypeScript learning demos, practice exercises, and class reference materials organized by day.

## Repository Structure

### Daily Code Demos

| Folder | Topics & Files |
| :--- | :--- |
| **Day1** | Getting Started with TypeScript (`Firstdemo.ts`) |
| **Day2** | Variables (`Variables.ts`, `VariableDemos.ts`) |
| **Day3** | Data Types (`DataTypesDemo.ts`, `test.ts`, `test.js`) |
| **Day4** | Operators (`OperatorDemos.ts`, `IncrementAndDecrementOperators.ts`, `TerneryOperator.ts`, `solution.ts`) |
| **Day5** | Loops & Control Flow (`ForLoop.ts`, `WhileLoop.ts`, `doWhileLoop.ts`, `BreakAndContinue.ts`, `Solution.ts`) |
| **Day6** | Functions (`NamedFunction.ts`, `AnonymousFunction.ts`, `ArrowFunction.ts`) |
| **Day7** | Advanced Functions (`CallbackFunction.ts`, `OverloadFunction.ts`) |
| **Day8** | Arrays & Tuples (`Array.ts`, `Tuple.ts`) |
| **Day9** | Array Methods (`ArrayMethod.ts`) |
| **Day10** | Advanced Array Methods (`AdvancedArrayMethods.ts`) |
| **Day11** | Strings & Solutions (`Strings.ts`, `Solution3.ts`) |
| **Day12** | Objects & Overloading (`Objects.ts`, `Students.ts`, `InlineTypeObjectWithArrowFunction.ts`, `Overloading.ts`) |
| **Day13** | OOP: Inheritance, `super`, Access Modifiers (`Inheritance.ts`, `Super.ts`, `AccessModifiers.ts`) |
| **Day14** | Interfaces & Modules (`Interface.ts`, `Module.ts`, `Main.ts`) |
| **Day15 – Day25** | Reserved folders for upcoming sessions |

### Class Materials

- **`class/`**: Contains `ClassNotes.txt`, assignments, quizzes, and session PDFs.

## Running the TypeScript Files

1. Ensure [Node.js](https://nodejs.org/) and TypeScript (`npm install -g typescript tsx`) are installed.
2. Run a file directly with `tsx`:
   ```bash
   npx tsx Day1/Firstdemo.ts
   ```
3. Or compile with `tsc` and run with `node`:
   ```bash
   tsc Day1/Firstdemo.ts
   node Day1/Firstdemo.js
   ```
