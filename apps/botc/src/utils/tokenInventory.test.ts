import { describe, it, expect } from 'vitest'
import { roles as catalog } from '@/data/roles.en'
import type { ParsedRole } from '@/types'
import {
  buildTokenInventory,
  columnOwnTeam,
  reminderCountOf,
  tokenSourceOf,
} from './tokenInventory'

const official = (id: string): ParsedRole => {
  const role = catalog.find((r) => r.id === id)
  if (!role) throw new Error(`No role ${id}`)
  return { ...role, isCustom: false }
}

const custom = (overrides: Partial<ParsedRole> = {}): ParsedRole => ({
  ...official('washerwoman'),
  id: 'homebrewer',
  name: 'Homebrewer',
  isCustom: true,
  ...overrides,
})

describe('reminderCountOf', () => {
  it('counts the reminder tokens', () => {
    expect(reminderCountOf(official('poisoner'))).toBe(1)
    expect(reminderCountOf(official('mayor'))).toBe(0)
  })

  it('counts the global reminder tokens too', () => {
    // The Alchemist only has "Is the Alchemist", a global one
    expect(reminderCountOf(official('alchemist'))).toBe(1)
    expect(
      reminderCountOf({ ...official('poisoner'), remindersGlobal: ['Seen'] }),
    ).toBe(2)
  })
})

describe('tokenSourceOf', () => {
  it('names the edition of an official character', () => {
    expect(tokenSourceOf(official('washerwoman'))).toBe('tb')
    expect(tokenSourceOf(official('clockmaker'))).toBe('snv')
    expect(tokenSourceOf(official('grandmother'))).toBe('bmr')
    expect(tokenSourceOf(official('alchemist'))).toBe('carousel')
  })

  it('files a custom character under custom, whatever edition it claims', () => {
    expect(tokenSourceOf(custom({ edition: 'tb' }))).toBe('custom')
    expect(tokenSourceOf(custom({ edition: '' }))).toBe('custom')
  })
})

describe('buildTokenInventory', () => {
  it('groups the characters by edition, in edition order', () => {
    const inventory = buildTokenInventory([
      official('alchemist'),
      official('grandmother'),
      official('washerwoman'),
      custom(),
      official('poisoner'),
    ])

    expect(inventory.map((group) => group.source)).toEqual([
      'tb',
      'bmr',
      'carousel',
      'custom',
    ])
    expect(inventory[0].characters.map((c) => c.role.id)).toEqual([
      'washerwoman',
      'poisoner',
    ])
  })

  it('totals the reminder tokens of each edition', () => {
    const [tb] = buildTokenInventory([
      official('washerwoman'),
      official('poisoner'),
      official('mayor'),
    ])

    expect(tb.characters.map((c) => c.reminders)).toEqual([2, 1, 0])
    expect(tb.reminders).toBe(3)
  })

  it('leaves out editions with no characters on the script', () => {
    expect(buildTokenInventory([])).toEqual([])
  })

  it('puts each team in its own column, Travellers after the Demons', () => {
    const [tb] = buildTokenInventory([
      official('scapegoat'),
      official('imp'),
      official('washerwoman'),
      official('poisoner'),
      official('chef'),
      official('drunk'),
    ])

    expect(tb.columns.map((column) => column.map((c) => c.role.id))).toEqual([
      ['washerwoman', 'chef'],
      ['drunk'],
      ['poisoner'],
      ['imp', 'scapegoat'],
    ])
  })

  it('keeps empty columns, so teams line up across editions', () => {
    const [bmr] = buildTokenInventory([official('grandmother')])

    expect(bmr.columns.map((column) => column.length)).toEqual([1, 0, 0, 0])
  })
})

describe('columnOwnTeam', () => {
  it('is null where the column holds the team the header names', () => {
    const [tb] = buildTokenInventory([official('imp'), official('scapegoat')])
    expect(columnOwnTeam(tb.columns[3], 3)).toBeNull()
    expect(columnOwnTeam(tb.columns[0], 0)).toBeNull()
  })

  it('names the team of a column the header does not describe', () => {
    const [fabled] = buildTokenInventory([official('spiritofivory')])
    expect(columnOwnTeam(fabled.columns[0], 0)).toBe('fabled')

    const [tb] = buildTokenInventory([official('scapegoat')])
    expect(columnOwnTeam(tb.columns[3], 3)).toBe('traveller')
  })
})
