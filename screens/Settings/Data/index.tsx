import React from 'react'
import { Box, Button } from 'native-base'
import { MaterialIcons } from '@expo/vector-icons'
import * as Sharing from 'expo-sharing'
import * as FileSystem from 'expo-file-system'

import { ScreenModelContainer } from '../../../components/Layouts'
import { logError } from '../../../utils/commonFunctions'
import { Text } from '../../../components/Input'

const Data: React.FC = () => {
  const backupDB = () =>
    Sharing.shareAsync(
      `${FileSystem.documentDirectory}SQLite/rallx_expense.db`,
      {
        dialogTitle: 'share or copy your DB via',
      },
    ).catch(err => {
      logError(err)
    })

  return (
    <ScreenModelContainer label="Manage data">
      <Box mt="4">
        <Text fontSize="3xl" fontWeight="bold" color="primary.500" mb={4}>
          Backup
        </Text>
        <Text mb={4}>
          You can backup your data as .db file to your storage or send it
          through email, bluetooth, telegram, etc. You will also be able to
          modify your data from a database manager like DBeaver.
        </Text>
        <Button
          onPress={backupDB}
          startIcon={<MaterialIcons name="backup" size={24} color="white" />}
        >
          Backup
        </Button>
      </Box>

      <Box mt="12">
        <Text fontSize="3xl" fontWeight="bold" color="primary.500" mb={4}>
          Restore
        </Text>
        <Text mb={4}>You can restore your data from .db file</Text>
        <Button
          onPress={backupDB}
          startIcon={<MaterialIcons name="restore" size={24} color="white" />}
        >
          Restore
        </Button>
      </Box>
    </ScreenModelContainer>
  )
}

export default Data
