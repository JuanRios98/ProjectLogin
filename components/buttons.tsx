// import { TouchableOpacity, Text, StyleSheet } from 'react-native'
// import { MaterialCommunityIcons } from '@expo/vector-icons'

// interface Props {
//   label: string
//   color: string
//   onPress: () => void
//   icon?: keyof typeof m
// }

// export default function ActionButton({ label, color, onPress }: Props) {
//   return (
//     // <TouchableOpacity
//     //   style={[styles.button, { borderColor: color }]}
//     //   onPress={onPress}
//     // >

      
//     //   <Text style={[styles.text, { color }]}>{label}</Text>
//     // </TouchableOpacity>

//     <TouchableOpacity
//       style={[styles.button, { backgroundColor: color + '10', borderColor: color + '30' }]}
//       onPress={onPress}
//     >
//       <Text style={[styles.text, { color }]}>{label}</Text>
//     </TouchableOpacity>
//   )
// }

// const styles = StyleSheet.create({
//   button: {
//     borderWidth: 1,
//     borderRadius: 10,
//     paddingVertical: 8,
//     paddingHorizontal: 12,
//     marginLeft: 10
//   },
//   text: {
//     fontWeight: 'bold'
//   }
// })

import { TouchableOpacity, Text, StyleSheet, ViewStyle } from 'react-native'
import { MaterialCommunityIcons } from '@expo/vector-icons'

interface Props {
  label: string
  color: string
  onPress: () => void
  icon?: keyof typeof MaterialCommunityIcons.glyphMap 
}

export default function ActionButton({ label, color, onPress, icon }: Props) {
  return (
    <TouchableOpacity
      style={[styles.button, { backgroundColor: color + '15', borderColor: color + '30' }]}
      onPress={onPress}
    >
      {icon && (
        <MaterialCommunityIcons 
          name={icon} 
          size={16} 
          color={color} 
          style={{ marginRight: 6 }} 
        />
      )}
      <Text style={[styles.text, { color }]}>{label}</Text>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row', 
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginLeft: 10,
  },
  text: {
    fontWeight: '700',
    fontSize: 13,
  }
})