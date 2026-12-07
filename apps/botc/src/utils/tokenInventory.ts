import { Team } from '@/constants'
import type { ParsedRole } from '@/types'

/**
 * Where a character's tokens come from: an official edition's box, or the
 * script itself for a custom character
 */
export type TokenSource =
  | 'tb'
  | 'snv'
  | 'bmr'
  | 'carousel'
  | 'fabled'
  | 'loric'
  | 'custom'

/** The order the sources are listed in, the base editions first */
export const TOKEN_SOURCES: readonly TokenSource[] = [
  'tb',
  'snv',
  'bmr',
  'carousel',
  'fabled',
  'loric',
  'custom',
]

/**
 * The dots an edition's tokens carry to tell the boxes apart, none for the
 * sources whose tokens have none
 */
export const TOKEN_SOURCE_BULLETS: Record<TokenSource, number> = {
  tb: 1,
  snv: 2,
  bmr: 3,
  carousel: 4,
  fabled: 0,
  loric: 0,
  custom: 0,
}

/** How many columns an edition's characters are laid out in, one per team */
export const TOKEN_COLUMNS = 4

/**
 * The column each team goes in: the four teams of the character sheet get one
 * each, Travellers follow the Demons, and Fabled and Loric, which have
 * sources of their own, take the first columns.
 */
const TEAM_COLUMN: Record<Team, number> = {
  [Team.Townsfolk]: 0,
  [Team.Outsider]: 1,
  [Team.Minion]: 2,
  [Team.Demon]: 3,
  [Team.Traveler]: 3,
  [Team.Fabled]: 0,
  [Team.Loric]: 1,
}

/** The team each column is for, which the section heads once for all sources */
export const TOKEN_COLUMN_TEAMS = [
  Team.Townsfolk,
  Team.Outsider,
  Team.Minion,
  Team.Demon,
] as const

/**
 * The team a column needs to name itself, when it starts with a team other
 * than the one the section's header gives it: a source's Fabled, or its
 * Travellers when it has no Demons. Null when the header already says it.
 */
export const columnOwnTeam = (
  column: CharacterTokens[],
  index: number,
): Team | null => {
  const team = column[0]?.role.team as Team | undefined
  return team && team !== TOKEN_COLUMN_TEAMS[index] ? team : null
}

/** The teams in the order the sheet shows them */
const TEAM_ORDER = Object.keys(TEAM_COLUMN) as Team[]

/** One character's tokens: its character token and its reminder tokens */
export interface CharacterTokens {
  role: ParsedRole
  /** Its reminder tokens, the global ones included */
  reminders: number
}

/** The characters of the script whose tokens come from one source */
export interface SourceTokens {
  source: TokenSource
  characters: CharacterTokens[]
  /** Its characters by team, see TEAM_COLUMN; a column can be empty */
  columns: CharacterTokens[][]
  /** The reminder tokens of all its characters */
  reminders: number
}

const isOfficialEdition = (edition: string): edition is TokenSource =>
  edition !== 'custom' && TOKEN_SOURCES.includes(edition as TokenSource)

/**
 * Where to find a character's tokens. A custom character is the script's own,
 * whatever edition it claims.
 */
export const tokenSourceOf = (role: ParsedRole): TokenSource =>
  !role.isCustom && isOfficialEdition(role.edition) ? role.edition : 'custom'

/** How many reminder tokens a character brings, the global ones included */
export const reminderCountOf = (role: ParsedRole): number =>
  role.reminders.length + (role.remindersGlobal?.length ?? 0)

/**
 * Sorts the script's characters by where their tokens come from, so the
 * Storyteller can gather them box by box.
 *
 * @param roles - Every character on the sheet, in script order
 * @returns The sources that have characters on the script, in edition order,
 *   each listing its characters in script order, and again split by team
 */
export function buildTokenInventory(roles: ParsedRole[]): SourceTokens[] {
  return TOKEN_SOURCES.map((source) => {
    const characters = roles
      .filter((role) => tokenSourceOf(role) === source)
      .map((role) => ({ role, reminders: reminderCountOf(role) }))
    const columns = Array.from({ length: TOKEN_COLUMNS }, (_, index) =>
      // Script order within a team, the column's teams in sheet order
      [
        ...TEAM_ORDER.flatMap((team) =>
          TEAM_COLUMN[team] === index
            ? characters.filter(({ role }) => role.team === team)
            : [],
        ),
        // A custom character of a team we do not know still needs a place
        ...(index === 0
          ? characters.filter(({ role }) => !(role.team in TEAM_COLUMN))
          : []),
      ],
    )
    return {
      source,
      characters,
      columns,
      reminders: characters.reduce((sum, c) => sum + c.reminders, 0),
    }
  }).filter((group) => group.characters.length > 0)
}
