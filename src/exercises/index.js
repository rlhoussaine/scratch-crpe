import { exercise2022G1 } from './2022/g1'
import { exercise2022G2 } from './2022/g2'
import { exercise2022G3 } from './2022/g3'
import { exercise2022Suppl } from './2022/suppl'
import { exercise2023G1 } from './2023/g1'
import { exercise2023G3 } from './2023/g3'
import { exercise2023Suppl } from './2023/suppl'
import { exercise2024G1 } from './2024/g1'
import { exercise2024G2 } from './2024/g2'
import { exercise2024G3 } from './2024/g3'
import { exercise2024Suppl } from './2024/suppl'
import { exercise2025G1 } from './2025/g1'
import { exercise2025G2 } from './2025/g2'
import { exercise2025Suppl } from './2025/suppl'

export const allExercises = [
  exercise2022G1, exercise2022G2, exercise2022G3, exercise2022Suppl,
  exercise2023G1, exercise2023G3, exercise2023Suppl,
  exercise2024G1, exercise2024G2, exercise2024G3, exercise2024Suppl,
  exercise2025G1, exercise2025G2, exercise2025Suppl,
]

export const exercisesByYear = {
  2022: [exercise2022G1, exercise2022G2, exercise2022G3, exercise2022Suppl],
  2023: [exercise2023G1, exercise2023G3, exercise2023Suppl],
  2024: [exercise2024G1, exercise2024G2, exercise2024G3, exercise2024Suppl],
  2025: [exercise2025G1, exercise2025G2, exercise2025Suppl],
}
