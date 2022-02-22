import React, { useState } from 'react'
import { Box, IconButton, Text } from 'native-base'
import { MaterialIcons } from '@expo/vector-icons'

import { ScreenModelContainer } from '../../../components/Layouts'
import { useDatabase } from '../../../data'
import { Category as ICategory } from '../../../data/entities/category'
import { CategoryData } from '../../../data/interface/category'
import useMountEffect from '../../../hooks/useMountEffect'
import { TextField } from '../../../components/Input'
import { layout } from '../../../mixins'

const Category: React.FC = () => {
  const database = useDatabase()

  const [categories, setCategories] = useState<ICategory[]>([])
  const [isLoading, setLoading] = useState(false)

  const [newCategory, setNewCategory] = useState('')

  // -------------------- Database ops -------------------------------------

  const getCategories = () => {
    database.categoryRepo
      .getAllCategories({ setLoading })
      .then(res => setCategories(res))
  }

  const addCategory = (data?: CategoryData) => {
    if (
      data ||
      (newCategory && !categories?.find(f => f.name === newCategory))
    ) {
      const req = data || {
        name: newCategory,
      }

      database.categoryRepo.addCategories(req, { setLoading }).then(() => {
        getCategories()
        setNewCategory('')
      })
    }
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const updateCategory = (data: ICategory) => {
    database.categoryRepo.addCategories(data, { setLoading }).then(() => {
      getCategories()
    })
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const deleteCategory = (id: string) => {
    database.categoryRepo.removeCategory(id, { setLoading }).then(() => {
      getCategories()
    })
  }

  // ------------------------- Events -------------------------------------

  useMountEffect(() => {
    getCategories()
  }, [])

  // -----------------------------------------------------------------------

  return (
    <ScreenModelContainer
      label="Category"
      action={
        <Box px={4} py={4} m="-3" bg="primary.800" style={layout.lrPartition}>
          <Box flex={1} mr={3}>
            <TextField
              bg="black.100"
              placeholder="Enter the category..."
              value={newCategory}
              onChangeText={value => setNewCategory(value)}
              isDisabled={isLoading}
            />
          </Box>
          <Box mr={-2}>
            <IconButton
              variant="solid"
              _icon={{
                as: MaterialIcons,
                name: 'add',
                color: 'white.100',
                size: 8,
              }}
              borderRadius={1000}
              onPress={() => addCategory()}
              isDisabled={isLoading}
            />
          </Box>
        </Box>
      }
    >
      <Box>
        {categories?.map(cat => {
          return (
            <Box key={cat.id}>
              <Text>{cat?.name}</Text>
            </Box>
          )
        })}
      </Box>
    </ScreenModelContainer>
  )
}

export default Category
