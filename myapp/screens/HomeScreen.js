import React from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity, TextInput, ScrollView } from 'react-native';
import coffeeData from '../data.json'; // Load dữ liệu từ file JSON

export default function HomeScreen({ navigation }) {
  const renderItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.card} 
      onPress={() => navigation.navigate('Detail', { item })} 
    >
      <Image source={{ uri: item.image }} style={styles.cardImage} />
      <View style={styles.ratingBadge}>
        <Text style={styles.ratingText}>⭐ {item.rating}</Text>
      </View>
      <Text style={styles.cardTitle}>{item.name}</Text>
      <Text style={styles.cardSubtitle}>{item.type}</Text>
      <View style={styles.priceRow}>
        <Text style={styles.price}>$ {item.price}</Text>
        <TouchableOpacity style={styles.addButton}><Text style={styles.addText}>+</Text></TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.headerBackground}>
        <Text style={styles.locationLabel}>Location</Text>
        <Text style={styles.location}>Bilzen, Tanjungbalai ∨</Text>
        
        {/* Search Bar */}
        <View style={styles.searchRow}>
          <View style={styles.searchInputContainer}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput placeholder="Search coffee" placeholderTextColor="#A9A9A9" style={styles.searchInput} />
          </View>
          <TouchableOpacity style={styles.filterBtn}><Text style={{color: '#fff'}}>⚙️</Text></TouchableOpacity>
        </View>
      </View>

      {/* Promo Banner Image */}
      <View style={styles.promoContainer}>
        <Image source={require('../assets/Banner.png')} style={styles.promoBannerImage} />
      </View>

      {/* Categories Scrollable */}
      <View style={styles.categoriesContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoriesScroll}>
          <TouchableOpacity style={[styles.categoryBtn, styles.categoryActive]}>
            <Text style={styles.categoryTextActive}>All Coffee</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.categoryBtn}>
            <Text style={styles.categoryItem}>Machiato</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.categoryBtn}>
            <Text style={styles.categoryItem}>Latte</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.categoryBtn}>
            <Text style={styles.categoryItem}>Americano</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      {/* Product List */}
      <FlatList
        data={coffeeData}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: 'space-between' }}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 20 }}
        scrollEnabled={false} 
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9F9F9' },
  headerBackground: { backgroundColor: '#313131', padding: 30, paddingTop: 60, paddingBottom: 80 },
  locationLabel: { color: '#B7B7B7', fontSize: 12 },
  location: { color: '#FFF', fontSize: 16, fontWeight: 'bold', marginBottom: 20 },
  searchRow: { flexDirection: 'row', gap: 10, alignItems: 'center' },
  searchInputContainer: { flex: 1, flexDirection: 'row', backgroundColor: '#454545', borderRadius: 12, alignItems: 'center', paddingHorizontal: 15 },
  searchIcon: { color: '#A9A9A9', marginRight: 10, fontSize: 16 },
  searchInput: { flex: 1, color: '#FFF', height: 50 },
  filterBtn: { backgroundColor: '#C67C4E', width: 50, height: 50, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  
  // Nâng Banner lên đè qua Header đen bằng marginTop âm
  promoContainer: { marginHorizontal: 20, marginTop: -60, borderRadius: 16, elevation: 5, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.2, shadowRadius: 4 },
  promoBannerImage: { width: '100%', height: 140, resizeMode: 'cover', borderRadius: 16 },
  
  categoriesContainer: { marginTop: 25, marginBottom: 20 },
  categoriesScroll: { paddingHorizontal: 20, gap: 15, alignItems: 'center' },
  categoryBtn: { justifyContent: 'center' },
  categoryItem: { fontSize: 14, color: '#313131', fontWeight: '500' },
  categoryActive: { backgroundColor: '#C67C4E', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 10 },
  categoryTextActive: { color: '#FFF', fontSize: 14, fontWeight: 'bold' },
  
  card: { width: '48%', backgroundColor: '#FFF', borderRadius: 16, padding: 10, marginBottom: 15 },
  cardImage: { width: '100%', height: 120, borderRadius: 12 },
  ratingBadge: { position: 'absolute', top: 15, right: 15, backgroundColor: 'rgba(0,0,0,0.6)', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  ratingText: { color: '#FFF', fontSize: 10, fontWeight: 'bold' },
  cardTitle: { fontSize: 16, fontWeight: 'bold', marginTop: 10 },
  cardSubtitle: { fontSize: 12, color: '#A9A9A9', marginTop: 4, marginBottom: 10 },
  priceRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  price: { fontSize: 18, fontWeight: 'bold', color: '#2F4B4E' },
  addButton: { backgroundColor: '#C67C4E', width: 32, height: 32, borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
  addText: { color: '#FFF', fontSize: 18, fontWeight: 'bold' }
});