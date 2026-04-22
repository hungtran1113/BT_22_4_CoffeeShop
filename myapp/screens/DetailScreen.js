import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView, SafeAreaView } from 'react-native';

export default function DetailScreen({ route, navigation }) {
  // Lấy data item được truyền từ HomeScreen
  const { item } = route.params;

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}><Text style={styles.headerIcon}>{"<"}</Text></TouchableOpacity>
        <Text style={styles.headerTitle}>Detail</Text>
        <TouchableOpacity><Text style={styles.headerIcon}>♡</Text></TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ padding: 20 }}>
        {/* Image */}
        <Image source={{ uri: item.image }} style={styles.image} />

        {/* Info */}
        <Text style={styles.title}>{item.name}</Text>
        <Text style={styles.subtitle}>{item.type}</Text>
        
        <View style={styles.ratingRow}>
          <Text style={styles.ratingText}>⭐ {item.rating} <Text style={{color: '#A9A9A9'}}>({item.reviews})</Text></Text>
        </View>

        {/* Description */}
        <Text style={styles.sectionTitle}>Description</Text>
        <Text style={styles.description}>
          {item.description} <Text style={styles.readMore}>Read More</Text>
        </Text>

        {/* Size Selection */}
        <Text style={styles.sectionTitle}>Size</Text>
        <View style={styles.sizeRow}>
          <TouchableOpacity style={styles.sizeBtn}><Text>S</Text></TouchableOpacity>
          <TouchableOpacity style={[styles.sizeBtn, styles.sizeBtnActive]}><Text style={styles.sizeTextActive}>M</Text></TouchableOpacity>
          <TouchableOpacity style={styles.sizeBtn}><Text>L</Text></TouchableOpacity>
        </View>
      </ScrollView>

      {/* Bottom Bar */}
      <View style={styles.bottomBar}>
        <View>
          <Text style={styles.priceLabel}>Price</Text>
          <Text style={styles.priceValue}>$ {item.price}</Text>
        </View>
        <TouchableOpacity style={styles.buyBtn}>
          <Text style={styles.buyText}>Buy Now</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20 },
  headerIcon: { fontSize: 24, color: '#313131' },
  headerTitle: { fontSize: 18, fontWeight: 'bold' },
  image: { width: '100%', height: 220, borderRadius: 16, marginBottom: 20 },
  title: { fontSize: 22, fontWeight: 'bold' },
  subtitle: { fontSize: 14, color: '#A9A9A9', marginTop: 4, marginBottom: 15 },
  ratingRow: { borderBottomWidth: 1, borderBottomColor: '#F0F0F0', paddingBottom: 20, marginBottom: 20 },
  ratingText: { fontSize: 16, fontWeight: 'bold' },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 10 },
  description: { fontSize: 14, color: '#A9A9A9', lineHeight: 22, marginBottom: 20 },
  readMore: { color: '#C67C4E', fontWeight: 'bold' },
  sizeRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  sizeBtn: { flex: 1, paddingVertical: 10, borderWidth: 1, borderColor: '#DEDEDE', borderRadius: 12, alignItems: 'center', marginHorizontal: 5 },
  sizeBtnActive: { borderColor: '#C67C4E', backgroundColor: '#FFF5EE' },
  sizeTextActive: { color: '#C67C4E', fontWeight: 'bold' },
  bottomBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, borderTopWidth: 1, borderTopColor: '#F0F0F0', backgroundColor: '#FFF' },
  priceLabel: { fontSize: 14, color: '#A9A9A9' },
  priceValue: { fontSize: 22, fontWeight: 'bold', color: '#C67C4E' },
  buyBtn: { backgroundColor: '#C67C4E', paddingVertical: 15, paddingHorizontal: 60, borderRadius: 16 },
  buyText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' }
});