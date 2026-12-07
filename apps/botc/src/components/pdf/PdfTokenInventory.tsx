import { Text, View } from '@react-pdf/renderer'
import { formatRoleDisplayName } from '@/utils/roleDisplayName'
import {
  buildTokenInventory,
  columnOwnTeam,
  TOKEN_COLUMN_TEAMS,
  TOKEN_SOURCE_BULLETS,
} from '@/utils/tokenInventory'
import { PdfRoleImage } from './PdfRoleImage'
import { cssPx, styles } from './pdfStyles'
import type { ScriptPdfData } from './ScriptPdfDocument'

interface PdfTokenInventoryProps {
  data: ScriptPdfData
}

/**
 * The script's characters sorted by the edition their tokens come from, a
 * column per team, with their reminder token counts, as the printed sheet
 * shows them.
 */
export function PdfTokenInventory({ data }: PdfTokenInventoryProps) {
  const { labels, showEnglishNames } = data
  const inventory = buildTokenInventory(data.view.roles)

  if (inventory.length === 0) return null

  return (
    <View style={{ marginTop: cssPx(20) }}>
      <View style={styles.teamHeader} minPresenceAhead={cssPx(80)}>
        <Text style={styles.teamLabel}>{labels.tokens}</Text>
        <View style={styles.rule} />
      </View>
      {inventory.map(({ source, characters, columns, reminders }, i) => (
        <View key={source} style={styles.tokenSource} wrap={false}>
          <View style={styles.tokenSourceHeader}>
            <Text style={styles.tokenSourceName}>
              {TOKEN_SOURCE_BULLETS[source] > 0 &&
                `${'•'.repeat(TOKEN_SOURCE_BULLETS[source])}  `}
              {labels.tokenSources[source]}
            </Text>
            <Text style={styles.tokenSourceTotal}>
              {labels.characterTokens}: {characters.length} ·{' '}
              {labels.reminderTokens}: {reminders}
            </Text>
          </View>
          <View style={styles.tokenColumns}>
            {columns.map((column, index) => (
              <View key={index} style={styles.tokenColumn}>
                {/* The first source names the columns for all of them */}
                {(i === 0 || columnOwnTeam(column, index)) && (
                  <Text style={styles.tokenColumnLabel}>
                    {
                      labels.teams[
                        columnOwnTeam(column, index) ??
                          TOKEN_COLUMN_TEAMS[index]
                      ]
                    }
                  </Text>
                )}
                {column.map(({ role, reminders: count }) => (
                  <View key={role.id} style={styles.tokenRow}>
                    <PdfRoleImage image={role.image} size={16} />
                    <Text style={{ flex: 1 }}>
                      {formatRoleDisplayName(role, showEnglishNames)}
                    </Text>
                    <Text>{count === 0 ? '–' : count}</Text>
                  </View>
                ))}
              </View>
            ))}
          </View>
        </View>
      ))}
    </View>
  )
}
