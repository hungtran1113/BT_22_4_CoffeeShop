import React from 'react';
import { View, Text, StyleSheet, ImageBackground, TouchableOpacity } from 'react-native';

export default function OnboardingScreen({ navigation }) {
  return (
    // Sử dụng ImageBackground để lấy ảnh từ thư mục assets làm nền
    <ImageBackground 
      source={require('../assets/Onboarding.png')} 
      style={styles.container}
      resizeMode="cover"
    >
      <View style={styles.content}>
        <Text style={styles.title}>Fall in Love with{"\n"}Coffee in Blissful{"\n"}Delight!</Text>
        <Text style={styles.subtitle}>Welcome to our cozy coffee corner, where every cup is a delightful for you.</Text>
        
        <TouchableOpacity 
          style={styles.button} 
          onPress={() => navigation.replace('MainTabs')} 
        >
          <Text style={styles.buttonText}>Get Started</Text>
        </TouchableOpacity>

        {/* Thẻ mới thêm vào hiển thị Tên và MSV */}
        <Text style={styles.studentInfo}>Nguyễn Thế Hiệp MSV: 23810310252</Text>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  content: { flex: 1, justifyContent: 'flex-end', padding: 30, paddingBottom: 40 },
  title: { color: '#FFF', fontSize: 34, fontWeight: 'bold', textAlign: 'center', marginBottom: 15 },
  subtitle: { color: '#A9A9A9', fontSize: 14, textAlign: 'center', marginBottom: 30 },
  button: { backgroundColor: '#C67C4E', paddingVertical: 18, borderRadius: 16, alignItems: 'center' },
  buttonText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  
  // Style cho thẻ Tên và MSV
  studentInfo: { 
    color: '#DEDEDE', 
    fontSize: 12, 
    textAlign: 'center', 
    marginTop: 20,
    fontWeight: '500'
  }
});