import { View, Text, StyleSheet } from 'react-native'
import { MaterialCommunityIcons } from '@expo/vector-icons'

interface Field {
  label: string
  value: string | number
  icon?: keyof typeof MaterialCommunityIcons.glyphMap 
}

interface Props {
  title?: string; 
  iconName?: keyof typeof MaterialCommunityIcons.glyphMap; 
  iconColor?: string;
  fields: Field[]
  children?: React.ReactNode
}

export default function CustomCard({ title, iconName, iconColor = "#1565c0", fields, children }: Props) {
  return (
    <View style={styles.card}>
      {/* Cabecera de la Tarjeta */}
      <View style={styles.header}>
        {iconName && (
          <View style={[styles.iconCircle, { backgroundColor: iconColor + '15' }]}>
            <MaterialCommunityIcons name={iconName} size={24} color={iconColor} />
          </View>
        )}
        {title && <Text style={styles.mainTitle}>{title}</Text>}
      </View>

  
      <View style={styles.body}>
        {fields.map((field, index) => (
          <View key={index} style={styles.fieldRow}>
            {field.icon && <MaterialCommunityIcons name={field.icon} size={16} color="#999" style={{marginRight: 8}} />}
            <Text style={styles.label}>{field.label}:</Text>
            <Text style={styles.value}>{field.value}</Text>
          </View>
        ))}
      </View>

      {/* Sección de acciones (children) */}
      {children && <View style={styles.acciones}>{children}</View>}
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 20,
    marginBottom: 16,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 2 },
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  mainTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  body: {
    paddingLeft: 4,
  },
  fieldRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  label: {
    fontSize: 14,
    color: '#666',
    marginRight: 5,
  },
  value: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  acciones: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingTop: 12,
  }
})

