import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      {/* Partie 6 : logo + titre sur la même ligne */}
      <View style={styles.header}>
       <Image
  source={require('./assets/logo-emsi-entry.png')}
  style={styles.logo}
  resizeMode="contain"
/>

        {/* Partie 5 : titre de l'école */}
        <Text style={styles.schoolName}>EMSI MAARIF</Text>
      </View>

      {/* Partie 7 : infos étudiant */}
      <View style={styles.info}>
        <Text style={styles.label}>Nom : </Text>
        <Text style={styles.value}>JAWHARI</Text>
        <Text style={styles.label}>Prénom : </Text>
        <Text style={styles.value}>AMAL</Text>
        <Text style={styles.label}>Année universitaire : </Text>
        <Text style={styles.value}>2025 / 2026</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f6f7fb',
  },
  header: {
    flexDirection: 'row',          // logo + texte sur la même ligne
    justifyContent: 'space-around',
    alignItems: 'center',
    marginBottom: 30,              // espace avec les infos en dessous
  },
  logo: {
    width: 80,
    height: 80,
  },
  schoolName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#112237',
    marginLeft: 10,                // espace entre logo et texte
    letterSpacing: 1,
  },
  info: {
    alignItems: 'center',
    gap: 8,
  },
  label: {
    fontSize: 16,
    color: '#6F7280',
    fontWeight: '500',
  },
  value: {
    fontSize: 17,
    color: '#111827',
    fontWeight: 'bold',
  },
});
