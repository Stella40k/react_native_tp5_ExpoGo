import { Text, View, StyleSheet } from 'react-native';

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Home screen</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#16697A',
    alignItems: 'center',
    justifyContent: 'center'
  },
  text: {
    color: '#FFA62B'
  }
})