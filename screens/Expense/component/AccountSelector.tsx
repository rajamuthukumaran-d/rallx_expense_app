import React from 'react'
import { Box, Button, Modal } from 'native-base'
import { useDatabase } from '../../../data'

const AccountSelector: React.FC = () => {
  const database = useDatabase()

  // -------------------- Database ops -------------------------------------

  const getAccount = () => {}

  const getLoan = () => {}

  // -----------------------------------------------------------------------

  return (
    <Box>
      <Modal isOpen={showModal} onClose={() => setShowModal(false)}>
        <Modal.Content maxWidth="400px">
          <Modal.CloseButton />
          <Modal.Header>Contact Us</Modal.Header>
          <Modal.Body></Modal.Body>
          <Modal.Footer>
            <Button.Group space={2}>
              <Button
                variant="ghost"
                colorScheme="blueGray"
                onPress={() => {
                  setShowModal(false)
                }}
              >
                Cancel
              </Button>
              <Button
                onPress={() => {
                  setShowModal(false)
                }}
              >
                Save
              </Button>
            </Button.Group>
          </Modal.Footer>
        </Modal.Content>
      </Modal>
    </Box>
  )
}

export default AccountSelector
