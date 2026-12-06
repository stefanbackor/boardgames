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
  TOKEN_COLUMNS,
  TOKEN_SOURCE_BULLETS,
  type CharacterTokens,
} from '@/utils/tokenInventory'

interface TokenInventoryProps {
  /** Every character on the sheet */
  roles: ParsedRole[]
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

  const characterRow = ({ role, reminders }: CharacterTokens) => (
    <Flex key={role.id} align="center" gap="2">
      {role.image ? (
        <RoleImage
          image={role.image}
          alt=""
          style={{ width: 24, height: 24, objectFit: 'contain', flexShrink: 0 }}
        />
      ) : (
        <Box width="24px" height="24px" flexShrink="0" />
      )}
      <Text size="2" style={{ flex: 1, minWidth: 0 }}>
        {formatRoleDisplayName(role, showEnglishNames)}
      </Text>
      <Text
        size="2"
        color={reminders === 0 ? 'gray' : undefined}
        style={{ fontVariantNumeric: 'tabular-nums' }}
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

      <Flex direction="column" gap="5">
        {inventory.map(({ source, characters, columns, reminders }) => (
          <Flex
            key={source}
            direction="column"
            gap="2"
            style={{ breakInside: 'avoid' }}
          >
            <Flex
              direction="column"
              pb="1"
              style={{ borderBottom: '1px solid var(--gray-a6)' }}
            >
              <Text
                size="3"
                weight="bold"
                style={{ fontFamily: 'var(--heading-font-family)' }}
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
              <Text size="1" color="gray">
                {t('Character tokens')}: {characters.length} ·{' '}
                {t('Reminder tokens')}: {reminders}
              </Text>
            </Flex>
            <Box
              style={{
                display: 'grid',
                gridTemplateColumns: `repeat(${TOKEN_COLUMNS}, minmax(0, 1fr))`,
                columnGap: 'var(--space-5)',
              }}
            >
              {columns.map((column, index) => (
                <Flex key={index} direction="column" gap="1">
                  {column.length > 0 && (
                    <Text
                      size="1"
                      color="gray"
                      style={{ textTransform: 'uppercase' }}
                    >
                      {teamLabels[column[0].role.team as Team]?.label}
                    </Text>
                  )}
                  {column.map(characterRow)}
                </Flex>
              ))}
            </Box>
          </Flex>
        ))}
      </Flex>
    </Flex>
  )
}
