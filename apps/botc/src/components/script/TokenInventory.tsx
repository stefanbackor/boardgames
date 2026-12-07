import { Badge, Box, Flex, Separator, Text } from '@radix-ui/themes'
import { useTranslation } from 'react-i18next'
import { RoleImage } from '@/components/script/RoleImage'
import type { Team } from '@/constants'
import { useTeamLabels } from '@/hooks/useTeamLabels'
import { useTokenSourceLabels } from '@/hooks/useTokenSourceLabels'
import { useDisplayOptionsStore } from '@/stores/displayOptionsStore'
import type { ParsedRole } from '@/types'
import { formatRoleDisplayName } from '@/utils/roleDisplayName'
import {
  buildTokenInventory,
  columnOwnTeam,
  TOKEN_COLUMN_TEAMS,
  TOKEN_SOURCE_BULLETS,
  type CharacterTokens,
} from '@/utils/tokenInventory'

interface TokenInventoryProps {
  /** Every character on the sheet */
  roles: ParsedRole[]
}

const ICON_SIZE = 18

/**
 * Four team columns that line up across every source; a phone gets two, which
 * is too narrow to rely on the first source naming them
 */
const COLUMNS_CLASS =
  'grid grid-cols-2 sm:grid-cols-4 gap-x-5 gap-y-2 sm:gap-y-0'

const columnLabelStyle: React.CSSProperties = {
  textTransform: 'uppercase',
  letterSpacing: '0.04em',
}

/**
 * The script's characters sorted by the edition their tokens come from, a
 * column per team, with how many reminder tokens each brings, so the
 * Storyteller can gather the tokens box by box.
 */
export function TokenInventory({ roles }: TokenInventoryProps) {
  const { t } = useTranslation()
  const sourceLabels = useTokenSourceLabels()
  const teamLabels = useTeamLabels()
  const showEnglishNames = useDisplayOptionsStore(
    (state) => state.showEnglishNames,
  )
  const inventory = buildTokenInventory(roles)

  if (inventory.length === 0) return null

  const teamLabel = (team: Team) => teamLabels[team]?.label

  const characterRow = ({ role, reminders }: CharacterTokens) => (
    <Flex key={role.id} align="center" gap="2" style={{ minHeight: 22 }}>
      {role.image ? (
        <RoleImage
          image={role.image}
          alt=""
          style={{
            width: ICON_SIZE,
            height: ICON_SIZE,
            objectFit: 'contain',
            flexShrink: 0,
          }}
        />
      ) : (
        <Box
          width={`${ICON_SIZE}px`}
          height={`${ICON_SIZE}px`}
          flexShrink="0"
        />
      )}
      <Text
        size="2"
        truncate
        style={{ flex: 1, minWidth: 0, lineHeight: '20px' }}
      >
        {formatRoleDisplayName(role, showEnglishNames)}
      </Text>
      <Text
        size="2"
        color={reminders === 0 ? 'gray' : undefined}
        style={{ fontVariantNumeric: 'tabular-nums', lineHeight: '20px' }}
        aria-label={`${t('Reminder tokens')}: ${reminders}`}
      >
        {reminders === 0 ? '–' : reminders}
      </Text>
    </Flex>
  )

  return (
    <Flex direction="column" style={{ pageBreakInside: 'avoid' }}>
      <Flex direction="row" align="center" gap="2" my="2">
        <Badge color="gray" size="2" style={{ textTransform: 'uppercase' }}>
          {t('Tokens')}
        </Badge>
        <Separator decorative orientation="horizontal" size="4" />
      </Flex>

      <Flex direction="column" gap="3">
        {inventory.map(({ source, characters, columns, reminders }, i) => (
          <Flex
            key={source}
            direction="column"
            style={{ breakInside: 'avoid' }}
          >
            <Flex
              direction="column"
              mb="1"
              style={{ borderBottom: '1px solid var(--gray-a6)' }}
            >
              <Text
                size="3"
                weight="bold"
                style={{
                  fontFamily: 'var(--heading-font-family)',
                  lineHeight: 1.2,
                }}
              >
                {TOKEN_SOURCE_BULLETS[source] > 0 && (
                  <span
                    aria-hidden
                    style={{ letterSpacing: '0.1em', marginRight: '0.4em' }}
                  >
                    {'•'.repeat(TOKEN_SOURCE_BULLETS[source])}
                  </span>
                )}
                {sourceLabels[source]}
              </Text>
              <Text size="1" color="gray" style={{ lineHeight: 1.6 }}>
                {t('Character tokens')}: {characters.length} ·{' '}
                {t('Reminder tokens')}: {reminders}
              </Text>
            </Flex>
            <div className={COLUMNS_CLASS}>
              {columns.map((column, index) => {
                const ownTeam = columnOwnTeam(column, index)
                // The first source names the columns for all of them; a
                // column holding another team always names its own
                const labelClass = ownTeam || i === 0 ? '' : 'sm:hidden'
                const showLabel = column.length > 0 || i === 0
                // An empty column keeps its place beside the others, but a
                // phone's two columns are better spent on characters
                const columnClass =
                  column.length === 0 ? 'hidden sm:flex' : 'flex'
                return (
                  <div key={index} className={`${columnClass} flex-col`}>
                    {showLabel && (
                      <Text
                        size="1"
                        color="gray"
                        className={labelClass}
                        style={columnLabelStyle}
                      >
                        {teamLabel(ownTeam ?? TOKEN_COLUMN_TEAMS[index])}
                      </Text>
                    )}
                    {column.map(characterRow)}
                  </div>
                )
              })}
            </div>
          </Flex>
        ))}
      </Flex>
    </Flex>
  )
}
